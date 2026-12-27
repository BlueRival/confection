// Writes text to the clipboard and tells a screen reader how it went.
import { textOf } from './language/language';
import { announce } from './live-region-announcer/live-region-announcer.helpers';

// Used only when the Clipboard API does not exist, such as on a page served without HTTPS. The focus goes back to where it was.
function legacyCopy(text: string): boolean {
  const before = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    if (before instanceof HTMLElement) {
      before.focus();
    }
  }
}

/** Whether the text was written to the clipboard. A browser that refuses the write (no permission, a page that is not in focus) did not write it. */
export const isWritten = async (text: string): Promise<boolean> => {
  try {
    if (!navigator.clipboard?.writeText) {
      return legacyCopy(text);
    }
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

/** Writes the text to the clipboard and announces the result in the language of the element. Says whether it was written. */
export const copyText = async (host: HTMLElement, text: string): Promise<boolean> => {
  const written = await isWritten(text);
  announce(textOf(host, written ? 'copied' : 'couldNotCopy'), { politeness: written ? 'polite' : 'assertive' });
  return written;
};
