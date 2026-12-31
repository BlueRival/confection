import type { IconName } from '../../../shared/icon/icon-paths';
import type { ChangeDirection, ChangeSentiment, StatusTone } from '../../../shared/setting-types';

/** One column of a table. */
export interface TableColumn {
  readonly label: string;
  readonly numeric?: boolean;
}

/**
 * One cell of a table: a text, a number, or an object. `{ text, tone }` is a tag that names a state, `{ amount, direction, sentiment }`
 * is a tag that says a change, `{ text, tone, icon, iconOnly }` fills its cell in a table with `fillCells`, `{ text, href }` is a link, and `{ slot }` holds content of your own.
 */
export type TableCell =
  | string
  | number
  | null
  | undefined
  | {
      readonly text?: string;
      readonly tone?: StatusTone;
      readonly icon?: IconName;
      readonly iconOnly?: boolean;
      readonly direction?: ChangeDirection;
      readonly sentiment?: ChangeSentiment;
      readonly amount?: string;
      readonly href?: string;
      readonly slot?: string;
    };
