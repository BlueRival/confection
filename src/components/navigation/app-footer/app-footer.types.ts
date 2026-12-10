/** One link of the footer. */
export interface FooterLink {
  label: string;
  href: string;
}

/** One column of links with its heading. */
export interface FooterSection {
  heading: string;
  links: FooterLink[];
}
