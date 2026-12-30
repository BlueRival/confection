/** One pair of a key-value list, as given in `rows`: a label with a plain text value, or a label with the rows of a list inside it. */
export interface KeyValueRow {
  readonly label: string;
  readonly value?: string;
  /** The rows of a list that is the value of this pair. It is drawn under the label, indented. */
  readonly rows?: readonly KeyValueRow[];
}
