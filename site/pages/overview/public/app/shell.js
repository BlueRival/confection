// The frame around every screen: the header, the menu on the left, the command palette, and the messages in the corner.
import { el, loaded } from './dom.js';

export const MENU = [
  { id: 'overview', label: 'Overview', icon: 'home' },
  { id: 'monitoring', label: 'Monitoring', icon: 'activity' },
  { id: 'map', label: 'Delivery map', icon: 'map' },
  { id: 'shipments', label: 'Shipments', icon: 'package' },
  { id: 'planning', label: 'Planning', icon: 'calendar' },
  { id: 'finance', label: 'Finance', icon: 'chart' },
  { id: 'admin', label: 'Administration', icon: 'settings' },
];

/** The name of a screen. */
export const titleOf = (screen) => MENU.find(({ id }) => id === screen).label;

/** Shows a message in the corner, with an action when it has one. */
export function say(message, { variant = 'success', actionLabel, onAction } = {}) {
  const toast = el('cf-toast', { variant, duration: 6000, ...(actionLabel ? { actionLabel, on: { 'cf-action': onAction } } : {}) }, message);
  document.querySelector('cf-toast-region').append(toast);
}

// The name of the app and of the team, as the link to the first screen.
const identity = (brand) =>
  el(
    'div',
    { class: 'cf-stack cf-stack--tight' },
    el(
      'a',
      { class: 'cf-link cf-link--standalone', href: '#overview' },
      el('strong', { class: 'cf-heading cf-heading--title-md' }, `${brand} Parcel`),
    ),
    el('span', { class: 'cf-caption-text' }, 'Operations'),
  );

// The bar of the header: a band in the brand color, with the name at one end and the actions at the other.
const bar = (name, ...actions) =>
  el(
    'header',
    { slot: 'header', class: 'cf-band cf-band--brand cf-band--tight' },
    el('div', { class: 'cf-container cf-cluster cf-cluster--between' }, name, el('div', { class: 'cf-cluster' }, ...actions)),
  );

const header = (brand, openPalette) =>
  bar(
    identity(brand),
    el('cf-button', { variant: 'secondary', size: 'sm', iconStart: 'search', on: { click: openPalette } }, 'Search'),
    el(
      'cf-dropdown-menu',
      {
        variant: 'plain',
        align: 'end',
        label: 'Account of Dana Ortiz',
        items: [
          { label: 'Your settings', value: 'admin', icon: 'settings' },
          { label: 'Sign out', value: 'out', icon: 'log-out', divider: true },
        ],
        on: {
          'cf-select': ({ detail }) =>
            detail.value === 'admin' ? (location.hash = '#admin') : say('This is a sample app, so you stay signed in.', { variant: 'info' }),
        },
      },
      el('cf-avatar', { slot: 'trigger', name: 'Dana Ortiz', size: 'sm', decorative: true }),
      el(
        'div',
        { slot: 'header', class: 'cf-stack cf-stack--tight' },
        el('span', { class: 'cf-label-text cf-label-text--lg' }, 'Dana Ortiz'),
        el('span', { class: 'cf-helper-text' }, 'Administrator'),
      ),
    ),
  );

const palette = (commands) =>
  el('cf-command-palette', {
    hotkey: 'k',
    label: 'Search the app',
    placeholder: 'Search screens and actions',
    commands: [
      ...MENU.map(({ id, label, icon }) => ({ label, icon, group: 'Go to', value: id })),
      ...commands.map(({ label, icon, value }) => ({ label, icon, group: 'Actions', value })),
    ],
    on: {
      'cf-select': ({ detail }) => {
        const action = commands.find(({ value }) => value === detail.value);
        location.hash = action ? action.screen : detail.value;
        action?.run();
      },
    },
  });

/** Puts the frame on the page and returns the function that shows a screen in it. */
export function frame(brand, commands) {
  const search = palette(commands);
  const menu = el('cf-side-navigation', { slot: 'nav', label: 'Screens' });
  const main = el('div', { class: 'app-screen' });
  const shell = el(
    'cf-app-shell',
    {},
    header(brand, () => (search.open = true)),
    menu,
    main,
  );
  document.body.replaceChildren(shell, search, el('cf-toast-region'));
  let asked;
  return async (id, content) => {
    asked = content;
    menu.items = MENU.map(({ id: item, label, icon }) => ({ label, icon, href: `#${item}`, current: item === id }));
    // A screen appears complete: once the scripts of all its parts are there. The note shows only when that takes a while (app.css).
    main.replaceChildren(el('p', { class: 'cf-paragraph cf-body-text app-loading', role: 'status' }, `Loading ${titleOf(id)}`));
    await loaded();
    // The visitor may have asked for another screen since.
    if (asked === content) {
      main.replaceChildren(...content);
      scrollTo(0, 0);
    }
  };
}
