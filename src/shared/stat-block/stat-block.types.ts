import type { ChangeDirection, ChangeSentiment } from '../setting-types';

/** The settings of one stat block, as a stat block and each entry of a metric strip take them. */
export interface StatBlockData {
  readonly label?: string;
  readonly value?: string;
  readonly unit?: string;
  readonly size?: 'medium' | 'large' | 'display';
  readonly centered?: boolean;
  readonly direction?: ChangeDirection;
  readonly sentiment?: ChangeSentiment;
  readonly delta?: string;
  readonly context?: string;
  readonly href?: string;
  readonly linkText?: string;
  readonly variant?: 'default' | 'on-brand';
}
