// Runs inside the container. Reads pages of samples aloud with Orca and writes what Orca said in each sample.
// Started as: node listen.cjs <page>,<page>,... with the pages in /pages/<page>/, the library in /dist and the answers in /heard/<page>.json.
const fs = require('node:fs');
const path = require('node:path');
const installed = require('node:module').createRequire('/opt/guidepup/package.json');
const { orca } = installed('@guidepup/guidepup');
const { chromium } = installed('playwright');

const HOST = 'http://sheet.test';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const START = 'the reading starts here';
const END = 'the reading ends here';
const MARK = 'sample number';
// Orca is stuck when this many captures in a row hear nothing. It only ends a run that hangs.
const SILENT = 30;
// Orca leaves out a heading that names something when the page has scrolled it above the window. So the window holds the whole page, and nothing scrolls.
// The screen that the container makes has the same size; X allows at most 32767.
const WINDOW = { width: 1280, height: 32000 };

// Listens until Orca has said the words. The next capture starts in the same turn in which the one before it ends, so nothing is lost between two.
const hearUntil = async (words) => {
  for (let silent = 0; silent < SILENT;) {
    const said = await orca.spokenPhraseLog();
    if (said.some((one) => one.includes(words))) {
      return said.filter(Boolean).join('. ');
    }
    const { spokenPhrase } = await orca.capture(() => undefined, { capture: true });
    silent = spokenPhrase === '' ? silent + 1 : 0;
  }
  throw new Error(`Orca never said "${words}". The last it said: ${(await orca.spokenPhraseLog()).join('. ').slice(-300)}`);
};

const fileOf = (page, name) => {
  if (name.startsWith('/package/')) {
    return `/dist/${name.slice('/package/'.length)}`;
  }
  return `/pages/${page}/${name === '/' ? 'index.html' : name.slice(1)}`;
};

const open = async (browser, page) => {
  const tab = await browser.newPage({ viewport: WINDOW });
  const errors = [];
  tab.on('pageerror', (error) => errors.push(error.message));
  await tab.route(`${HOST}/**`, (route) => {
    const file = fileOf(page, new URL(route.request().url()).pathname);
    if (!fs.existsSync(file)) {
      return route.fulfill({ status: 404 });
    }
    return route.fulfill({ contentType: TYPES[path.extname(file)] ?? 'application/octet-stream', body: fs.readFileSync(file) });
  });
  await tab.goto(`${HOST}/`);
  await tab.waitForFunction(() =>
    [...document.querySelectorAll('[data-sheet="sample"] *')]
      .filter((one) => one.localName.includes('-') && customElements.get(one.localName))
      .every((one) => one.classList.contains('hydrated')),
  );
  return { tab, errors };
};

// Finds the samples that show a modal window. A modal window hides the rest of the page from a screen reader, so each is read on a load of its own.
const findModals = (tab) =>
  tab.evaluate(() => {
    const sampleOf = (element) => {
      let at = element;
      while (!at.closest('[data-sheet="sample"]')) {
        at = at.getRootNode().host;
      }
      return at.closest('[data-sheet="sample"]');
    };
    const left = [document];
    const found = new Set();
    for (let root = left.pop(); root; root = left.pop()) {
      for (const one of root.querySelectorAll('*')) {
        if (one.shadowRoot) {
          left.push(one.shadowRoot);
        }
        if (one.matches('dialog:modal')) {
          found.add(sampleOf(one));
        }
      }
    }
    return [...document.querySelectorAll('[data-sheet="sample"]')].flatMap((one, index) => (found.has(one) ? [index] : []));
  });

