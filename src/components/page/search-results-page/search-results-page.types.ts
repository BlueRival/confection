// One choice of the type filter.
export interface SearchType {
  value: string;
  label: string;
}

// One piece of a text that is split at the words of a query: the text, and whether it is a match.
export interface QueryPart {
  readonly text: string;
  readonly match: boolean;
}
