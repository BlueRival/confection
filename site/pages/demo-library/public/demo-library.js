// The choice of the company above the demo library. It shows the brand file of the company and opens its library in the frame, at the component that was
// open before. The address can name the company, such as ?brand=orchard. Without this script the page shows Harbor, and the choice stays hidden.
{
  const choice = document.querySelector('.confection-segments');
  const radios = [...choice.querySelectorAll('input')];
  const panels = [...document.querySelectorAll('.confection-brand')];
  const frame = document.querySelector('iframe[name="demo-library"]');

  // The menu of a library keeps the open component in its address, as ?path=.
  const openComponent = () => {
    const component = new URLSearchParams(frame.contentWindow.location.search).get('path');
    return component === null ? '' : `?${new URLSearchParams({ path: component })}`;
  };
  const show = ({ value, parentElement }) => {
    for (const panel of panels) {
      panel.hidden = panel.dataset.brand !== value;
    }
    const { href } = panels.find(({ dataset }) => dataset.brand === value).querySelector('.confection-full');
    frame.title = `${parentElement.textContent} component library`;
    // Replaced, so that the browser's Back button leaves the page and does not step through the companies.
    frame.contentWindow.location.replace(`${href}${openComponent()}`);
  };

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
}
