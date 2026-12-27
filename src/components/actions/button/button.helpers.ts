import type { ButtonChoice, ButtonShow } from '../../../shared/setting-types';

/** The settings of a button that give it its name. */
export interface ButtonFacts {
  readonly show: ButtonShow;
  readonly label?: string;
  readonly iconStart?: string;
  readonly iconEnd?: string;
  readonly badge?: string;
  readonly dot: boolean;
  readonly badgeLabel?: string;
}

/** Whether the icon is all that shows. A button without an icon shows its label. */
export const isIconOnly = ({ show, iconStart, iconEnd }: ButtonFacts): boolean => show === 'icon' && Boolean(iconStart ?? iconEnd);

/** What the count or the dot means, in words. */
export const noteOf = ({ badge, dot, badgeLabel }: ButtonFacts): string => (badge || dot ? badgeLabel || badge || '' : '');

/** The label, then the meaning of the count or the dot. Without a label, the text between the tags is the name. */
export const nameOf = (facts: ButtonFacts): string | undefined => (facts.label ? [facts.label, noteOf(facts)].filter(Boolean).join(', ') : undefined);

/** The setting that a reader or a screen reader user would miss, or null. */
export const missingOf = (facts: ButtonFacts): string | null => {
  if (facts.show === 'icon' && !facts.label) {
    return 'label: with show="icon" it is the accessible name of the button.';
  }
  if (facts.show === 'icon' && !isIconOnly(facts)) {
    return 'icon-start: with show="icon" it is all that shows.';
  }
  return facts.dot && !noteOf(facts) ? 'badge-label: it says what the dot means.' : null;
};

/** What a screen reader is told about a button that keeps a state: a toggle is pressed or not, and one of several choices is chosen and has a place among them. */
export const stateOf = (choice: ButtonChoice | undefined, toggle: boolean, pressed: boolean): Record<string, string | undefined> => {
  if (choice?.selection === 'single') {
    return {
      role: 'radio',
      'aria-checked': String(choice.chosen),
      'aria-posinset': String(choice.position),
      'aria-setsize': String(choice.count),
      'aria-pressed': undefined,
    };
  }
  const on = choice ? choice.chosen : pressed;
  return { 'aria-pressed': choice || toggle ? String(on) : undefined };
};
