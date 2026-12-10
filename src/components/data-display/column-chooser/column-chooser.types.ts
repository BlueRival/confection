/** One column of a data table that the chooser can show or hide. */
export interface ChooserColumn {
  readonly key: string;
  readonly label: string;
  /** A locked column is always shown. */
  readonly locked?: boolean;
}
