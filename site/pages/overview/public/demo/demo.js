// The demo page of one brand. Every brand folder has the same page; only its library differs.

const channels = [
  { value: 'email', label: 'By email', phrase: 'by email' },
  { value: 'chat', label: 'In team chat', phrase: 'in team chat' },
  { value: 'text', label: 'By text message', phrase: 'by text message' },
];
const often = [
  { value: 'now', label: 'Right away', phrase: 'right away' },
  { value: 'hour', label: 'Once an hour', phrase: 'once an hour' },
  { value: 'day', label: 'Once a day', phrase: 'once a day' },
];
const themeKey = 'confection-demo-theme';

const find = (selector) => document.querySelector(selector);
const form = find('#alert');
const saved = find('#saved');
const message = find('#saved-message');

// The page around the demo holds the dark mode switch and keeps its choice under themeKey. The theme is always set by
// name. Without it the library follows the computer's own setting, so on a computer set to dark the switch could not
// turn the demo light.
const showTheme = (on) => {
  document.documentElement.dataset.theme = on ? 'dark' : 'light';
};
const startDark = () => {
  const stored = sessionStorage.getItem(themeKey);
  return stored === null ? matchMedia('(prefers-color-scheme: dark)').matches : stored === 'dark';
};

const labelOf = (list, value) => list.find((item) => item.value === value)?.phrase ?? '';

showTheme(startDark());
find('cf-select').options = channels.map(({ value, label }) => ({ value, label }));
find('cf-radio-group').options = often.map(({ value, label }) => ({ value, label }));

// The page loads only the components it uses: the ones on the page and the one in the saved message.
const tags = new Set([...document.querySelectorAll('*'), ...message.content.querySelectorAll('*')].map(({ localName }) => localName).filter((name) => name.startsWith('cf-')));
await Promise.all([...tags].map(async (tag) => (await import(new URL(`components/${tag}.js`, document.baseURI).href)).defineCustomElement()));

// Every demo on the page follows the switch as soon as the page stores a new choice.
addEventListener('storage', ({ key, newValue }) => {
  if (key === themeKey) showTheme(newValue === 'dark');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const callout = message.content.firstElementChild.cloneNode(true);
  const weekends = fields.has('weekends') ? ', weekends included' : '';
  callout.textContent = `"${fields.get('name')}" goes out ${labelOf(channels, fields.get('channel'))}, ${labelOf(often, fields.get('often'))}, when a customer waits longer than ${fields.get('minutes')} minutes${weekends}.`;
  saved.replaceChildren(callout);
});

find('#cancel').addEventListener('click', () => {
  form.reset();
  saved.replaceChildren();
});
