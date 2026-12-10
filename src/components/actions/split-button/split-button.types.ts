import type { IconName } from '../../../shared/icon-paths';

/** One entry of the menu of a split button. `value` defaults to `label`. */
export interface MenuItem {
  label: string;
  value?: string;
  icon?: IconName;
  href?: string;
  warning?: boolean;
  disabled?: boolean;
  divider?: boolean;
}
