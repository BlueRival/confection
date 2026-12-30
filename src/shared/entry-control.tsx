// The control of one entry, in every menu and every navigation: a link when the entry leads somewhere, and a button when the page acts on the choice.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { Entry } from './entry.types';

/** What the component gives the control. */
export interface EntryControl {
  readonly id?: string;
  readonly part: string;
  readonly class: Record<string, boolean>;
  readonly role?: string;
  readonly title?: string;
  readonly tabindex?: string;
  readonly 'aria-checked'?: string;
  readonly onClick: (event: MouseEvent) => void;
  readonly onPointerEnter?: (event: PointerEvent) => void;
}

/** Whether an entry is a link. A disabled entry and an entry that a person checks are buttons. */
export const isLink = (entry: Entry): boolean => Boolean(entry.href) && !entry.disabled && !entry.type;

export const entryControl = (entry: Entry, control: EntryControl, content: VNode | VNode[]) => {
  const shared = { ...control, 'aria-current': entry.current ? 'page' : undefined, 'aria-disabled': entry.disabled ? 'true' : undefined };
  return isLink(entry) ? (
    <a {...shared} href={entry.href}>
      {content}
    </a>
  ) : (
    <button {...shared} type="button">
      {content}
    </button>
  );
};
