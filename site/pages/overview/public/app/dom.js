// Small helpers to make elements. A setting of a cf- element is a property, so it can be a list or a function.

// Each brand has its own library. The page of the app names the brand.
const LIBRARY = new URL(`../demo/${document.documentElement.dataset.brand.toLowerCase()}/html/`, import.meta.url).href;
const known = new Map();

/** Loads the script of a component when the app first uses it. */
function load(tag) {
  if (tag.startsWith('cf-') && !known.has(tag)) {
    known.set(
      tag,
      import(`${LIBRARY}${tag}.js`).then(({ defineCustomElement }) => defineCustomElement()),
    );
  }
}

/** Resolves when the script of every component that the app has used so far is there. */
export const loaded = () => Promise.allSettled(known.values());

/** An element with its settings and children. `on` holds listeners, and a name with a dash is an attribute. */
export function el(tag, settings = {}, ...children) {
  load(tag);
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(settings)) {
    if (name === 'on') {
      Object.entries(value).forEach(([event, listener]) => element.addEventListener(event, listener));
    } else if (name === 'class' || name === 'slot' || name.includes('-')) {
      element.setAttribute(name, value);
    } else {
      element[name] = value;
    }
  }
  element.append(...children.flat().filter((child) => child !== undefined && child !== null));
  return element;
}

/** A row of parts side by side, which wraps. */
export const cluster = (...children) => el('div', { class: 'cf-cluster' }, ...children);

/** Parts under each other. */
export const stack = (...children) => el('div', { class: 'cf-stack' }, ...children);

/** Parts of equal width, side by side while there is room. */
export const grid = (columns, ...children) => el('div', { class: `app-grid app-grid--${columns}` }, ...children);

/** A word in a colored pill: success, warning, error, info, or none. */
export const pill = (label, tone) => el('cf-status', { form: 'pill', label, tone });

/** The state of one service in a card, with more parts under it. */
export const stateCard = ({ state, detail, ...settings }, ...children) =>
  el('cf-card', { headingLevel: 3, ...settings }, stack(el('cf-status', { form: 'pill', state: state.toLowerCase(), detail }), ...children));

/** The start of a screen: its title, a line about it, and its actions at the other end. */
export const screenTitle = (heading, lead, ...actions) =>
  el(
    'header',
    { class: 'cf-cluster cf-cluster--between cf-cluster--bottom' },
    el('div', { class: 'cf-stack cf-stack--tight' }, el('h1', { class: 'cf-page-title' }, heading), el('p', { class: 'cf-lead-paragraph' }, lead)),
    ...actions,
  );

export const text = (words) => el('p', { class: 'cf-paragraph cf-body-text' }, words);

/** A chart in its card. */
export const chartCard = (settings, ...children) => el('cf-card', {}, el('cf-chart-layout', { level: 2, ...settings }, ...children));

/** A list of names and values. */
export const facts = (entries) =>
  el(
    'cf-key-value-list',
    { variant: 'bordered' },
    entries.map(([label, value]) => el('cf-key-value-list-row', { label }, value)),
  );
