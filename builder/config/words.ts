// The config keys for the words and sample values that components show by default. Every key may be left out.
import { flag, pattern, text } from './kinds.ts';
import { section } from './structure.ts';

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/** How the brand is named in running text. The brand name itself is the top key `name`. */
export const brand = section(
  {
    // The full formal name, such as "Example Holdings Incorporated". Without it the name is used.
    formalName: text().optional(),
    // How the brand is referred to in a sentence. A reference that starts with "the" marks a name that takes an article.
    reference: text().optional(),
    // The name as an adjective, as in "the Example fiscal year". Without it the name is used.
    adjective: text().optional(),
    // True for a brand whose footers say that the site is official.
    officialSite: flag().default(false),
  },
  {
    removed: {
      site: 'it had no effect, so remove it',
      footerLink: 'set metaLinks on the page footer block',
    },
  },
);

const word = () => pattern(/^[a-z]+( [a-z]+)*$/, 'lower case words with one space between them, such as service account');

/**
 * The words of the brand's field. The first is part of names: a config with `tenant: department` has the setting `department` where the default has
 * `account`.
 */
export const terms = section(
  {
    // Whom a service is run for: an account, a department, a customer.
    tenant: word().default('account'),
    // What the brand calls its services, as in "Search Example Services".
    serviceName: text().default('Services'),
  },
  { removed: { identifier: 'set label on the site identifier' } },
);

/** The fiscal year: the month it starts in. */
export const fiscal = section({
  startMonth: pattern(new RegExp(`^(${MONTH_NAMES.join('|')})$`), 'a full English month name, such as July').default('January'),
});
