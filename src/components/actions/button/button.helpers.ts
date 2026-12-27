/** What a button shows: its icons and its label, only the icon, or only the label. */
export type ButtonShow = 'both' | 'icon' | 'label';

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
