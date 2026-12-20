// The script of the documentation site. It registers the components that the page uses, gives each sample its settings, and fills the menu and the
// search. It runs in the browser: library-tests/docs-site.test.ts tests it on the built site.
import { roomNeeded } from '../../../framework-tests/room.ts';
import type { MenuEntry } from '../frame.ts';
import type { SampleData } from '../item-page.ts';

const FRAMEWORK_KEY = 'docs-framework';
const FRAMES_TO_FIT = 4;

const all = (selector: string, within: ParentNode = document): HTMLElement[] => [...within.querySelectorAll<HTMLElement>(selector)];

// Storage can be turned off in a browser. Then the choice of a reader lasts for the page.
function stored(): string | null {
  try {
    return localStorage.getItem(FRAMEWORK_KEY);
  } catch {
    return null;
  }
}
function store(value: string): void {
  try {
    localStorage.setItem(FRAMEWORK_KEY, value);
  } catch {
    // Nothing is kept.
  }
}

async function register(): Promise<readonly string[]> {
  const tags = [
    ...new Set(
      all('body *')
        .map((one) => one.localName)
        .filter((name) => name.startsWith('cf-')),
    ),
  ];
  const modules: readonly { defineCustomElement: () => void }[] = await Promise.all(
    tags.map((tag) => import(new URL(`library/components/${tag}.js`, document.baseURI).href)),
  );
  for (const one of modules) {
    one.defineCustomElement();
  }
  return tags;
}

// Settings go on a component once it is registered: before that, a value set on the element would hide the setting of the component.
function setSamples(): void {
  const data: readonly SampleData[] = JSON.parse(document.getElementById('sample-data')?.textContent ?? '[]');
  all('.docs-room').forEach((room, index) => {
    const { settings = {}, inner = {} } = data[index] ?? {};
    Object.assign(room.firstElementChild ?? {}, settings);
    for (const [name, values] of Object.entries(inner)) {
      Object.assign(room.querySelector(`[data-inner="${name}"]`) ?? {}, values);
    }
  });
}

async function fillMenu(): Promise<void> {
  const entries: readonly MenuEntry[] = await (await fetch('menu.json')).json();
  const here = document.body.dataset['page'];
  const groups = [...new Set(entries.map((entry) => entry.category))].map((category) => ({
    category,
    members: entries.filter((entry) => entry.category === category),
  }));
  const items = groups.flatMap(({ category, members }, index): object[] => {
    const links = members.map(({ title, file }) => ({ label: title, href: file, current: file === here }));
    return index === 0 ? links : [{ label: category, href: `components.html#${members[0]?.anchor ?? ''}`, children: links }];
  });
  Object.assign(document.getElementById('menu') ?? {}, { items });
  Object.assign(document.getElementById('search') ?? {}, {
    suggestions: entries.map(({ title, file, category }) => ({ label: title, type: category, href: file })),
  });
}

// One choice of framework holds for every sample, on this page and on the next.
function followFramework(): void {
  const groups = all('.docs-code');
  const show = (index: number): void => groups.forEach((group) => Object.assign(group, { selected: index }));
  const chosen = Number(stored() ?? 0);
  if (chosen > 0) {
    show(chosen);
  }
  for (const group of groups) {
    group.addEventListener('cf-tab-change', (event) => {
      if (event.target !== group || !(event instanceof CustomEvent)) {
        return;
      }
      // The code above the one that was pressed changes its height, and the pressed one stays where it is in the window.
      const before = group.getBoundingClientRect().top;
      show(event.detail.index);
      store(String(event.detail.index));
      requestAnimationFrame(() => requestAnimationFrame(() => scrollBy(0, group.getBoundingClientRect().top - before)));
    });
  }
}

// The links and forms of a sample go nowhere: their addresses are made up.
function keepOnPage(): void {
  for (const room of all('.docs-room')) {
    room.addEventListener('click', (event) => {
      if (event.composedPath().some((one) => one instanceof HTMLAnchorElement)) {
        event.preventDefault();
      }
    });
    room.addEventListener('submit', (event) => event.preventDefault());
  }
  for (const button of all('.docs-open')) {
    button.addEventListener('click', () => Object.assign(button.parentElement?.querySelector('.docs-room')?.firstElementChild ?? {}, { open: true }));
  }
}

const frame = (): Promise<number> => new Promise<number>((resolve) => requestAnimationFrame(resolve));
// Whether a component of the samples has not drawn itself yet, which it marks with a class.
const left = (): boolean => all('.docs-room *').some((one) => one.localName.startsWith('cf-') && !one.classList.contains('hydrated'));

// Resolves when each of these components has drawn itself, which it marks with a class.
function drawn(): Promise<void> {
  return new Promise((resolve) => {
    if (!left()) {
      return resolve();
    }
    const observer = new MutationObserver(() => {
      if (left()) {
        return;
      }
      observer.disconnect();
      resolve();
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'], subtree: true });
  });
}

// A sample that shows an open list is as tall as the list, so the list does not cover the code below it. What changed its height may move what it
// draws, so it is measured again.
async function makeRoom(): Promise<void> {
  for (let framesLeft = FRAMES_TO_FIT; framesLeft > 0; framesLeft -= 1) {
    await frame();
    const rooms = all('.docs-room').map((room) => ({ room, need: roomNeeded(room), height: room.getBoundingClientRect().height }));
    const small = rooms.filter(({ need }) => need.top > 0 || need.bottom > 0);
    if (small.length === 0) {
      return;
    }
    for (const { room, need, height } of small) {
      if (need.top > 0) {
        room.style.marginBlockStart = `${Math.ceil(parseFloat(getComputedStyle(room).marginBlockStart) + need.top)}px`;
      }
      if (need.bottom > 0) {
        room.style.minBlockSize = `${Math.ceil(height + need.bottom)}px`;
      }
    }
    window.dispatchEvent(new Event('resize'));
  }
}

// Some samples take the focus when they are drawn, as they would in an application, and the window scrolls to them. A reader starts at the place
// the address names, or where the page was.
function returnToStart(top: number): void {
  // The focus is inside the component, so each shadow root is asked in turn.
  let focused = document.activeElement;
  const inSample = focused?.closest('.docs-room') !== null;
  while (focused?.shadowRoot?.activeElement) {
    focused = focused.shadowRoot.activeElement;
  }
  if (inSample && focused instanceof HTMLElement) {
    focused.blur();
  }
  const named = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (named === null) {
    scrollTo(0, top);
  } else {
    named.scrollIntoView();
  }
}

keepOnPage();
await register();
const top = scrollY;
setSamples();
followFramework();
await Promise.all([fillMenu(), drawn(), document.fonts.ready]);
await makeRoom();
returnToStart(top);
document.documentElement.dataset['ready'] = '';
