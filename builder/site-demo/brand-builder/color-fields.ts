// The settings of the colors of a brand, as the brand builder asks for them.
import { PALETTE_COLORS } from '../../config/names.ts';
import { choices } from './field-types.ts';
import type { Field, Section } from './field-types.ts';

const PALETTE_WORDS: Readonly<Record<(typeof PALETTE_COLORS)[number], readonly [label: string, hint: string]>> = {
  page: ['Page', 'Background behind the page content.'],
  surface: ['Cards and fields', 'Background of cards, panels, text fields and side menus.'],
  raised: ['Menus and dialogs', 'Background of what opens over the page.'],
  quiet: ['Quiet areas', 'Background of less important areas and of items under the pointer.'],
  brand: ['Page header and footer', 'Background of the bars at the top and bottom.'],
  text: ['Text', 'Default text color.'],
  mutedText: ['Quiet text', 'Hints, captions and placeholders.'],
  line: ['Borders and dividers', 'Card borders and lines between table rows.'],
  outline: ['Input outlines', 'Borders around text fields and checkboxes.'],
  primary: ['Main buttons', 'The main button, checked boxes and the active tab.'],
  onPrimary: ['Text on main buttons', 'Give a color for main buttons first.'],
  selected: ['Selection background', 'Selected rows and menu items.'],
  accent: ['Accent buttons', 'A second kind of button, for something special.'],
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

const COLOR_FORM = 'Use lowercase letters, digits and hyphens.';
const SEEDED = ['keys', 'logo'] as const;
const NAMED = ['keys', 'logo', 'families'] as const;

const role = (name: string, label: string, unset = 'Choose a fitting color for me'): Field => ({
  path: `color.roles.${name}`,
  kind: 'role',
  label,
  unset,
  sources: NAMED,
});

/** The ways to make a second color. */
const STRATEGIES = [
  ...choices(
    {
      monochromatic: [
        'Same color, lighter or darker',
        'A second shade of your main color. It looks tidy and never clashes. Good for a brand that people know by one color.',
      ],
      analogous: ['Similar color', 'It sits close to yours on the color wheel, so the two look related. Good for a calm look with some variety.'],
    },
    'Calm',
  ),
  ...choices(
    {
      complementary: [
        'Opposite color',
        'It sits across the color wheel, which is the strongest contrast. Good for a button that nobody should miss.',
      ],
      'split-complementary': [
        'Softer opposite color',
        'Almost as strong as the opposite color, and easier on the eyes. Good when the opposite color looks too harsh.',
      ],
      triadic: ['Clearly different color', 'It sits a third of the way around the color wheel. Good for a lively, playful brand.'],
      tetradic: ['Medium contrast', 'It sits a quarter of the way around the color wheel. Good for variety without the strongest contrast.'],
    },
    'Contrast',
  ),
];

export const COLOR_SECTIONS: readonly Section[] = [
  {
    id: 'rest',
    tab: 'colors',
    heading: 'The other colors',
    intro: 'confection makes the colors of borders, text and backgrounds from yours. These choices set how they look.',
    parts: [
      {
        path: 'color.harmony',
        kind: 'harmony',
        label: 'Second color',
        help: 'If you enter one brand color, confection can make a second one that goes with it. Designers find such colors on the color wheel, a circle with all colors in rainbow order. Colors close together look calm, and colors far apart stand out.',
        choices: STRATEGIES,
        unset: 'No second color',
        unsetAbout: 'Keep one brand color. The simplest look, and a safe start.',
        strip: 'second',
        sources: SEEDED,
      },
      {
        path: 'color.harmonySide',
        kind: 'side',
        label: 'Which second color do you prefer?',
        hint: 'The color wheel gives two at the same distance from your main color. Try both in the preview.',
        unset: 'Choose for me',
        sources: SEEDED,
      },
      {
        path: 'color.ramp.chroma',
        kind: 'choice',
        label: 'Strength of the shades',
        help: 'confection makes about ten shades of each color, from very light to very dark. Light shades fill backgrounds. Dark shades are for text.',
        choices: choices({
          bell: ['Balanced', 'Strong in the middle and softer at both ends. It suits most brands.'],
          even: ['Even', 'Every shade is about equally strong, so light backgrounds show more of your color.'],
          vivid: ['Vivid', 'Every shade is as strong as it can be. Good for a loud, energetic brand.'],
          muted: ['Soft', 'Every shade is toned down. Good for a quiet or serious brand.'],
        }),
        unset: 'Balanced (default)',
        unsetAbout: 'Strong in the middle and softer at both ends. It suits most brands.',
        strip: 'main',
      },
      {
        path: 'color.neutral.tint',
        kind: 'choice',
        label: 'Grays',
        help: 'Text, borders and backgrounds use many grays. A little of your color in them makes the page look like your brand.',
        choices: choices({
          none: ['Plain gray', 'No color at all. Your brand colors stand out the most.'],
          low: ['A hint of color', 'You feel it more than you see it. It suits most brands.'],
          medium: ['Clearly tinted', 'You can see the color in the grays. The whole page takes on your brand.'],
        }),
        unset: 'A hint of color (default)',
        unsetAbout: 'You feel it more than you see it. It suits most brands.',
        strip: 'grays',
      },
      {
        path: 'color.neutral.hue',
        kind: 'choice',
        label: 'Color in the grays',
        choices: choices({
          primary: ['Your main color', 'The grays match your brand.'],
          warm: ['Warm', 'The grays lean toward yellow, like paper. Friendly and relaxed.'],
          cool: ['Cool', 'The grays lean toward blue, like steel. Crisp and technical.'],
          none: ['No color', 'The grays are plain.'],
        }),
        unset: 'Your main color (default)',
        unsetAbout: 'The grays match your brand.',
        sources: SEEDED,
      },
      {
        path: 'color.blend',
        kind: 'choice',
        label: 'How two brand colors are combined',
        choices: choices({
          none: ['Kept apart', 'Each button and line has one color.'],
          gradient: ['Blended', 'The main button and the brand line fade from your main color into the second one.'],
          stripes: ['Striped', 'The brand line shows your colors side by side.'],
        }),
        unset: 'Kept apart (default)',
        unsetAbout: 'Each button and line has one color.',
      },
    ],
  },
  {
    id: 'light',
    tab: 'colors',
    folded: true,
    heading: 'Exact colors for light mode',
    intro: 'For brand guides that name the color of each part. confection fills in every color you leave blank.',
    parts: paletteOf('light'),
  },
  {
    id: 'dark',
    tab: 'colors',
    folded: true,
    heading: 'Exact colors for dark mode',
    intro: 'Dark mode shows light text on a dark page. confection makes its colors from yours. Fill in only what your brand guide names.',
    parts: paletteOf('dark'),
  },
  {
    id: 'roles',
    tab: 'colors',
    folded: true,
    heading: 'Colors for messages and links',
    intro:
      'confection makes a green for success, a yellow for warnings and a red for errors. If one of your brand colors should do that job, choose it here.',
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
    id: 'shades',
    tab: 'colors',
    folded: true,
    heading: 'Fine tuning',
    intro: 'Small adjustments for designers. The defaults suit most brands.',
    parts: [
      { path: 'color.ink.hex', kind: 'color', label: 'Near-black brand color', hint: 'Used for dark surfaces and shadows in place of black.' },
      { path: 'color.ink.description', kind: 'text', label: 'Description of the near-black color', hint: 'Included with the generated color token.' },
      {
        path: 'color.ramp.hueDrift',
        kind: 'choice',
        label: 'Natural light',
        choices: choices({
          none: ['Off', 'Every shade is a lighter or darker version of the same color.'],
          natural: ['On', 'Light shades turn a little toward yellow and dark ones toward blue, as colors do in the sun and in the shade.'],
        }),
        unset: 'Off (default)',
        unsetAbout: 'Every shade is a lighter or darker version of the same color.',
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
      { path: 'color.neutral.hueHex', kind: 'color', label: 'Color to tint the grays with', hint: 'Takes the place of "Color in the grays" above.' },
      {
        path: 'color.neutral.hueFrom',
        kind: 'family',
        label: 'Color family to tint the grays with',
        unset: 'Use the main color',
        sources: ['families'],
      },
      { path: 'color.neutral.name', kind: 'text', label: 'Name of the grays in code', unset: 'slate, stone or gray', sources: SEEDED },
    ],
  },
  {
    id: 'sources',
    tab: 'colors',
    folded: true,
    heading: 'Color names and lists',
    intro: 'The colors as the brand file lists them, with the names that developers see in code.',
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
    ],
  },
];
