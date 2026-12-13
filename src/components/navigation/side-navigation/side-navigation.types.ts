import type { IconName } from '../../../shared/icon/icon-paths';

// One entry of the side navigation. An entry with `children` is a group.
export interface SideNavigationItem {
  readonly label: string;
  readonly href?: string;
  readonly current?: boolean;
  readonly icon?: IconName;
  readonly children?: readonly SideNavigationItem[];
}
