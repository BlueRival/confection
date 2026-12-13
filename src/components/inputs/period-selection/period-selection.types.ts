// The types of the period selection.

/** One choice of the period field. */
export interface PeriodPreset {
  value: string;
  label: string;
}

/** The first and last date of a preset, and the words that name it. */
export interface PeriodRange {
  start: string;
  end: string;
  note: string;
}

/** The period that is shown: its range and the preset it came from, or custom. */
export interface AppliedPeriod extends PeriodRange {
  preset: string;
}

/** One problem of a custom range, as the error summary lists it. */
export interface RangeError {
  id: 'from' | 'to';
  href: string;
  message: string;
}
