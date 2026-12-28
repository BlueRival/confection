import type { IconName } from '../../../shared/icon/icon-paths';
import type { BadgeTone } from '../../../shared/setting-types';

/** The color of a callout: a meaning, the main color of the brand, or a color of the chart palette by its number. */
export type CalloutColor = BadgeTone | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** The types of callout that the library has. */
export type CalloutTypeName = 'info' | 'success' | 'warning' | 'error' | 'neutral' | 'brand' | 'restricted' | 'insight';

/** The type of a callout: one of the library, or any name an application gave to `defineCallout`. */
export type CalloutVariant = CalloutTypeName | (string & Record<never, never>);

/** A type of callout: the color, the icon, the title and the fill that a callout of the type has when it sets none itself. */
export interface CalloutType {
  readonly color?: CalloutColor;
  readonly icon?: IconName;
  /** The title: words, or the key of a text of `defineLanguage`. */
  readonly heading?: string;
  /** Fills the callout with its color. */
  readonly strong?: boolean;
}
