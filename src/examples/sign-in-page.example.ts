import type { Example } from '../../spec-support/sample.ts';
import { picture } from './page-parts.ts';
import { accounts } from './sign-in-marks.ts';
import { FIELDS } from '../shared/sample-pictures.ts';

const frame = (content: string): string =>
  `<div class="cf-band cf-band--subtle cf-band--loose"><div class="cf-container cf-container--narrow"><cf-card variant="elevated"><div class="cf-stack cf-stack--loose">${content}</div></cf-card></div></div>`;
const top = (heading: string, text: string): string =>
  `<div class="cf-stack cf-stack--tight"><p class="cf-eyebrow-label">Parcel desk</p><h1 class="cf-heading cf-heading--headline-md">${heading}</h1><p class="cf-body-text">${text}</p></div>`;
const button = (label: string, more = ''): string => `<cf-button full-width ${more}>${label}</cf-button>`;
const EMAIL = '<cf-text-input name="email" type="email" label="Email address" autocomplete="username"></cf-text-input>';
const PASSWORD = '<cf-password-input name="password" label="Password"></cf-password-input>';
const form = (content: string): string => `<cf-form><form class="cf-stack">${content}</form></cf-form>`;
const OR = '<hr class="cf-divider">';
const HELP =
  '<cf-link-list compact><cf-link-list-item href="#help">Trouble signing in</cf-link-list-item><cf-link-list-item href="#contact">Contact the support team</cf-link-list-item></cf-link-list>';
const foot = (text: string, label: string): string => `<p class="cf-caption-text">${text} <a class="cf-link" href="#other">${label}</a></p>`;
const options = `<div class="cf-cluster cf-cluster--between"><cf-checkbox name="remember" label="Remember me"></cf-checkbox><a class="cf-link" href="#reset">Forgot your password?</a></div>`;

export const example: Example = {
  title: 'Sign-in page',
  group: 'Pages',
  description:
    'The page where a person gets into their account, in ten versions: a password, the account of a company, a code by email, an account that the person has elsewhere, and a passkey. Each is a narrow `container` with one elevated `card`, a heading that says what to do, and one main `button`. "Remember me" fills in the address next time; "Stay signed in" keeps the person signed in, so it says for how long and on which computer. A `callout` says why the person is here, such as a session that ended.',
  samples: [
    {
      name: 'A password, with Remember me',
      html: frame(
        top('Sign in', 'Use the account of your team.') +
          form(EMAIL + PASSWORD + options + button('Sign in', 'type="submit"')) +
          OR +
          accounts('Google') +
          foot('New here?', 'Create an account'),
      ),
    },
    {
      name: 'Single sign-on: the work address finds the company',
      html: frame(
        top('Sign in with your company', 'Enter your work address. We take you to the sign-in page of your company.') +
          form(
            '<cf-text-input name="email" type="email" label="Work email address" autocomplete="username"></cf-text-input>' +
              button('Continue', 'type="submit" icon-end="arrow-right"'),
          ) +
          OR +
          accounts('Microsoft', 'Google') +
          foot('No company account?', 'Sign in with a password'),
      ),
    },
    {
      name: 'A code by email, first step',
      html: frame(
        top('Sign in without a password', 'We send a code to your email address. It works for 10 minutes.') +
          form(EMAIL + button('Send me a code', 'type="submit" icon-start="mail"')) +
          OR +
          accounts('Outlook', 'iCloud'),
      ),
    },
    {
      name: 'A code by email, second step, with Stay signed in',
      html: frame(
        top('Enter your code', 'We sent it to dana@example.test.') +
          form(
            '<cf-one-time-code-input name="code" label="Code of 6 digits"></cf-one-time-code-input><cf-checkbox name="stay" label="Stay signed in for 30 days" hint="Only on a computer that is yours alone."></cf-checkbox>' +
              button('Sign in', 'type="submit"'),
          ) +
          foot('Nothing there?', 'Send a new code'),
      ),
    },
    {
      name: 'An account from elsewhere, or email',
      html: frame(
        top('Welcome back', 'Choose the account you signed up with.') +
          accounts('Google', 'Microsoft', 'iCloud', 'LinkedIn') +
          OR +
          form(EMAIL + button('Continue with email', 'type="submit"')) +
          foot('New here?', 'Create an account'),
      ),
    },
    {
      name: 'A passkey, with a picture beside it',
      html: `<div class="cf-band cf-band--loose"><div class="cf-container"><div class="cf-grid cf-grid--cols-2 cf-grid--loose">${picture(FIELDS, 'A red barn beside green and yellow fields', 'ratio="4x3"')}<div class="cf-container cf-container--narrow cf-stack cf-stack--loose">${top('Good to see you again', 'Sign in with your fingerprint, your face or the PIN of this device.')}${button('Sign in with a passkey', 'icon-start="fingerprint" size="lg"')}${button('Use your password', 'variant="secondary"')}${OR}${accounts('LinkedIn')}${foot('Lost your device?', 'Get back into your account')}</div></div></div></div>`,
    },
    {
      name: 'The question after signing in',
      html: frame(
        top('Stay signed in?', 'You will not have to sign in again on this computer for 30 days. Say no on a computer that others use.') +
          `<div class="cf-stack cf-stack--tight">${button('Yes, stay signed in')}${button('No', 'variant="secondary"')}</div><cf-checkbox name="again" label="Do not ask me again"></cf-checkbox>`,
      ),
    },
    {
      name: 'After a session ended',
      html: frame(
        '<cf-callout heading="Your session ended"><p>You were inactive for 20 minutes.</p></cf-callout>' +
          top('Sign in again', 'You continue where you stopped. On a shared computer, close the browser window instead.') +
          button('Sign in with your work account') +
          HELP,
      ),
    },
    {
      name: 'On the way to the sign-in service',
      html: frame(
        top('Sign in to Parcel desk', 'Use your work email address.') + button('Taking you to the sign-in page of your company', 'loading') + HELP,
      ),
    },
    {
      name: 'One account for everyone, with help',
      html: frame(top('Sign in with your work account', 'Every member of the team has one.') + accounts('Outlook') + OR + HELP),
    },
  ],
};
