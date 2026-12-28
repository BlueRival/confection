// The settings of a brand file as the brand builder of the website asks for them: a label and a sentence in plain words for each, in sections. The table is
// data, and fields.test.ts holds it against the schema of the brand file, so a setting that is added there and not here fails the test.
import { PALETTE_COLORS } from '../../config/names.ts';

/** Where the colors of a brand come from. A brand file uses one of the four. */
export const COLOR_SOURCES = ['keys', 'logo', 'families', 'exact'] as const;
export type ColorSource = (typeof COLOR_SOURCES)[number];

export interface Choice {
  readonly value: string;
  readonly label: string;
  /** The font that draws the label, when the choice is a font. */
  readonly font?: string;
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
  page: ['Page', 'Background behind the page content.'],
  surface: ['Surface', 'Background of cards, panels, text fields and side menus.'],
  raised: ['Raised surface', 'Menus and dialogs that open over the page.'],
  quiet: ['Subtle surface', 'Less prominent areas and items under the pointer.'],
  brand: ['Brand surface', 'Background of the app header and footer.'],
  text: ['Text', 'Default text color.'],
  mutedText: ['Muted text', 'Hints, captions and placeholders.'],
  line: ['Borders and dividers', 'Card borders and lines between table rows.'],
  outline: ['Input outlines', 'Borders around text fields and checkboxes.'],
  primary: ['Primary', 'The main button, checked boxes and the active tab.'],
  onPrimary: ['Primary button text', 'Requires a primary color in this palette.'],
  selected: ['Selection background', 'Selected rows and menu items.'],
  accent: ['Accent', 'Alternate button color.'],
  success: ['Success', 'Confirmation that an action succeeded.'],
  warning: ['Warning', 'Messages that need attention.'],
  error: ['Error', 'Error messages and delete actions.'],
  info: ['Information', 'General notices.'],
};

/** The label of each setting of color.palette. */
export const PALETTE_LABELS: Readonly<Record<string, string>> = Object.fromEntries(
  Object.entries(PALETTE_WORDS).map(([name, [label]]) => [name, label]),
);

const paletteOf = (theme: 'light' | 'dark'): readonly Field[] =>
  PALETTE_COLORS.map((name) => {
    const [label, hint] = PALETTE_WORDS[name];
    return { path: `color.palette.${theme}.${name}`, kind: 'color', label, hint };
  });

const KINDS_OF_FONT = choices({
  'serif-oldstyle': 'Old-style serif',
  'serif-transitional': 'Transitional serif',
  'serif-slab': 'Slab serif',
  'sans-grotesque': 'Grotesque sans serif',
  'sans-humanist': 'Humanist sans serif',
  'sans-geometric': 'Geometric sans serif',
  mono: 'Monospace',
});

const kindOfFont = (role: string, label: string): Field => ({
  path: `type.${role}.category`,
  kind: 'choice',
  label,
  hint: 'If you leave the font name blank, confection chooses a font from this category.',
  choices: KINDS_OF_FONT,
  unset: "Use the selected font's category",
});

const BY_LANGUAGE = 'Use the page language';
const COLOR_FORM = 'Use lowercase letters, digits and hyphens.';
const SEEDED = ['keys', 'logo'] as const;
const NAMED = ['keys', 'logo', 'families'] as const;

