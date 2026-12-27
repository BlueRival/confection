// The standard links and the statement of the site identifier at the foot of a page, in the language of the page.
import { values } from '../generated/values';
import { textOf } from './language/language';

/** One link of the identifier row. */
export interface IdentifierLink {
  label: string;
  href: string;
}

/** The four standard links. Their addresses stay the same in every language. */
export const identifierLinks = (where: Element): IdentifierLink[] => [
  { label: textOf(where, 'accessibility'), href: '/accessibility' },
  { label: textOf(where, 'privacy'), href: '/privacy' },
  { label: textOf(where, 'terms'), href: '/terms' },
  { label: textOf(where, 'contact'), href: '/contact' },
];

/** "An official website", or nothing when the config says the site is not an official one. */
export const officialStatement = (where: Element): string | undefined =>
  values.brand.officialSite ? textOf(where, 'officialStatement', { site: values.brand.officialWebsite }) : undefined;
