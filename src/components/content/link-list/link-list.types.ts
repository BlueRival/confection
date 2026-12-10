/** One link of a link list, as given in `links`. */
export interface LinkListLink {
  readonly text: string;
  readonly href: string;
  readonly description?: string;
  readonly external?: boolean;
}
