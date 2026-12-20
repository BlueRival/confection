import { deepActiveElement } from '../../../shared/focus';
import { lockScroll, unlockScroll } from '../../../shared/scroll-lock';
import type { PaletteCommand, PaletteGroup } from './command-palette.types';

// A command matches when it holds every word of the query, in any order.
const matches = (command: PaletteCommand, words: readonly string[]): boolean => {
  const text = [command.label, command.group, command.description, command.keywords].join(' ').toLowerCase();
  return words.every((word) => text.includes(word));
};

/** The commands that match the typed text, by group. The groups keep the order in which they first appear. */
export function matchingGroups(commands: readonly PaletteCommand[], query: string): PaletteGroup[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = commands.filter((command) => matches(command, words));
  const names = [...new Set(found.map((command) => command.group ?? ''))];
  let first = 0;
  return names.map((name) => {
    const group = { name, first, commands: found.filter((command) => (command.group ?? '') === name) };
    first += group.commands.length;
    return group;
  });
}

/** Opens the dialog over the page. The function it returns closes the dialog and gives the focus back. */
export function showOverPage(dialog: HTMLDialogElement): () => void {
  const opener = deepActiveElement();
  dialog.showModal();
  lockScroll();
  return () => {
    if (dialog.open) {
      dialog.close();
    }
    unlockScroll();
    if (opener instanceof HTMLElement && opener.isConnected) {
      opener.focus();
    }
  };
}
