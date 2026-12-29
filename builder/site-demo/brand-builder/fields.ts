// The settings of a brand file as the brand builder of the website asks for them, in tabs and sections, in words for somebody who is new to design. The table
// is data, and fields.test.ts holds it against the schema of the brand file, so a setting that is added there and not here fails the test.
import { COLOR_SECTIONS } from './color-fields.ts';
import { choices } from './field-types.ts';
import type { Field, Section, Tab } from './field-types.ts';

export const TABS: readonly Tab[] = [
  {
    id: 'colors',
    label: 'Colors',
    intro: 'Start with the colors you already have, even if it is only one. confection makes all the others from them, for light and dark mode.',
  },
  {
    id: 'fonts',
    label: 'Fonts',
    intro: 'A brand usually has one font for headings and one for everything else. Using the same font for both is fine too.',
  },
  { id: 'icons', label: 'Icons', intro: 'Icons are the small pictures on buttons and menus. Their lines look best when they match your font.' },
  {
    id: 'shapes',
    label: 'Shapes',
    intro: 'Set how round corners are, how thick lines are, and how shadows look. Square and thin looks formal. Round and bold looks friendly.',
  },
  { id: 'details', label: 'Details', intro: 'Your brand name, date and number formats, and options for developers. You can skip all of these.' },
];

const KINDS_OF_FONT = choices({
  'serif-oldstyle': 'Classic serif, like a novel',
  'serif-transitional': 'Sharp serif, like a newspaper',
  'serif-slab': 'Slab serif, like a typewriter',
  'sans-grotesque': 'Neutral sans serif, like a road sign',
  'sans-humanist': 'Warm sans serif, close to handwriting',
  'sans-geometric': 'Geometric sans serif, built from circles and lines',
  mono: 'Equal width, like code',
});

const kindOfFont = (role: string, label: string): Field => ({
  path: `type.${role}.category`,
  kind: 'choice',
  label,
  choices: KINDS_OF_FONT,
  unset: 'Use the font above',
});

const BY_LANGUAGE = 'Use the page language';
const COLOR_FORM = 'Use lowercase letters, digits and hyphens.';

export const SECTIONS: readonly Section[] = [
  ...COLOR_SECTIONS,
  {
    id: 'fonts',
    tab: 'fonts',
    heading: 'Fonts',
    parts: [
      {
        path: 'type.headings.family',
        kind: 'font',
        label: 'Heading font',
        hint: 'For page titles, section headings and large numbers. This is where a font with character fits.',
        unset: 'Choose by style',
      },
      {
        path: 'type.body.family',
        kind: 'font',
        label: 'Text font',
        hint: 'For paragraphs, buttons, menus and forms. Pick one that is easy to read when it is small.',
        unset: 'Choose by style',
      },
      {
        path: 'type.plain.family',
        kind: 'plain-font',
        label: 'Code font',
        hint: 'For code and ID numbers. Every character is equally wide, so columns line up. Few brands have one, so any of these is fine.',
        unset: 'Choose by style',
      },
    ],
  },
  {
    id: 'kinds',
    tab: 'fonts',
    folded: true,
    heading: 'Choose a font by style',
    intro: 'If you know the style but not the font, leave the font above on "Choose by style" and pick the style here.',
    parts: [
      kindOfFont('headings', 'Style of the heading font'),
      kindOfFont('body', 'Style of the text font'),
      kindOfFont('plain', 'Style of the code font'),
    ],
  },
  {
    id: 'icons',
    tab: 'icons',
    heading: 'Icons',
    parts: [
      {
        path: 'type.iconStyle',
        kind: 'choice',
        label: 'Icon style',
        hint: 'See the icons change under Samples.',
        choices: choices({
          fine: 'Fine lines',
          crisp: 'Crisp lines',
          sharp: 'Sharp corners',
          soft: 'Soft corners',
          round: 'Round corners',
          square: 'Square ends',
          bold: 'Bold lines',
        }),
        unset: 'Match the text font',
      },
    ],
  },
  {
    id: 'shapes',
    tab: 'shapes',
    heading: 'Shapes',
    parts: [
      {
        path: 'shape.corners',
        kind: 'steps',
        label: 'Corner roundness (px)',
        hint: '0 is square and looks formal. Higher numbers are rounder and look friendlier. 4 to 8 suits most brands.',
        help: 'The number is the size of the corners of a card, in pixels. Buttons, fields and dialogs get corners that go with it.',
        choices: ['0', '2', '4', '8', '12', '16', '24'].map((value) => ({ value, label: value })),
        unset: '4',
      },
      {
        path: 'shape.lines',
        kind: 'steps',
        label: 'Line thickness',
        hint: 'For borders and dividers. Fine looks elegant. Strong looks bold.',
        choices: choices({ fine: 'Fine', regular: 'Regular', strong: 'Strong' }),
        unset: 'regular',
      },
      {
        path: 'shape.elevation',
        kind: 'steps',
        label: 'Shadows',
        hint: 'Shadows lift menus and dialogs off the page. Flat uses lines instead.',
        choices: choices({ flat: 'Flat', soft: 'Soft', layered: 'Layered' }),
        unset: 'soft',
      },
    ],
  },
  {
    id: 'words',
    tab: 'details',
    heading: 'Brand name',
    parts: [
      {
        path: 'name',
        kind: 'text',
        label: 'Brand name',
        hint: 'Page headers, footers and descriptions of the finished library show it. The preview here does not.',
      },
    ],
  },
  {
    id: 'terms',
    tab: 'details',
    folded: true,
    heading: 'Other names and words',
    intro: 'For a brand that writes its name in more than one way, or has its own words for accounts and services.',
    parts: [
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
    id: 'formats',
    tab: 'details',
    folded: true,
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
    id: 'library',
    tab: 'details',
    folded: true,
    heading: 'Library files',
    intro: 'Of these settings, only the default color mode appears in the preview. Check the others in the generated library files.',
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
