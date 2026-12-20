import { ICON_PATHS } from '../../../shared/icon/icon-paths';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { Segment, SegmentOption } from './segmented-control.types';

/** Whether the text names an icon of the library. */
export const isIconName = (name: string): name is IconName => name in ICON_PATHS;

/** The segments of a list of options, with the defaults filled in. */
export const segmentsOf = (options: readonly SegmentOption[]): Segment[] =>
  options.map((option) => ({
    value: option.value ?? option.label,
    label: option.label,
    icon: option.icon ?? '',
    disabled: Boolean(option.disabled),
  }));

/**
 * The nearest enabled segment from `from`, moving by `step` and wrapping around the ends. Returns -1 if none.
 */
export const stepIndex = (segments: readonly Segment[], from: number, step: number): number => {
  for (let n = 1; n <= segments.length; n++) {
    const index = (((from + step * n) % segments.length) + segments.length) % segments.length;
    if (!segments[index]?.disabled) {
      return index;
    }
  }
  return -1;
};
