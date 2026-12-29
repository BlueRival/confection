// What the form of the brand builder is made of: tabs, sections, and a field for each setting of a brand file.

/** Where the colors of a brand come from. A brand file uses one of the four. */
export const COLOR_SOURCES = ['keys', 'logo', 'families', 'exact'] as const;
export type ColorSource = (typeof COLOR_SOURCES)[number];

export interface Choice {
  readonly value: string;
  readonly label: string;
  /** The heading that the choice stands under in a list. */
  readonly under?: string;
  /** What the choice does and why somebody picks it. It shows while the choice is selected. */
  readonly about?: string;
  /** The font that draws the label, when the choice is a font. */
  readonly font?: string;
}

/** What a field asks for. A `role` is one of the colors of the brand, a `family` is one of its color families, and a `side` is a way to turn on the color
 * wheel: the brand decides what there is. */
export type FieldKind = 'color' | 'text' | 'flag' | 'choice' | 'steps' | 'font' | 'plain-font' | 'role' | 'family' | 'side' | 'harmony';

/** A row of colors that shows what a setting does. */
export type StripName = 'second' | 'main' | 'grays';

export interface Field {
  /** The place in the brand file. In a list, it starts at the item. */
  readonly path: string;
  readonly kind: FieldKind;
  readonly label: string;
  readonly hint?: string;
  /** What the setting is, for somebody who does not know the word. It opens from a button beside the field. */
  readonly help?: string;
  readonly choices?: readonly Choice[];
  /** What holds when the setting is left out: the value for steps and flags, and the words for the rest. */
  readonly unset?: string;
  /** What leaving the setting out does and why. It shows while nothing is selected. */
  readonly unsetAbout?: string;
  readonly strip?: StripName;
  /** The sources of colors that the setting works with. Without it, all of them. */
  readonly sources?: readonly ColorSource[];
}

/** Settings that a brand file has a list of. */
export interface FieldList {
  readonly path: string;
  readonly label: string;
  /** The name of one item, such as "Brand color". */
  readonly item: string;
  readonly hint?: string;
  readonly fields: readonly Field[];
  readonly max?: number;
  /** The list always has the same number of items. */
  readonly fixed?: boolean;
  readonly sources?: readonly ColorSource[];
}

export type TabId = 'colors' | 'fonts' | 'icons' | 'shapes' | 'details';

export interface Tab {
  readonly id: TabId;
  readonly label: string;
  /** What the tab is for, in a sentence or two. */
  readonly intro: string;
}

export interface Section {
  readonly id: string;
  readonly tab: TabId;
  readonly heading: string;
  readonly intro?: string;
  /** Few people need the section: it is closed when the page opens. */
  readonly folded?: boolean;
  readonly parts: readonly (Field | FieldList)[];
}

export const isList = (part: Field | FieldList): part is FieldList => 'fields' in part;

/** The path of a setting in the form of the schema: `[]` for the items of a list. */
export const settingPaths = (part: Field | FieldList): readonly string[] =>
  isList(part) ? part.fields.map((field) => `${part.path}[].${field.path}`) : [part.path];

/** Whether a part of the form has an effect with this source of colors. */
export const worksWith = (part: Field | FieldList, source: ColorSource): boolean => part.sources === undefined || part.sources.includes(source);

/** Choices by their values, each with its label, or with its label and what it does. */
export const choices = (labels: Readonly<Record<string, string | readonly [label: string, about: string]>>, under?: string): readonly Choice[] =>
  Object.entries(labels).map(([value, words]) => ({
    value,
    ...(typeof words === 'string' ? { label: words } : { label: words[0], about: words[1] }),
    ...(under === undefined ? {} : { under }),
  }));
