// Two pickers that are one answer, in the row of a fieldset, for the examples of such pairs.
interface Pair {
  readonly name: string;
  readonly legend: string;
  /** The two pickers, each with `slot="row"`. */
  readonly html: string;
  readonly hint?: string;
  readonly error?: string;
}

/** A sample of an example, as the examples list them. */
interface PairSample {
  readonly name: string;
  readonly tag: string;
  readonly settings: Record<string, string>;
  readonly html: string;
}

const withText = ({ legend, hint, error }: Pair): Record<string, string> => ({
  legend,
  ...(hint ? { hint } : {}),
  ...(error ? { error } : {}),
});

/** The sample of one pair: a fieldset with its legend, its hint or its error, and the two pickers. */
export const pairSample = (pair: Pair): PairSample => ({ name: pair.name, tag: 'cf-fieldset', settings: withText(pair), html: pair.html });
