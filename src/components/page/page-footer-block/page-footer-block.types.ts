/** One link of a footer group. */
export interface FooterGroupLink {
  label: string;
  href: string;
}

/** One column of the page footer block: a heading and its links. */
export interface FooterGroup {
  heading: string;
  links?: FooterGroupLink[];
}

/** One link of the site identifier. */
export interface FooterMetaLink {
  label: string;
  href: string;
}
