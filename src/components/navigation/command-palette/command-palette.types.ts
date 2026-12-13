import type { IconName } from '../../../shared/icon/icon-paths';

/** One command of the palette. */
export interface PaletteCommand {
  label: string;
  value?: string;
  group?: string;
  icon?: IconName;
  description?: string;
  /** Other words people may type to find the command. They are not shown. */
  keywords?: string;
  href?: string;
}

/** The commands of one group that match, in the order they show. `first` is the position of its first command in the whole list. */
export interface PaletteGroup {
  readonly name: string;
  readonly first: number;
  readonly commands: readonly PaletteCommand[];
}
