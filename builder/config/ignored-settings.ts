// The settings that a config may hold and that change nothing in a library. They stay valid, so a config that has one still builds, and the build says so.
import type { Config } from './schema.ts';

interface Ignored {
  readonly setting: string;
  readonly isSet: (config: Config) => boolean;
  /** Why it has no effect, or what to use. */
  readonly why: string;
}

export const IGNORED_SETTINGS: readonly Ignored[] = [
  {
    setting: 'color.neutral.hue',
    isSet: ({ color }) => color.families !== undefined && color.neutral?.hue !== undefined,
    why: 'with color.families, set the hue of the neutral with hueFrom or hueHex',
  },
];

/** A line for each setting of the config that has no effect. */
export const ignoredSettings = (config: Config): readonly string[] =>
  IGNORED_SETTINGS.filter(({ isSet }) => isSet(config)).map(({ setting, why }) => `${setting} has no effect: ${why}.`);
