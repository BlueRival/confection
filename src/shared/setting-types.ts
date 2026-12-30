// The fixed values of the settings that several components share. A setting that one component has lists its values where it is declared.

/** Small, medium or large. */
export type Size = 'sm' | 'md' | 'lg';

/** What a group of buttons with a choice tells each of its buttons. */
export interface ButtonChoice {
  /** Whether one button of the group is chosen, or any number of them. */
  readonly selection: 'single' | 'multiple';
  readonly chosen: boolean;
  /** Whether the whole group is blocked. */
  readonly blocked: boolean;
  /** The place of the button in the group, from 1, and how many there are. */
  readonly position: number;
  readonly count: number;
}

/** How a value is written: as a number, as a percent, or as an amount of money. */
export type NumberFormat = 'number' | 'percent' | 'currency';

/** A set of colors for charts and status displays. */
export type ChartPalette = 'standard' | 'brand' | 'vivid' | 'muted' | 'contrast' | 'monochrome' | 'grayscale';

/** How much time one block of a status strip stands for. */
export type StripStep = 'year' | 'month' | 'week' | 'day' | 'hour' | 'minute';

/** A status that a service can have in a status strip. */
export type StripStatus = 'operational' | 'degraded' | 'partial' | 'outage' | 'maintenance';

/** The edge of the trigger that a menu lines up with. */
export type MenuAlign = 'start' | 'end';

/** How much the button that opens a menu stands out. */
export type MenuButtonVariant = 'primary' | 'secondary' | 'tertiary';

/** The look of the surface of a card. */
export type CardVariant = 'outlined' | 'elevated' | 'subtle' | 'accent';

/** Where a figure went. */
export type ChangeDirection = 'increase' | 'decrease' | 'none';

/** Whether a change is good or bad. */
export type ChangeSentiment = 'positive' | 'negative' | 'neutral';

/** The meaning of a state. */
export type StatusTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';

/** The meaning of a range or a cell of a chart. */
export type ChartTone = 'good' | 'caution' | 'bad' | 'neutral';

/** How safe the action of a confirmation dialog is. */
export type ConfirmationVariant = 'default' | 'warning' | 'destructive';

/** The state of a service. */
export type ServiceState = 'Operational' | 'Degraded' | 'Outage' | 'Maintenance';

/** The order in which a list is sorted. */
export type SortOrder = 'ascending' | 'descending';

/** The meaning of a toast. */
export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

/** The look of a button. */
export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'warning' | 'destructive' | 'accent';

/** What a skeleton draws: one shape (text, title, circle, box), or a ready layout (card, list, row, chart). */
export type SkeletonShape = 'text' | 'title' | 'circle' | 'box' | 'card' | 'list' | 'row' | 'chart';

/** How a status looks: text with an icon, or with a small dot. */
export type StatusForm = 'text' | 'dot';

/** The health of a system. */
export type HealthState = 'operational' | 'degraded' | 'outage' | 'maintenance' | 'unknown';

/** The meaning of a tag, which sets its color. */
export type TagTone = StatusTone | 'brand';

/** The shape before the word of a tag: none, the shape of its tone, or the direction of a change. */
export type TagMark = 'none' | 'tone' | 'increase' | 'decrease' | 'unchanged';

/** Why a region has nothing to show: nothing yet, a search that found nothing, or content that failed to load. */
export type EmptyKind = 'empty' | 'no-results' | 'error';

/** What a button shows: its icons and its label, only the icon, or only the label. */
export type ButtonShow = 'both' | 'icon' | 'label';