// Keeps the chosen samples, and puts words that Orca reads around them: before the first, before each, and after the last.
const prepare = (tab, keep, inModal) =>
  tab.evaluate(
    ({ keep: kept, inModal: inDialog, START: startText, END: endText, MARK: markText }) => {
      const line = (name, text) => Object.assign(document.createElement(name), { textContent: text });
      // The page scrolls under the mouse pointer while Orca reads. A chart under the pointer would speak a value that nobody asked for.
      document.documentElement.style.setProperty('pointer-events', 'none');
      const samples = [...document.querySelectorAll('[data-sheet="sample"]')];
      samples.forEach((one, index) => {
        if (!kept.includes(index)) {
          one.remove();
        } else {
          one.removeAttribute('title');
        }
      });
      let frame = document.querySelector('main');
      if (inDialog) {
        const left = [samples[kept[0]]];
        for (let root = left.pop(); root; root = left.pop()) {
          for (const one of root.querySelectorAll('*')) {
            if (one.shadowRoot) {
              left.push(one.shadowRoot);
            }
            if (one.matches('dialog:modal')) {
              frame = one;
            }
          }
        }
        frame.prepend(line('p', `${markText} ${kept[0]}.`));
      } else {
        for (const index of kept) {
          samples[index].before(line('p', `${markText} ${index}.`));
        }
      }
      for (const id of ['reading-start-1', 'reading-start-0']) {
        frame.prepend(Object.assign(line('p', startText), { tabIndex: -1, id }));
      }
      frame.append(line('p', endText));
    },
    { keep, inModal, START, END, MARK },
  );

// What the browser gives a screen reader in each sample: every text, and every part that has a name, each with the roles of the parts around it.
const exposed = async (tab) => {
  const client = await tab.context().newCDPSession(tab);
  const { root } = await client.send('DOM.getDocument', { depth: 0 });
  const { nodeIds } = await client.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-sheet="sample"]' });
  const { nodes } = await client.send('Accessibility.getFullAXTree');
  const byId = new Map(nodes.map((node) => [node.nodeId, node]));
  const byElement = new Map(nodes.map((node) => [node.backendDOMNodeId, node]));
  const partsOf = (top) => {
    const parts = [];
    const left = [{ node: top, inside: [] }];
    for (let at = left.pop(); at; at = left.pop()) {
      const { node, inside } = at;
      const role = node.ignored ? '' : (node.role?.value ?? '');
      const name = node.name?.value ?? '';
      const isLine = [START, END, MARK].some((line) => name.startsWith(line));
      if (role !== '' && role !== 'InlineTextBox' && name.trim() !== '' && !isLine) {
        const states = Object.fromEntries((node.properties ?? []).map((one) => [one.name, one.value.value]));
        parts.push({
          role,
          name,
          value: String(node.value?.value ?? ''),
          inside,
          checked: String(states.checked ?? ''),
          selected: String(states.selected ?? ''),
          invalid: String(states.invalid ?? ''),
        });
      }
      const around = role === '' || role === 'generic' ? inside : [...inside, role];
      left.push(...[...(node.childIds ?? [])].toReversed().flatMap((id) => (byId.has(id) ? [{ node: byId.get(id), inside: around }] : [])));
    }
    return parts;
  };
  const found = [];
  for (const nodeId of nodeIds) {
    const { node } = await client.send('DOM.describeNode', { nodeId });
    const top = byElement.get(node.backendNodeId);
    found.push(top ? partsOf(top) : []);
  }
  return found;
};

// Waits until the page has the height that it keeps, and refuses a page that does not fit in the window.
const settle = async (tab) => {
  const height = await tab.evaluate(async () => {
    const frame = () =>
      new Promise((resolve) => {
        requestAnimationFrame(resolve);
      });
    for (let before = -1; before !== document.documentElement.scrollHeight;) {
      before = document.documentElement.scrollHeight;
      await frame();
      await frame();
    }
    return document.documentElement.scrollHeight;
  });
  if (height > WINDOW.height) {
    throw new Error(`The page is ${height} pixels tall, and the window ${WINDOW.height}. Put fewer samples on it.`);
  }
};

const focusStart = (tab, id) =>
  tab.evaluate((startId) => {
    const left = [document];
    for (let root = left.pop(); root; root = left.pop()) {
      for (const one of root.querySelectorAll('*')) {
        if (one.shadowRoot) {
          left.push(one.shadowRoot);
        }
        if (one.id === startId) {
          one.focus();
        }
      }
    }
  }, id);

// Puts Orca on the start. A component that opens with the page moves the focus, or makes Orca speak, some time after the page is there. So the focus goes to the one
// start line and to the other, until a start line is the last thing Orca says before it is silent.
const AT_START = new RegExp(`${START}(\\W|clickable|Browse mode|blank)*$`);
const goToStart = async (tab) => {
  let said = '';
  for (let turn = 0; turn < SILENT; turn += 1) {
    await orca.clearSpokenPhraseLog();
    await orca.capture(() => focusStart(tab, `reading-start-${turn % 2}`), { capture: true });
    said = (await orca.spokenPhraseLog()).join('. ');
    if (AT_START.test(said)) {
      return;
    }
  }
  throw new Error(`Orca did not stay at the start. The last it said: ${said.slice(-300)}`);
};

