// The choice of the brand above the support desk app. Each link opens the app of its brand in the frame, which works without this script. The script
// opens the brand that the address names, such as ?brand=orchard, marks the link of the brand that shows, and gives the frame the height of the app.
{
  const frame = document.querySelector('iframe[name="support-desk"]');
  const links = [...document.querySelectorAll('a[target="support-desk"]')];
  const mark = (current) => {
    for (const link of links) {
      if (link === current) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };
  for (const link of links) {
    link.addEventListener('click', () => mark(link));
  }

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
  frame.addEventListener('load', fit);
  // A frame that loaded before this script ran gets no load event.
  fit();

  const brand = new URLSearchParams(location.search).get('brand');
  links.find(({ dataset }) => dataset.brand === brand)?.click();
}
