// The lists of the sample fields in the brand builder. The page itself holds everything that is text.
const set = (selector, values) => Object.assign(document.querySelector(selector), values);

set('#pickup', {
  options: [
    { value: 'shop', label: 'In the shop' },
    { value: 'home', label: 'At my door' },
  ],
});
set('#size', {
  options: [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
  ],
});

// A link of the samples leads nowhere.
document.addEventListener('click', (event) => {
  if (event.composedPath().some((node) => node instanceof HTMLAnchorElement)) {
    event.preventDefault();
  }
});
