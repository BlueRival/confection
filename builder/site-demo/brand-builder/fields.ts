// The settings of a brand file as the brand builder of the website asks for them: a label and a sentence in plain words for each, in sections. The table is
// data, and fields.test.ts holds it against the schema of the brand file, so a setting that is added there and not here fails the test.
import { PALETTE_COLORS } from '../../config/names.ts';

/** Where the colors of a brand come from. A brand file uses one of the four. */
export const COLOR_SOURCES = ['keys', 'logo', 'families', 'exact'] as const;
export type ColorSource = (typeof COLOR_SOURCES)[number];

export interface Choice {
  readonly value: string;
  readonly label: string;
}

/** What a field asks for. A `role` is one of the colors of the brand, and a `family` is one of its color families: the brand decides what there is. */
export type FieldKind = 'color' | 'text' | 'flag' | 'choice' | 'steps' | 'font' | 'plain-font' | 'role' | 'family';

export interface Field {
  /** The place in the brand file. In a list, it starts at the item. */
  readonly path: string;
  readonly kind: FieldKind;
  readonly label: string;
  readonly hint?: string;
  readonly choices?: readonly Choice[];
  /** What holds when the setting is left out: the value for steps and flags, and the words for the rest. */
  readonly unset?: string;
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

export interface Section {
  readonly id: string;
  readonly heading: string;
  readonly intro?: string;
  /** Open when the page opens. */
  readonly open?: boolean;
  /** The preview does not change with these settings. */
  readonly unseen?: boolean;
  readonly parts: readonly (Field | FieldList)[];
}

export const isList = (part: Field | FieldList): part is FieldList => 'fields' in part;

const choices = (labels: Readonly<Record<string, string>>): readonly Choice[] => Object.entries(labels).map(([value, label]) => ({ value, label }));

const PALETTE_WORDS: Readonly<Record<(typeof PALETTE_COLORS)[number], readonly [label: string, hint: string]>> = {
  page: ['Page', 'The page behind everything.'],
  surface: ['Surface', 'Cards, panels, text fields and side menus.'],
  raised: ['Raised surface', 'Menus and dialogs, which lie above the page.'],
  quiet: ['Quiet surface', 'Areas that step back, and an item under the pointer.'],
  brand: ['Brand surface', 'The header and the footer of an app.'],
  text: ['Text', 'The main text.'],
  mutedText: ['Muted text', 'Hints, captions and placeholders.'],
  line: ['Line', 'Borders of cards, and lines between rows.'],
  outline: ['Outline', 'The border of a text field or a checkbox.'],
  primary: ['Primary', 'The main button, a checked box and the chosen tab.'],
  onPrimary: ['Text on primary', 'The text on the main button. It needs a primary color.'],
  selected: ['Selected', 'The background of a chosen row or menu item.'],
  accent: ['Accent', 'A second kind of button.'],
  success: ['Success', 'Something went well.'],
  warning: ['Warning', 'Something asks for care.'],
  error: ['Error', 'Something is wrong, and deleting.'],
  info: ['Information', 'Something to know.'],
};

const paletteOf = (theme: 'light' | 'dark'): readonly Field[] =>
  PALETTE_COLORS.map((name) => {
    const [label, hint] = PALETTE_WORDS[name];
    return { path: `color.palette.${theme}.${name}`, kind: 'color', label, hint };
  });

const KINDS_OF_FONT = choices({
  'serif-oldstyle': 'Serif, old style',
  'serif-transitional': 'Serif, transitional',
  'serif-slab': 'Serif, slab',
  'sans-grotesque': 'Sans serif, grotesque',
  'sans-humanist': 'Sans serif, humanist',
  'sans-geometric': 'Sans serif, geometric',
  mono: 'Monospace',
});

const kindOfFont = (role: string, label: string): Field => ({
  path: `type.${role}.category`,
  kind: 'choice',
  label,
  hint: 'It picks a font when none is chosen above.',
  choices: KINDS_OF_FONT,
  unset: 'The kind of the chosen font',
});

const BY_LANGUAGE = 'By the language of the page';
const COLOR_FORM = 'Lower case letters, digits and hyphens.';
const SEEDED = ['keys', 'logo'] as const;
const NAMED = ['keys', 'logo', 'families'] as const;

const role = (name: string, label: string, unset = 'Chosen by hue'): Field => ({
  path: `color.roles.${name}`,
  kind: 'role',
  label,
  unset,
  sources: NAMED,
});

export const SECTIONS: readonly Section[] = [
  {
    id: 'colors',
    heading: 'Brand colors',
    open: true,
    parts: [
      {
        path: 'color.seeds.keys',
        label: 'Brand colors',
        item: 'Brand color',
        hint: 'One to eight colors, the main one first.',
        max: 8,
        sources: ['keys'],
        fields: [
          { path: 'hex', kind: 'color', label: 'Color' },
          { path: 'name', kind: 'text', label: 'Name', hint: 'For the names of the design tokens, such as ocean.', unset: 'A word for the color' },
        ],
      },
      {
        path: 'color.seeds.logo',
        kind: 'text',
        label: 'Path of the logo file',
        hint: 'It starts at the folder of the brand file.',
        sources: ['logo'],
      },
      {
        path: 'color.brand',
        label: 'Brand colors',
        item: 'Brand color',
        hint: 'A family with the same name as a brand color is made from that color.',
        sources: ['families'],
        fields: [
          { path: 'name', kind: 'text', label: 'Name', hint: COLOR_FORM },
          { path: 'hex', kind: 'color', label: 'Color' },
          { path: 'description', kind: 'text', label: 'Description', hint: 'What the description of its token says.' },
          { path: 'label', kind: 'text', label: 'Name in sentences', hint: 'Used for the brand color ink.', unset: 'The name' },
        ],
      },
      {
        path: 'color.families',
        label: 'Color families',
        item: 'Family',
        hint: 'Eight families, each a scale from light to dark. Their order is fixed: primary, error, visited links, success, warning, accent, information, gray.',
        fixed: true,
        sources: ['families'],
        fields: [
          { path: 'name', kind: 'text', label: 'Name', hint: 'Lower case letters and digits.' },
          { path: 'anchor', kind: 'color', label: 'Made from', hint: 'Without it, the brand color of the same name is used.' },
        ],
      },
      {
        path: 'color.blend',
        kind: 'choice',
        label: 'Where brand colors meet',
        hint: 'How your brand colors look side by side, as in the brand line and the main button.',
        choices: choices({ none: 'Each stands alone', gradient: 'One runs into the next', stripes: 'Side by side in stripes' }),
        unset: 'Each stands alone',
      },
      {
        path: 'color.fit',
        kind: 'choice',
        label: 'A brand color that is hard to read as text',
        choices: choices({
          keep: 'Keep it, and use another shade for text',
          snap: 'Move it to the nearest shade that is readable',
          strict: 'Stop the build',
        }),
        unset: 'Keep it, and use another shade for text',
        sources: SEEDED,
      },
      {
        path: 'color.harmony',
        kind: 'choice',
        label: 'How an accent color is made',
        hint: 'Used when none of your brand colors can be the accent.',
        choices: choices({
          monochromatic: 'The same hue',
          analogous: 'A hue close by',
          complementary: 'The opposite hue',
          'split-complementary': 'Beside the opposite hue',
          triadic: 'One of three hues, evenly spread',
          tetradic: 'One of four hues, evenly spread',
        }),
        unset: 'A hue close by',
        sources: SEEDED,
      },
    ],
  },
  {
    id: 'fonts',
    heading: 'Fonts and icons',
    open: true,
    parts: [
      { path: 'type.headings.family', kind: 'font', label: 'Font of headings', unset: 'By the kind of font' },
      { path: 'type.body.family', kind: 'font', label: 'Font of body text', unset: 'By the kind of font' },
      { path: 'type.plain.family', kind: 'plain-font', label: 'Font of code and plain text', unset: 'By the kind of font' },
      {
        path: 'type.iconStyle',
        kind: 'choice',
        label: 'Icons',
        choices: choices({
          fine: 'Fine lines',
          crisp: 'Crisp lines',
          sharp: 'Sharp corners',
          soft: 'Soft corners',
          round: 'Round corners',
          square: 'Square ends',
          bold: 'Bold lines',
        }),
        unset: 'Drawn to match the body font',
      },
      kindOfFont('headings', 'Kind of font of headings'),
      kindOfFont('body', 'Kind of font of body text'),
      kindOfFont('plain', 'Kind of font of code and plain text'),
    ],
  },
  {
    id: 'shape',
    heading: 'Corners, lines and shadows',
    open: true,
    parts: [
      {
        path: 'shape.corners',
        kind: 'steps',
        label: 'Corners, in pixels',
        hint: 'The corners of cards. Those of buttons, fields and dialogs follow.',
        choices: ['0', '2', '4', '8', '12', '16', '24'].map((value) => ({ value, label: value })),
        unset: '4',
      },
      {
        path: 'shape.lines',
        kind: 'steps',
        label: 'Lines',
        hint: 'How thick borders and rules are.',
        choices: choices({ fine: 'Fine', regular: 'Regular', strong: 'Strong' }),
        unset: 'regular',
      },
      {
        path: 'shape.elevation',
        kind: 'steps',
        label: 'Shadows',
        hint: 'Under menus, dialogs and what else lies above the page.',
        choices: choices({ flat: 'Flat', soft: 'Soft', layered: 'Layered' }),
        unset: 'soft',
      },
    ],
  },
  {
    id: 'light',
    heading: 'Exact colors, light mode',
    intro: 'Colors that your brand guide names are used exactly as they are. Leave the rest empty: they are made to match.',
    parts: paletteOf('light'),
  },
  {
    id: 'dark',
    heading: 'Exact colors, dark mode',
    intro: 'The same colors for dark mode. Leave empty what your brand guide does not name.',
    parts: paletteOf('dark'),
  },
  {
    id: 'shades',
    heading: 'Grays and shades',
    parts: [
      { path: 'color.ink.hex', kind: 'color', label: 'Ink', hint: 'A near-black of your brand, for dark surfaces and shadows.' },
      { path: 'color.ink.description', kind: 'text', label: 'Description of the ink', hint: 'What the description of its token says.' },
      {
        path: 'color.neutral.tint',
        kind: 'choice',
        label: 'Color in the grays',
        choices: choices({ none: 'None', low: 'A little', medium: 'More' }),
        unset: 'A little',
      },
      {
        path: 'color.neutral.hue',
        kind: 'choice',
        label: 'Hue of the grays',
        choices: choices({ primary: 'That of the main color', warm: 'Warm', cool: 'Cool', none: 'None' }),
        unset: 'That of the main color',
        sources: SEEDED,
      },
      { path: 'color.neutral.hueHex', kind: 'color', label: 'Take the hue of the grays from a color' },
      {
        path: 'color.neutral.hueFrom',
        kind: 'family',
        label: 'Take the hue of the grays from a family',
        unset: 'The main color',
        sources: ['families'],
      },
      { path: 'color.neutral.name', kind: 'text', label: 'Name of the grays', unset: 'slate, stone or gray', sources: SEEDED },
      {
        path: 'color.ramp.chroma',
        kind: 'choice',
        label: 'Strength of the shades',
        hint: 'How strong each color is from its lightest to its darkest shade.',
        choices: choices({
          bell: 'Softer toward both ends',
          even: 'The same in every shade',
          vivid: 'Stronger everywhere',
          muted: 'Softer everywhere',
        }),
        unset: 'Softer toward both ends',
      },
      {
        path: 'color.ramp.hueDrift',
        kind: 'choice',
        label: 'Hue of the shades',
        choices: choices({ none: 'The same in every shade', natural: 'Light ones toward yellow, dark ones toward blue' }),
        unset: 'The same in every shade',
      },
    ],
  },
  {
    id: 'roles',
    heading: 'What each color stands for',
    intro: 'Each is chosen by its hue. Set one when your brand uses a color in another way.',
    parts: [
      { path: 'color.roles.primary', kind: 'role', label: 'Actions and links', unset: 'The first family', sources: ['families'] },
      role('accent', 'Accent', 'The second brand color'),
      role('success', 'Success'),
      role('warning', 'Warning'),
      role('error', 'Error'),
      role('info', 'Information'),
      role('visited', 'Visited links'),
    ],
  },
  {
    id: 'formats',
    heading: 'Dates and numbers',
    parts: [
      {
        path: 'formats.preset',
        kind: 'choice',
        label: 'Region',
        hint: 'It sets all the formats at once.',
        choices: choices({
          us: 'United States',
          'canada-en': 'Canada, English',
          'canada-fr': 'Canada, French',
          uk: 'United Kingdom',
          europe: 'Europe',
          iso: 'International standard (ISO)',
        }),
        unset: BY_LANGUAGE,
      },
      { path: 'formats.date', kind: 'text', label: 'Date', hint: 'Such as YYYY-MM-DD, MM/DD/YYYY or D MMM YYYY.', unset: 'By the region' },
      {
        path: 'formats.time',
        kind: 'choice',
        label: 'Time',
        choices: choices({ '24h': '14:30', 'AM/PM': '2:30 PM', 'am/pm': '2:30 pm', 'a.m./p.m.': '2:30 p.m.', 'A.M./P.M.': '2:30 P.M.' }),
        unset: 'By the region',
      },
      {
        path: 'formats.decimal',
        kind: 'choice',
        label: 'Mark before decimals',
        choices: choices({ '.': 'Point', ',': 'Comma' }),
        unset: 'By the region',
      },
      {
        path: 'formats.thousands',
        kind: 'choice',
        label: 'Mark between thousands',
        choices: choices({ ',': 'Comma', '.': 'Point', "'": 'Apostrophe', space: 'Space', none: 'None' }),
        unset: 'By the region',
      },
      {
        path: 'formats.weekStart',
        kind: 'choice',
        label: 'First day of the week',
        choices: choices({ sunday: 'Sunday', monday: 'Monday', saturday: 'Saturday' }),
        unset: 'By the region',
      },
      { path: 'formats.currency', kind: 'text', label: 'Currency', hint: 'Three letters, such as CAD.', unset: 'USD' },
      {
        path: 'formats.fiscalYearStart',
        kind: 'choice',
        label: 'First month of the fiscal year',
        choices: 'January February March April May June July August September October November December'
          .split(' ')
          .map((month) => ({ value: month, label: month })),
        unset: 'January',
      },
      {
        path: 'formats.units',
        kind: 'choice',
        label: 'Units of your own content',
        choices: choices({ metric: 'Metric', us: 'US' }),
        unset: 'By the region',
      },
    ],
  },
  {
    id: 'words',
    heading: 'Names and words',
    intro: 'The words that the page header, the page footer and the descriptions use. The preview does not show them.',
    unseen: true,
    parts: [
      { path: 'name', kind: 'text', label: 'Name of the brand' },
      { path: 'brand.formalName', kind: 'text', label: 'Full name', hint: 'In the page footer.', unset: 'The name of the brand' },
      { path: 'brand.reference', kind: 'text', label: 'Name in a sentence', hint: 'Such as "the Example company".', unset: 'The name of the brand' },
      {
        path: 'brand.adjective',
        kind: 'text',
        label: 'Name before another word',
        hint: 'As in "Example fiscal year".',
        unset: 'The name of the brand',
      },
      { path: 'brand.officialSite', kind: 'flag', label: 'The site says that it is an official one', unset: 'false' },
      { path: 'terms.tenant', kind: 'text', label: 'Whom a service is run for', hint: 'One lower case word, such as department.', unset: 'account' },
      { path: 'terms.serviceName', kind: 'text', label: 'What the brand calls its services', unset: 'Services' },
    ],
  },
  {
    id: 'library',
    heading: 'Library files',
    intro: 'How the files of your library are written. The preview shows only the mode.',
    unseen: true,
    parts: [
      {
        path: 'theme.default',
        kind: 'steps',
        label: 'Mode of a page that names none',
        hint: 'Light follows the device of the visitor. Dark is always dark.',
        choices: choices({ light: 'Light', dark: 'Dark' }),
        unset: 'light',
      },
      { path: 'prefix', kind: 'text', label: 'Start of every tag', hint: 'Two to four lower case letters: acme gives <acme-button>.', unset: 'cf' },
      { path: 'sourceMaps', kind: 'flag', label: 'Source maps', unset: 'true' },
      { path: 'minify', kind: 'flag', label: 'Scripts as short as they can be', unset: 'true' },
      {
        path: 'obfuscate',
        kind: 'flag',
        label: 'Codes in place of internal names',
        hint: 'It needs short scripts and no source maps.',
        unset: 'false',
      },
      {
        path: 'color.official',
        label: 'Record of source colors',
        item: 'Source color',
        hint: 'Colors of your brand guide that the library keeps as a record and does not use.',
        fields: [
          { path: 'name', kind: 'text', label: 'Name', hint: COLOR_FORM },
          { path: 'hex', kind: 'color', label: 'Color' },
          { path: 'description', kind: 'text', label: 'Description', hint: 'What the description of its token says.' },
        ],
      },
    ],
  },
];

/** The path of a setting in the form of the schema: `[]` for the items of a list. */
export const settingPaths = (part: Field | FieldList): readonly string[] =>
  isList(part) ? part.fields.map((field) => `${part.path}[].${field.path}`) : [part.path];

/** Whether a part of the form has an effect with this source of colors. */
export const worksWith = (part: Field | FieldList, source: ColorSource): boolean => part.sources === undefined || part.sources.includes(source);
