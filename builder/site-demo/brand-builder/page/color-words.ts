// The words of the list of the colors of the visitor.

/** The text over the list: a paragraph, and the points under it. */
export const INTRO = {
  lead: 'Sort your colors by importance. Pick 1 to 8 by hand or let the brand builder read them from an SVG or PNG logo. The file stays in your browser.',
  points: [
    "Your first color is your main brand color, often the one that stands out most in your logo. If you add a second color, it's your accent color, often the next one you notice. The brand builder always uses each one exactly as you pick it.",
    'Extra colors can be used for buttons, links, borders and text. The brand builder may reorder them, change their use or shade, or leave one out. That depends on how well the colors go together and on accessibility rules that make pages readable for everyone.',
    "Don't worry about the rules. Just pick your brand colors and any extras you like. The brand builder does the rest. In Suggested page colors below, you can edit every color it makes for light and dark pages (up to 17 each) before you create your brand file.",
  ],
} as const;

/** The place of a row in the list, for the names of its buttons. */
export interface Place {
  readonly label: string;
  /** Counted from 1. */
  readonly place: number;
  readonly count: number;
}

/** The label of the row at a place, counted from 0: the first is the main color and the second the accent. */
export const labelOf = (index: number): string => ['Main brand color', 'Accent color'][index] ?? `Color ${index + 1}`;

/** The name of the handle of a row, which also says how it moves the row. */
export const handleName = ({ label, place, count }: Place): string => `Move ${label}, ${place} of ${count}. Drag or use the up and down arrow keys.`;
export const moveUpName = ({ label }: Place): string => `Move ${label} up`;
export const moveDownName = ({ label }: Place): string => `Move ${label} down`;
export const removeName = ({ label }: Place): string => `Remove ${label}`;

/** What a visitor who hears the page is told after a row moved. */
export const announcedMove = ({ label, place, count }: Place): string => `Moved ${label} to position ${place} of ${count}.`;
