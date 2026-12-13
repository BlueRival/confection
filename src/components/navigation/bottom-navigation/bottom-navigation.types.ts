import type { IconName } from '../../../shared/icon/icon-paths';

/** One link of the bottom navigation. */
export interface BottomNavigationItem {
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
  readonly current?: boolean;
}
