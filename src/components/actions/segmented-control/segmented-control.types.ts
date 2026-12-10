/** One choice of a segmented control, as given in `options`. `value` defaults to `label`. */
export interface SegmentOption {
  value?: string;
  label: string;
  icon?: string;
  disabled?: boolean;
}

/** One segment as the control draws it. */
export interface Segment {
  value: string;
  label: string;
  icon: string;
  disabled: boolean;
}
