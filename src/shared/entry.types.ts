import type { IconName } from './icon/icon-paths';

/**
 * One entry of a list that a person chooses from: the same in every menu and in every navigation, so one list can go in a menu and at the side of a page.
 * Each guidance says which of these its component draws.
 */
export interface Entry {
  readonly label: string;
  /** The address that the entry leads to. An entry without one is a button, and the page listens for the choice. */
  readonly href?: string;
  readonly icon?: IconName;
  /** What the choice reports. Without it, the label. */
  readonly value?: string;
  /** The page that is open now. */
  readonly current?: boolean;
  readonly disabled?: boolean;
  /** For an action that cannot be undone, such as a deletion. */
  readonly warning?: boolean;
  /** Draws a line above the entry. */
  readonly divider?: boolean;
  /** Words above the entry, which name the entries from this one to the next heading or line. */
  readonly heading?: string;
  /** The keys of an action, at the end of the entry. The page listens for them. */
  readonly shortcut?: string;
  /** An entry that a person checks: any number of the entries with a checkbox, or one of the entries with a radio between two headings or lines. */
  readonly type?: 'checkbox' | 'radio';
  readonly checked?: boolean;
  /** The entries below this one. */
  readonly children?: readonly Entry[];
}

/** What a list of entries tells the page about a choice. `checked` is there for an entry that a person checks. */
export interface EntryChoice {
  value: string;
  checked?: boolean;
}
