// The config keys for the words and sample values that components show by default. Every key may be left out.
import { pattern } from './kinds.ts';
import { section } from './structure.ts';

const word = () => pattern(/^[a-z]+( [a-z]+)*$/, 'lower case words with one space between them, such as service account');

/**
 * The words of the brand's field. The first is part of names: a config with `tenant: department` has the value `{{department}}` in the email templates where the
 * default has `{{account}}`.
 */
export const terms = section(
  {
    // Whom a service is run for: an account, a department, a customer.
    tenant: word().default('account'),
  },
  {
    removed: {
      identifier: 'it named the site in a footer, which is the example "Footer" now, so remove it',
      serviceName: 'it stood in the field of the global search, which is the example "Site search" now, so remove it',
    },
  },
);
