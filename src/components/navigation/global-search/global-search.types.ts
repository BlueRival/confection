/** One suggestion of the search field. */
export interface SearchSuggestion {
  label: string;
  type?: string;
  href?: string;
  description?: string;
}

/** An entry of the listbox: a suggestion, or the "See all results" entry. */
export interface SearchOption extends SearchSuggestion {
  all?: boolean;
}
