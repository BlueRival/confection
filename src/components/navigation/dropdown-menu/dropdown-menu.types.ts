import type { IconName } from '../../../shared/icon-paths';

/** One entry of a menu. `value` defaults to `label`. `divider` draws a line above the item. */
export interface DropdownMenuItem {
  label: string;
  value?: string;
  icon?: IconName;
  href?: string;
  warning?: boolean;
  disabled?: boolean;
  divider?: boolean;
}
