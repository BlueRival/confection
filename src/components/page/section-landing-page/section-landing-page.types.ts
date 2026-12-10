// One card of the page: the title and the address of the linked page, a sentence about it, and the line at the end.
export interface LandingCard {
  heading: string;
  href: string;
  meta: string;
  description: string;
}

// One set of cards under a heading.
export interface LandingGroup {
  heading: string;
  cards: LandingCard[];
}
