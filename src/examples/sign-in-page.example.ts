import type { Example } from '../../spec-support/sample.ts';

const HELP = `<cf-link-list compact>
      <cf-link-list-item href="#help">Trouble signing in</cf-link-list-item>
      <cf-link-list-item href="#contact">Contact the support team</cf-link-list-item>
    </cf-link-list>`;
const signIn = (heading: string, text: string, button: string, notice = ''): string => `<div class="cf-container cf-container--narrow">
  <cf-card variant="elevated"><div class="cf-stack">
    ${notice}
    <h1 class="cf-heading cf-heading--title-lg">${heading}</h1>
    <p class="cf-body-text">${text}</p>
    ${button}
    <hr class="cf-divider">
    ${HELP}
  </div></cf-card>
</div>`;

export const example: Example = {
  title: 'Sign-in page',
  group: 'Pages',
  description:
    'The page that sends a person to the sign-in service of the organization. It is a narrow `container` with one elevated `card`: the heading, who can sign in, one `button` across the card, and a `link-list` of help under a `divider`. A `callout` above the heading says why the person is here, such as a session that ended. While the browser goes to the sign-in service the button is `loading`. A product with a password of its own puts a `form` with its fields in place of the button.',
  samples: [
    {
      name: 'Sign in with help links',
      html: signIn(
        'Sign in to the cloud platform',
        'Use your work email address to request and manage cloud projects for your team.',
        '<cf-button full-width icon-end="arrow-right">Sign in with your work account</cf-button>',
      ),
    },
    {
      name: 'After a session ended',
      html: signIn(
        'You are signed out',
        'Sign in again to continue where you stopped. On a shared computer, close the browser window to end your session.',
        '<cf-button full-width>Sign in again</cf-button>',
        '<cf-callout heading="Your session ended"><p>Your session ended because you were inactive for 20 minutes.</p></cf-callout>',
      ),
    },
    {
      name: 'On the way to the sign-in service',
      html: signIn(
        'Sign in to the cloud platform',
        'Use your work email address.',
        '<cf-button full-width loading>Taking you to the work sign-in service</cf-button>',
      ),
    },
  ],
};
