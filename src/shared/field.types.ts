/** The answer in a field, as its events carry it. */
export interface FieldAnswer {
  /** The value that the field sends with a form: a text, or a list of texts for a field with several. */
  readonly value: string | readonly string[];
  /** Whether a checkbox or a switch is on. Other fields leave it out. */
  readonly checked?: boolean;
}

/** What a check found wrong with the answer. */
export interface FieldProblem {
  readonly message: string;
}
