import { itemText } from '../../../shared/slots';
import type { LandingCard, LandingGroup } from './section-landing-page.types';

const CARD = 'cf-section-landing-card';
const GROUP = 'cf-section-landing-group';

export interface LandingSets {
  readonly grouped: boolean;
  readonly list: readonly LandingGroup[];
}

// The card a child tag describes, as a plain object.
const readCard = (element: Element): LandingCard => ({
  heading: itemText(element, 'heading'),
  href: itemText(element, 'href'),
  meta: itemText(element, 'meta'),
  description: itemText(element, 'description'),
});

const cardsOf = (parent: Element): LandingCard[] => [...parent.children].filter((child) => child.localName === CARD).map(readCard);

// The sets of cards: the `groups` setting, the `cards` setting, or the child tags, in that order.
export function setsOf(host: Element, groups: readonly LandingGroup[], cards: readonly LandingCard[]): LandingSets {
  if (groups.length) {
    return { grouped: true, list: groups };
  }
  if (cards.length) {
    return { grouped: false, list: [{ heading: '', cards: [...cards] }] };
  }
  const tags = [...host.children].filter((child) => child.localName === GROUP);
  if (tags.length) {
    return { grouped: true, list: tags.map((group) => ({ heading: itemText(group, 'heading'), cards: cardsOf(group) })) };
  }
  return { grouped: false, list: [{ heading: '', cards: cardsOf(host) }] };
}
