// The choice of the sample brand above a demo: the demo library, the parcel app and the support desk app. It opens the demo of the brand in the frame, at
// the component or the screen that was open before, and shows what else the page has for the brand, such as the button for its brand file. The address
// can name the brand, such as ?brand=orchard. Without this script the page shows the first brand, and the choice stays hidden.
{
  const choice = document.querySelector('.confection-segments');
  const frame = document.querySelector('iframe[name="demo"]');

  // The library keeps the open component in its address as ?path=, and the parcel app keeps the open screen after #.
  const placeInDemo = () => {
    const { search, hash } = frame.contentWindow.location;
    const component = new URLSearchParams(search).get('path');
    return `${component === null ? '' : `?${new URLSearchParams({ path: component })}`}${hash}`;
  };
  const show = ({ value, dataset }) => {
    for (const part of document.querySelectorAll('.confection-brand')) {
      part.hidden = part.dataset.brand !== value;
    }
    // Replaced, so that the browser's Back button leaves the page and does not step through the brands.
    frame.contentWindow.location.replace(`${dataset.page}${placeInDemo()}`);
  };

  // A frame marked with data-fit is as high as the app in it.
  const fit = () => {
    const app = frame.contentDocument?.querySelector('main');
    if (app) {
      const size = () => {
        frame.style.height = `${Math.ceil(app.getBoundingClientRect().height) + frame.offsetHeight - frame.clientHeight}px`;
      };
      size();
      new frame.contentWindow.ResizeObserver(size).observe(app);
    }
  };

  const start = () => {
    const radios = [...choice.querySelectorAll('input')];
    for (const radio of radios) {
      radio.addEventListener('change', () => {
        show(radio);
        history.replaceState(null, '', `?brand=${radio.value}`);
      });
    }
    const named = new URLSearchParams(location.search).get('brand');
    const first = radios.find(({ value }) => value === named) ?? radios[0];
    first.checked = true;
    if (first !== radios[0]) {
      show(first);
    }
    choice.hidden = false;
    if (frame.dataset.fit !== undefined) {
      frame.addEventListener('load', fit);
      // A frame that loaded before this script ran gets no load event.
      fit();
    }
  };
  if (choice && frame) {
    start();
  }
}
