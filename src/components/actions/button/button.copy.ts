// What a button copies, and how it shows the result.
import type { IconName } from '../../../shared/icon/icon-paths';

/** The state of a button that copies: at rest, just copied, or just refused. */
export type CopyState = 'idle' | 'copied' | 'failed';

/** The settings of a button that say what it copies. */
export interface CopySettings {
  readonly copyValue?: string;
  readonly copyFrom?: string;
}

/** How long the result shows before the button is at rest again, in milliseconds. */
export const RESULT_MS = 2000;

/** The icon of each result. */
export const RESULT_ICONS: Readonly<Record<Exclude<CopyState, 'idle'>, IconName>> = { copied: 'check', failed: 'error' };

/** Whether a click on the button copies something. */
export const isCopier = ({ copyValue, copyFrom }: CopySettings): boolean => copyValue !== undefined || Boolean(copyFrom);

// The element that the selector finds: in the root that holds the button first, then in the document.
function elementFor(host: HTMLElement, selector: string): Element | null {
  const root = host.getRootNode();
  const local = root instanceof ShadowRoot ? root.querySelector(selector) : null;
  return local ?? document.querySelector(selector);
}

/** The text to copy: the value, or else what the element that `copyFrom` selects holds. Null when there is no such element. */
export function textToCopy(host: HTMLElement, { copyValue, copyFrom }: CopySettings): string | null {
  if (copyValue !== undefined) {
    return copyValue;
  }
  const source = copyFrom ? elementFor(host, copyFrom) : null;
  if (!source) {
    return null;
  }
  return ('value' in source && typeof source.value === 'string' ? source.value : (source.textContent ?? '')).trim();
}
