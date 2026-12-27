// The choice of the theme above a demo: the demo library, the parcel app and the support desk app. Each theme has a frame of its own. The chosen one
// loads first and the others after it, so a later choice only shows a frame that is ready and hides the one before. The address can name the theme, such as
// ?theme=orchard. Each theme comes in dark or light, whichever its brand file names, until the visitor turns that on or off (see theme.js). The demos keep the open component or screen, and dark or light, the same in every frame (see their own scripts). Without this script the
// page shows the first theme, and the choice stays hidden.

/** Turns the page and its demos dark or light. The browser tells the frames about the stored choice, but not the page that stored it. */
function setMode(mode) {
  const key = 'confection-demo-theme';
  try {
    sessionStorage.setItem(key, mode);
  } catch {
    // Without storage the demos stay as they are, and the visitor can still choose a theme.
    return;
  }
  dispatchEvent(new StorageEvent('storage', { key, newValue: mode }));
}

/** Resolves when the demo in a frame has loaded. */
function demoLoaded(frame) {
  return new Promise((resolve) => {
    if (frame.contentDocument?.readyState === 'complete' && frame.contentWindow.location.href !== 'about:blank') {
      resolve();
    } else {
      frame.addEventListener('load', resolve, { once: true });
    }
  });
}

/** Makes a frame that is marked with data-fit as high as the app in it. */
function fitDemo(frame) {
  const app = frame.contentDocument?.querySelector('main');
  if (frame.dataset.fit !== undefined && app) {
    const size = () => {
      frame.style.height = `${Math.ceil(app.getBoundingClientRect().height) + frame.offsetHeight - frame.clientHeight}px`;
    };
    size();
    new frame.contentWindow.ResizeObserver(size).observe(app);
  }
}

{
  const choice = document.querySelector('.confection-segments');
  const first = document.querySelector('iframe[name="demo"]');

  const start = async () => {
    const radios = [...choice.querySelectorAll('input')];
    const named = new URLSearchParams(location.search).get('theme');
    const chosen = radios.find(({ value }) => value === named) ?? radios[0];
    const frames = new Map([[chosen.value, first]]);

    const frameOf = ({ value, dataset }) => {
      if (!frames.has(value)) {
        const frame = first.cloneNode();
        frame.name = `demo-${value}`;
        frame.src = dataset.page;
        frame.removeAttribute('style');
        frames.set(value, frame);
        // Hidden before it is on the page, so it never flashes. It is laid out all the same, so it is ready to show.
        frame.classList.add('confection-waiting');
        first.parentElement.append(frame);
      }
      return frames.get(value);
    };
    const show = (radio) => {
      const shown = frameOf(radio);
      for (const frame of frames.values()) {
        frame.classList.toggle('confection-waiting', frame !== shown);
      }
      for (const part of document.querySelectorAll('.confection-chosen')) {
        part.hidden = part.dataset.brand !== radio.value;
      }
    };

    for (const radio of radios) {
      radio.addEventListener('change', () => {
        setMode(radio.dataset.mode);
        show(radio);
        history.replaceState(null, '', `?theme=${radio.value}`);
      });
    }
    setMode(chosen.dataset.mode);
    let opened = demoLoaded(first);
    if (chosen !== radios[0]) {
      opened = new Promise((resolve) => first.addEventListener('load', resolve, { once: true }));
      // Replaced, so that the browser's Back button leaves the page.
      first.contentWindow.location.replace(chosen.dataset.page);
    }
    chosen.checked = true;
    show(chosen);
    choice.hidden = false;
    await opened;
    fitDemo(first);
    // One after the other, so that the chosen demo stays quick while the rest loads.
    for (const radio of radios.filter((one) => one !== chosen)) {
      const frame = frameOf(radio);
      await demoLoaded(frame);
      fitDemo(frame);
    }
  };
  if (choice && first) {
    void start();
  }
}
