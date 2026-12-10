// Helpers of the modal dialog: the page scroll lock.
const LOCK_ATTRIBUTE = 'data-bx-modal-open';

// Keeps the page behind open dialogs from scrolling. One style sheet serves every dialog. It is made when the first dialog opens.
let openCount = 0;
let lockSheet: CSSStyleSheet | null = null;

export const lockScroll = (): void => {
  if (openCount++ !== 0) return;
  lockSheet = new CSSStyleSheet();
  lockSheet.replaceSync(`html[${LOCK_ATTRIBUTE}] { overflow: hidden; }`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, lockSheet];
  document.documentElement.setAttribute(LOCK_ATTRIBUTE, '');
};

export const unlockScroll = (): void => {
  if (openCount <= 0 || --openCount !== 0) return;
  document.documentElement.removeAttribute(LOCK_ATTRIBUTE);
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => sheet !== lockSheet);
  lockSheet = null;
};
