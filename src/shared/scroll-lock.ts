// Keeps the page behind an open modal surface from scrolling. Every surface that locks the page shares one count, so the page scrolls again when the last
// of them lets go.
const LOCK_ATTRIBUTE = 'data-cf-scroll-locked';

let locks = 0;
let lockSheet: CSSStyleSheet | null = null;

// A new style sheet in a document makes the browser work out the style of every element of the page again. The sheet is added once, at the first lock,
// and stays. After that a lock changes one attribute of the root element and nothing else.
const adoptLockSheet = (): void => {
  if (lockSheet !== null) {
    return;
  }
  lockSheet = new CSSStyleSheet();
  lockSheet.replaceSync(`html[${LOCK_ATTRIBUTE}] { overflow: hidden; }`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, lockSheet];
};

/** Stops the page from scrolling. Each call is matched by one call of `unlockScroll`. */
export const lockScroll = (): void => {
  if (locks++ !== 0) {
    return;
  }
  adoptLockSheet();
  document.documentElement.setAttribute(LOCK_ATTRIBUTE, '');
};

/** Lets the page scroll again, when every surface that locked it has let go. */
export const unlockScroll = (): void => {
  if (locks <= 0 || --locks !== 0) {
    return;
  }
  document.documentElement.removeAttribute(LOCK_ATTRIBUTE);
};