// Starts the reading, and starts it again when Orca was moved away between the start and the command, so that the first words are not the start line.
const startReading = async (tab) => {
  for (let turn = 0; turn < SILENT; turn += 1) {
    await goToStart(tab);
    await orca.clearSpokenPhraseLog();
    await orca.perform(orca.keyboardCommands.SayAllPresenter.SayAll, { capture: true });
    if ((await orca.spokenPhraseLog()).join('. ').includes(START)) {
      return;
    }
  }
  throw new Error('Orca never read from the start.');
};

// Reads the page from the start to the end, and gives the speech of each sample by its place in the page.
const read = async (tab) => {
  await startReading(tab);
  const said = await hearUntil(END);
  return said
    .slice(0, said.lastIndexOf(END))
    .split(`${MARK} `)
    .slice(1)
    .map((part) => {
      const [, index, speech] = /^(\d+)\.*\s*(.*)$/s.exec(part);
      return { index: Number(index), speech: speech.trim() };
    });
};

// Changes settings of the component of the one sample on the page, as an application does.
const change = (tab, settings) =>
  tab.evaluate((changes) => {
    const component = [...document.querySelectorAll('[data-sheet="sample"] *')].find((one) => one.localName.includes('-'));
    Object.assign(component, changes);
  }, settings);

// Goes through one sample with the keyboard, from just before it, and gives what Orca says after each key or change.
const useKeys = async (browser, page, { index, keys }) => {
  const { tab, errors } = await open(browser, page);
  await prepare(tab, [index], (await findModals(tab)).includes(index));
  await settle(tab);
  await goToStart(tab);
  const said = [];
  for (const key of keys) {
    await orca.clearSpokenPhraseLog();
    if (typeof key === 'string') {
      await orca.press(key, { capture: true });
    } else {
      await orca.capture(() => change(tab, key.set), { capture: true });
    }
    said.push((await orca.spokenPhraseLog()).filter(Boolean).join('. '));
  }
  await tab.close();
  return { index, said, errors };
};

const usePage = async (browser, page, walks) => {
  const heard = [];
  for (const walk of walks) {
    heard.push(await useKeys(browser, page, walk));
  }
  fs.writeFileSync(`/heard/${page}.json`, JSON.stringify(heard));
};

const readPage = async (browser, page) => {
  const keys = `/pages/${page}/keys.json`;
  if (fs.existsSync(keys)) {
    await usePage(browser, page, JSON.parse(fs.readFileSync(keys, 'utf8')));
    return;
  }
  const first = await open(browser, page);
  const errors = [...first.errors];
  const count = await first.tab.locator('[data-sheet="sample"]').count();
  const modals = await findModals(first.tab);
  const plain = [...Array(count).keys()].filter((index) => !modals.includes(index));
  const samples = [];
  if (plain.length > 0) {
    await prepare(first.tab, plain, false);
    await settle(first.tab);
    const parts = await exposed(first.tab);
    samples.push(...(await read(first.tab)).map((one) => ({ ...one, parts: parts[plain.indexOf(one.index)] })));
  }
  errors.push(...first.errors);
  await first.tab.close();
  for (const index of modals) {
    const { tab, errors: found } = await open(browser, page);
    await prepare(tab, [index], true);
    await settle(tab);
    const [parts] = await exposed(tab);
    samples.push(...(await read(tab)).map((one) => ({ ...one, parts })));
    errors.push(...found);
    await tab.close();
  }
  fs.writeFileSync(`/heard/${page}.json`, JSON.stringify({ count, errors, samples: samples.toSorted((a, b) => a.index - b.index) }));
};

const main = async () => {
  await orca.start({ capture: true });
  let browser;
  try {
    browser = await chromium.launch({ headless: false, args: ['--force-renderer-accessibility'] });
    for (const page of process.argv[2].split(',')) {
      const from = Date.now();
      await readPage(browser, page).then(
        () => console.log(`page ${page}: ${Date.now() - from} ms`),
        (error) => {
          console.error(`page ${page}: ${error.message}`);
          process.exitCode = 1;
        },
      );
    }
  } finally {
    await browser?.close();
    await orca.stop();
  }
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