const role = (name: string, label: string, unset = 'Choose by hue'): Field => ({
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
        hint: 'Enter one to eight colors. Put your main color first.',
        max: 8,
        sources: ['keys'],
        fields: [
          { path: 'hex', kind: 'color', label: 'Color' },
          { path: 'name', kind: 'text', label: 'Name', hint: 'Used in design token names, for example ocean.', unset: 'an automatic name' },
        ],
      },
      {
        path: 'color.seeds.logo',
        kind: 'text',
        label: 'Logo file path',
        hint: 'Use a path relative to the folder containing the brand file.',
        sources: ['logo'],
      },
      {
        path: 'color.brand',
        label: 'Named brand colors',
        item: 'Named color',
        hint: 'A color family with the same name as a brand color is based on that color.',
        sources: ['families'],
        fields: [
          { path: 'name', kind: 'text', label: 'Name', hint: COLOR_FORM },
          { path: 'hex', kind: 'color', label: 'Color' },
          { path: 'description', kind: 'text', label: 'Description', hint: 'Included with the generated color token.' },
          { path: 'label', kind: 'text', label: 'Name in prose', hint: 'Used for the brand color named "ink".', unset: 'the color name' },
        ],
      },
      {
        path: 'color.families',
        label: 'Color families',
        item: 'Family',
        hint: 'Each family runs from light to dark. The eight roles, in order, are primary, error, visited links, success, warning, accent, information and gray.',
        fixed: true,
        sources: ['families'],
        fields: [
          { path: 'name', kind: 'text', label: 'Name', hint: 'Use lowercase letters and digits.' },
          { path: 'anchor', kind: 'color', label: 'Base color', hint: 'Leave blank to use the brand color with the same name as the family.' },
        ],
      },
      {
        path: 'color.blend',
        kind: 'choice',
        label: 'Brand color blend',
        hint: 'Applies to the brand line and the main button.',
        choices: choices({ none: 'Separate colors', gradient: 'Gradient', stripes: 'Stripes' }),
        unset: 'Separate colors',
      },
      {
        path: 'color.fit',
        kind: 'choice',
        label: 'When a brand color is hard to read as text',
        choices: choices({
          keep: 'Use a readable shade for text',
          snap: 'Change the brand color',
          strict: 'Stop the build',
        }),
        unset: 'Use a readable shade for text',
        sources: SEEDED,
      },
      {
        path: 'color.harmony',
        kind: 'choice',
        label: 'Accent color rule',
        hint: 'Applies when none of your brand colors is suitable as the accent.',
        choices: choices({
          monochromatic: 'Same hue',
          analogous: 'Nearby hue',
          complementary: 'Opposite hue',
          'split-complementary': 'A hue next to the opposite hue',
          triadic: 'One of three evenly spaced hues',
          tetradic: 'One of four evenly spaced hues',
        }),
        unset: 'Nearby hue',
        sources: SEEDED,
      },
    ],
  },
  {
    id: 'fonts',
    heading: 'Fonts and icons',
    open: true,
    parts: [
      { path: 'type.headings.family', kind: 'font', label: 'Heading font', unset: 'Choose by category' },
      { path: 'type.body.family', kind: 'font', label: 'Body text font', unset: 'Choose by category' },
      { path: 'type.plain.family', kind: 'plain-font', label: 'Font for code and plain text', unset: 'Choose by category' },
      {
        path: 'type.iconStyle',
        kind: 'choice',
        label: 'Icon style',
        choices: choices({
          fine: 'Fine lines',
          crisp: 'Crisp lines',
          sharp: 'Sharp corners',
          soft: 'Soft corners',
          round: 'Round corners',
          square: 'Square ends',
          bold: 'Bold lines',
        }),
        unset: 'Match the body font',
      },
      kindOfFont('headings', 'Heading font category'),
      kindOfFont('body', 'Body font category'),
      kindOfFont('plain', 'Font category for code and plain text'),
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
        label: 'Card corner radius (px)',
        hint: 'Button, field and dialog corners are based on the card radius.',
        choices: ['0', '2', '4', '8', '12', '16', '24'].map((value) => ({ value, label: value })),
        unset: '4',
      },
      {
        path: 'shape.lines',
        kind: 'steps',
        label: 'Line thickness',
        hint: 'Applies to borders and dividers.',
        choices: choices({ fine: 'Fine', regular: 'Regular', strong: 'Strong' }),
        unset: 'regular',
      },
      {
        path: 'shape.elevation',
        kind: 'steps',
        label: 'Shadows',
        hint: 'Applies to menus, dialogs and other overlays.',
        choices: choices({ flat: 'Flat', soft: 'Soft', layered: 'Layered' }),
        unset: 'soft',
      },
    ],
  },
  {
    id: 'light',
    heading: 'Light mode colors',
    intro: 'Enter the exact colors your brand guide specifies. confection fills in the colors you leave blank.',
    parts: paletteOf('light'),
  },
  {
    id: 'dark',
    heading: 'Dark mode colors',
    intro: 'Exact colors for dark mode. confection fills in the colors you leave blank.',
    parts: paletteOf('dark'),
  },
  {
    id: 'shades',
    heading: 'Grays and shades',
    parts: [
      { path: 'color.ink.hex', kind: 'color', label: 'Ink', hint: 'Choose a near-black brand color for dark surfaces and shadows.' },
      { path: 'color.ink.description', kind: 'text', label: 'Ink description', hint: 'Included with the generated color token.' },
      {
        path: 'color.neutral.tint',
        kind: 'choice',
        label: 'Gray tint strength',
        choices: choices({ none: 'None', low: 'Low', medium: 'Medium' }),
        unset: 'Low',
      },
      {
        path: 'color.neutral.hue',
        kind: 'choice',
        label: 'Gray hue',
        choices: choices({ primary: 'Match the main color', warm: 'Warm', cool: 'Cool', none: 'None' }),
        unset: 'Match the main color',
        sources: SEEDED,
      },
      { path: 'color.neutral.hueHex', kind: 'color', label: 'Source color for the gray hue' },
      {
        path: 'color.neutral.hueFrom',
        kind: 'family',
        label: 'Source family for the gray hue',
        unset: 'Use the main color',
        sources: ['families'],
      },
      { path: 'color.neutral.name', kind: 'text', label: 'Gray family name', unset: 'slate, stone or gray', sources: SEEDED },
      {
        path: 'color.ramp.chroma',
        kind: 'choice',
        label: 'Color intensity',
        hint: 'Controls how vivid a color looks from light to dark.',
        choices: choices({
          bell: 'Softer toward both ends',
          even: 'Even across all shades',
          vivid: 'Vivid throughout',
          muted: 'Muted throughout',
        }),
        unset: 'Softer toward both ends',
      },
      {
        path: 'color.ramp.hueDrift',
        kind: 'choice',
        label: 'Hue shift across shades',
        choices: choices({ none: 'Keep the same hue', natural: 'Shift lighter shades toward yellow and darker shades toward blue' }),
        unset: 'Keep the same hue',
      },
    ],
  },
  {
    id: 'roles',
    heading: 'Color roles',
    intro: 'If your brand reserves a color for a role such as warnings or links, assign it here.',
    parts: [
      { path: 'color.roles.primary', kind: 'role', label: 'Actions and links', unset: 'Use the first color family', sources: ['families'] },
      role('accent', 'Accent', 'Use the second brand color'),
      role('success', 'Success'),
      role('warning', 'Warning'),
      role('error', 'Error'),
      role('info', 'Information'),
      role('visited', 'Visited links'),
    ],
  },
  {
    id: 'formats',
    heading: 'Regional formats',
    parts: [
      {
        path: 'formats.preset',
        kind: 'choice',
        label: 'Region',
        hint: 'Choose regional defaults, then adjust individual formats below.',
        choices: choices({
          us: 'United States',
          'canada-en': 'Canada (English)',
          'canada-fr': 'Canada (French)',
          uk: 'United Kingdom',
          europe: 'Europe',
          iso: 'International standard (ISO)',
        }),
        unset: BY_LANGUAGE,
      },
      {
        path: 'formats.date',
        kind: 'text',
        label: 'Date format',
        hint: 'Use a pattern such as YYYY-MM-DD, MM/DD/YYYY or D MMM YYYY.',
        unset: 'the regional format',
      },
      {
        path: 'formats.time',
        kind: 'choice',
        label: 'Time format',
        choices: choices({ '24h': '14:30', 'AM/PM': '2:30 PM', 'am/pm': '2:30 pm', 'a.m./p.m.': '2:30 p.m.', 'A.M./P.M.': '2:30 P.M.' }),
        unset: 'Regional default',
      },
      {
        path: 'formats.decimal',
        kind: 'choice',
        label: 'Decimal separator',
        choices: choices({ '.': 'Point', ',': 'Comma' }),
        unset: 'Regional default',
      },
      {
        path: 'formats.thousands',
        kind: 'choice',
        label: 'Thousands separator',
        choices: choices({ ',': 'Comma', '.': 'Point', "'": 'Apostrophe', space: 'Space', none: 'None' }),
        unset: 'Regional default',
      },
      {
        path: 'formats.weekStart',
        kind: 'choice',
        label: 'First day of the week',
        choices: choices({ sunday: 'Sunday', monday: 'Monday', saturday: 'Saturday' }),
        unset: 'Regional default',
      },
      { path: 'formats.currency', kind: 'text', label: 'Currency code', hint: 'Use a three-letter code such as CAD.', unset: 'USD' },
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
        label: 'Measurement units for your content',
        choices: choices({ metric: 'Metric', us: 'US' }),
        unset: 'Regional default',
      },
    ],
  },
  {
    id: 'words',
    heading: 'Brand names and terms',
    intro: 'Build the library to see these names in headers, footers and descriptions.',
    unseen: true,
    parts: [
      { path: 'name', kind: 'text', label: 'Brand name' },
      { path: 'brand.formalName', kind: 'text', label: 'Formal brand name', hint: 'Appears in the page footer.', unset: 'the brand name' },
      {
        path: 'brand.reference',
        kind: 'text',
        label: 'Name in a sentence',
        hint: 'Include an article if needed, as in "the Example company".',
        unset: 'the brand name',
      },
      {
        path: 'brand.adjective',
        kind: 'text',
        label: 'Brand name before a noun',
        hint: 'For example, "Example" in "Example fiscal year".',
        unset: 'the brand name',
      },
      { path: 'brand.officialSite', kind: 'flag', label: 'Label the site as official', unset: 'false' },
      {
        path: 'terms.tenant',
        kind: 'text',
        label: 'Term for the group using a service',
        hint: 'Use one lowercase word, such as department.',
        unset: 'account',
      },
      { path: 'terms.serviceName', kind: 'text', label: 'Label for services', unset: 'Services' },
    ],
  },
  {
    id: 'library',
    heading: 'Library files',
    intro: 'Of these settings, only the default color mode appears in the preview. Check the others in the generated library files.',
    unseen: true,
    parts: [
      {
        path: 'theme.default',
        kind: 'steps',
        label: 'Default color mode',
        hint: "For pages without a mode, Light follows the visitor's device setting. Dark always uses dark mode.",
        choices: choices({ light: 'Light', dark: 'Dark' }),
        unset: 'light',
      },
      {
        path: 'prefix',
        kind: 'text',
        label: 'Component tag prefix',
        hint: 'Use two to four lowercase letters. For example, acme gives <acme-button>.',
        unset: 'cf',
      },
      { path: 'sourceMaps', kind: 'flag', label: 'Generate source maps', unset: 'true' },
      { path: 'minify', kind: 'flag', label: 'Minify scripts', unset: 'true' },
      {
        path: 'obfuscate',
        kind: 'flag',
        label: 'Obfuscate internal names',
        hint: 'Requires minified scripts with source maps turned off.',
        unset: 'false',
      },
      {
        path: 'color.official',
        label: 'Reference colors',
        item: 'Source color',
        hint: 'The library records these brand guide colors for reference only.',
        fields: [
          { path: 'name', kind: 'text', label: 'Name', hint: COLOR_FORM },
          { path: 'hex', kind: 'color', label: 'Color' },
          { path: 'description', kind: 'text', label: 'Description', hint: 'Included with the generated color token.' },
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
