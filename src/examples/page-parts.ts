// The parts that the example pages share: a bar with the name at the top, the foot, a picture, and a face.

/** A picture from its address, with its description. `settings` are the attributes of the image, such as its ratio. */
export const picture = (src: string, alt: string, settings = 'ratio="4x3"'): string =>
  `<cf-image ${settings}><img src="${src}" alt="${alt}"></cf-image>`;

const classes = (...names: readonly string[]): string => names.filter((name) => name !== '').join(' ');

/** The top of a site: its name, a few links and one action. */
export const bar = (
  name: string,
  links: readonly string[],
  action: string,
  band = 'cf-band--line-below',
): string => `<header class="${classes('cf-band cf-band--tight', band)}">
  <div class="cf-container cf-cluster cf-cluster--between">
    <a class="cf-link cf-link--standalone" href="#home"><strong class="cf-heading cf-heading--title-md">${name}</strong></a>
    <nav class="cf-cluster" aria-label="Main">${links.map((label) => `<a class="cf-link" href="#${label.toLowerCase().replaceAll(' ', '-')}">${label}</a>`).join('')}${action}</nav>
  </div>
</header>`;

const column = ([heading, labels]: readonly [string, readonly string[]]): string =>
  `<cf-link-list heading="${heading}" heading-level="2" compact>${labels.map((label) => `<cf-link-list-item href="#more">${label}</cf-link-list-item>`).join('')}</cf-link-list>`;

/** The foot of a site: columns of links and a legal line. */
export const foot = (
  name: string,
  columns: readonly (readonly [string, readonly string[]])[],
): string => `<footer class="cf-band cf-band--subtle cf-band--line-above">
  <div class="cf-container cf-stack cf-stack--loose">
    <div class="cf-grid cf-grid--cols-3">${columns.map(column).join('')}</div>
    <hr class="cf-divider">
    <div class="cf-cluster cf-cluster--between"><p class="cf-caption-text">Copyright 2026 ${name}</p><nav class="cf-cluster" aria-label="Legal"><a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a></nav></div>
  </div>
</footer>`;

/** One part of a page, across the whole width, with its content lined up with the page. */
export const part = (content: string, band = '', container = ''): string =>
  `<section class="${classes('cf-band cf-band--loose', band)}"><div class="${classes('cf-container', container, 'cf-stack cf-stack--loose')}">${content}</div></section>`;

/** A person: the face or initials, the name and what they do. */
export const person = (name: string, role: string): string =>
  `<div class="cf-cluster cf-cluster--nowrap"><cf-avatar name="${name}" decorative></cf-avatar><div><strong>${name}</strong><p class="cf-caption-text">${role}</p></div></div>`;

/** An icon in the brand color. The words beside it say the same, so it is hidden from assistive technology. */
export const icon = (name: string): string => `<span class="cf-icon cf-icon--xl cf-icon--brand cf-icon-${name}" aria-hidden="true"></span>`;
