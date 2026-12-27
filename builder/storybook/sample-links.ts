// The links in a sample. Storybook opens every link in the window around it, so a link of a sample would load another page over the browser. A link to a
// place in the sample goes there. Any other link does nothing, because the pages that samples name do not exist.

const isLink = (target: EventTarget): target is Element => target instanceof Element && target.matches('a[href]:not([download])');

function goTo(place: HTMLElement): void {
  place.scrollIntoView({ block: 'nearest' });
  place.focus({ preventScroll: true });
  if (document.activeElement !== place) {
    place.tabIndex = -1;
    place.focus({ preventScroll: true });
  }
}

/** Keeps the page when a person follows a link in the sample. A component of the sample hears the click first, as in an application. */
export function keepPage(sample: Element): void {
  sample.addEventListener('click', (event) => {
    const link = event.composedPath().find(isLink);
    if (link === undefined || event.defaultPrevented) {
      return;
    }
    event.preventDefault();
    const [, id = ''] = link.getAttribute('href')?.split('#') ?? [];
    const place = id === '' ? null : sample.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
    if (place !== null) {
      goTo(place);
    }
  });
}
