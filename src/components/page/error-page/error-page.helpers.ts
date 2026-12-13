import { ICON_PATHS } from '../../../shared/icon/icon-paths';
import type { IconName } from '../../../shared/icon/icon-paths';

const isIconName = (name: string): name is IconName => name in ICON_PATHS;

// A name that is not an icon of the library draws the info icon, as the icon function of the library always did.
export const helpIcon = (name: string): IconName => (isIconName(name) ? name : 'info');
