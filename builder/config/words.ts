// The config keys for the words and sample values that components show by default. Every key may be left out.
import { flag, pattern, siteName, text } from './kinds.ts';
import { section } from './structure.ts';

export const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] as const;

/** How the brand is named in running text. The brand name itself is the top key `name`. */
export const brand = section({
  // The full formal name, such as "Example Holdings Incorporated". Without it the name is used.
  formalName: text().optional(),
  // How the brand is referred to in a sentence. A reference that starts with "the" marks a name that takes an article.
  reference: text().optional(),
  // The name as an adjective, as in "the Example fiscal year". Without it the name is used.
  adjective: text().optional(),
  // The domain of the brand's sites, such as example.com.
  site: siteName().optional(),
  // True for a brand whose sites carry a banner that says the site is official.
  officialSite: flag().default(false),
  // The label of the legal link in a footer.
  footerLink: text().default('Terms'),
}).refine((value) => !value.officialSite || Boolean(value.site), { path: ['site'], message: 'a brand with officialSite needs the domain of its sites' });

const word = () => pattern(/^[a-z]+( [a-z]+)*$/, 'lower case words with one space between them, such as service account');

/**
 * The words of the brand's field. The first two are part of names: a config with `tenant: department` has the setting `department` where the default
 * has `account`, and one with `identifier: county` has the tag `<prefix>-county-identifier` where the default has `<prefix>-site-identifier`.
 */
export const terms = section({
  // Whom a service is run for: an account, a department, a customer.
  tenant: word().default('account'),
  // What the identifier at the end of a page names: a site, a county, a campus.
  identifier: word().default('site'),
  // What the brand calls its services, as in "Search Example Services".
  serviceName: text().default('Services'),
});

/** The place that address fields start with. */
export const place = section({
  region: pattern(/^[A-Z]{2}$/, '2 upper case letters, such as NY').default('NY'),
  postalCode: pattern(/^\d{5}$/, '5 digits, such as 10001').default('10001'),
});

/** The fiscal year: the month it starts in. */
export const fiscal = section({
  startMonth: pattern(new RegExp(`^(${MONTH_NAMES.join('|')})$`), 'a full English month name, such as July').default('January'),
});
