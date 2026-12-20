import { ICON_PATHS } from '../../../shared/icon/icon-paths';
import type { IconName } from '../../../shared/icon/icon-paths';
import { itemText } from '../../../shared/slots';
import type { SideNavigationItem } from '../../navigation/side-navigation/side-navigation.types';

const isIconName = (name: string): name is IconName => name in ICON_PATHS;

// A name that is not an icon of the library draws the info icon, as the icon function of the library always did.
const iconOf = (name: string): IconName | undefined => (name ? (isIconName(name) ? name : 'info') : undefined);

// The name of a section tag, the id that its link in the navigation points to.
export const sectionName = (section: Element): string => itemText(section, 'name');

// The link of the navigation that one section tag adds.
export const linkOf = (section: Element, group: string): SideNavigationItem => ({
  label: itemText(section, 'heading'),
  href: `#${sectionName(section)}`,
  icon: iconOf(itemText(section, 'icon')),
  current: sectionName(section) === group,
});

// Moves focus to the heading of a section tag, when the tag is drawn by the library.
export const focusSectionHeading = (section: Element): void => {
  const focus: unknown = Reflect.get(section, 'focusHeading');
  if (typeof focus === 'function') {
    void focus.call(section);
  }
};
