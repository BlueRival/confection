// The settings that a config may hold and that change nothing in a library. They stay valid, so a config that has one still builds, and the build says so.
import type { Config } from './schema.ts';

interface Ignored {
  readonly setting: string;
  readonly isSet: (config: Config) => boolean;
  /** Why it has no effect, or what to use. */
  readonly why: string;
}

export const IGNORED_SETTINGS: readonly Ignored[] = [
  ...(['title', 'role', 'summary'] as const).map((key) => ({
    setting: `color.brand[].${key}`,
    isSet: ({ color }: Config) => color.brand?.some((one) => one[key] !== undefined) === true,
    why: 'only description is in a library',
  })),
  { setting: 'type.site', isSet: ({ type }) => type.site !== undefined, why: 'the fonts are those of headings, body and plain' },
  { setting: 'type.host', isSet: ({ type }) => type.host !== undefined, why: 'the library always holds its own font files' },
  { setting: 'brand.site', isSet: ({ brand }) => brand.site !== undefined, why: 'no component shows it' },
  {
    setting: 'compat.fontSizeOrder',
    isSet: ({ compat }) => compat?.fontSizeOrder !== undefined,
    why: 'the order of the font sizes is not in a library',
  },
  { setting: 'color.officialCell', isSet: ({ color }) => color.officialCell !== undefined, why: 'a library holds no table of the brand colors' },
  {
    setting: 'color.neutral.hue',
    isSet: ({ color }) => color.families !== undefined && color.neutral?.hue !== undefined,
    why: 'with color.families, set the hue of the neutral with hueFrom or hueHex',
  },
];

/** A line for each setting of the config that has no effect. */
export const ignoredSettings = (config: Config): readonly string[] =>
  IGNORED_SETTINGS.filter(({ isSet }) => isSet(config)).map(({ setting, why }) => `${setting} has no effect: ${why}.`);
