// One step of a bx-onboarding-tour.
export interface TourStep {
  /** A CSS selector or an element the step points at. A step without a target is centered. */
  readonly target?: string | Element;
  readonly heading?: string;
  readonly body?: string;
  /** Where the panel sits against the target: bottom (default), top, start, or end. */
  readonly placement?: 'bottom' | 'top' | 'start' | 'end';
}
