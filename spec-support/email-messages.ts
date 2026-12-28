// The messages of the example "Emails", one for each email layout: what an application gives to `renderEmail`.
import type { EmailLayout } from '../src/generated/email-templates.ts';
import type { EmailValue } from '../src/email/template.ts';

interface ExampleEmail {
  readonly name: string;
  readonly layout: EmailLayout;
  readonly message: Readonly<Record<string, EmailValue>>;
}

const contact = { text: 'Questions: write to', mailbox: 'platform@example.com', phone: '303-555-0142', hours: 'weekdays from 8:00 to 17:00' };
const signoff = { team: 'The platform team', contact: 'Questions: write to', mailbox: 'platform@example.com' };
const unsubscribe = {
  text: 'You are on the list for platform updates.',
  url: 'https://example.com/unsubscribe',
  label: 'Unsubscribe',
  preferencesUrl: 'https://example.com/preferences',
  preferencesLabel: 'Manage preferences',
};
const footerFor = (reason: string) => ({
  reason,
  account: 'Example service',
  address: '100 Example Street, Exampleville, EX 00000',
  links: [
    { label: 'View in browser', url: 'https://example.com/message' },
    { label: 'Privacy policy', url: 'https://example.com/privacy' },
  ],
  legal: 'This message is for the person it is addressed to. If you received it by mistake, tell the sender and delete it.',
});

export const EXAMPLE_EMAILS: readonly ExampleEmail[] = [
  {
    name: 'Alert, with what happened and what to do',
    layout: 'alert-email',
    message: {
      subject: 'Records search was unavailable from 14:05 to 14:40 UTC',
      preheader: 'The service works again, and no data was lost.',
      account: 'Example service',
      tone: 'success',
      status: 'Resolved',
      timestamp: 'November 9, 2026, 14:40 UTC',
      title: 'Records search was unavailable for 35 minutes',
      impact: 'Between 14:05 and 14:40 UTC nobody could sign in to the search. No data was lost.',
      facts: [
        { label: 'Start', value: '14:05 UTC' },
        { label: 'End', value: '14:40 UTC' },
      ],
      response: 'We took back the change that blocked the sign-in. A test now covers it.',
      steps: ['Sign in again.', 'Repeat a search that failed.'],
      contact,
      footer: footerFor('You received this alert because you are a contact of the search service.'),
    },
  },
  {
    name: 'Announcement, with a button and a way to unsubscribe',
    layout: 'announcement-email',
    message: {
      subject: 'The project portal opens on November 16',
      preheader: 'Name 2 administrators for your department by November 13.',
      account: 'Example service',
      eyebrow: 'New service',
      title: 'The project portal opens on November 16',
      lead: 'Request projects, follow approvals and see the cost of each month in one place.',
      detail: ['The portal takes the place of requests by email.', 'Each department names 2 administrators, who add the owners of its projects.'],
      facts: [
        { label: 'Opens', value: 'November 16, 2026' },
        { label: 'For', value: 'All departments' },
      ],
      button: { url: 'https://example.com/portal', label: 'Name your administrators' },
      contact,
      signoff,
      footer: footerFor('You received this email because you own a project.'),
      unsubscribe,
    },
  },
  {
    name: 'Digest of a week',
    layout: 'digest-email',
    message: {
      subject: 'Platform weekly, November 9, 2026',
      preheader: 'Critical findings fell to 3, and one answer is needed.',
      account: 'Example service',
      masthead: 'Platform weekly',
      issue: 'November 9, 2026',
      summary: 'Two changes this week, and one decision.',
      figures: [
        { label: 'Projects', value: '212' },
        { label: 'Critical findings', value: '3' },
      ],
      needsAction: { tone: 'warning', title: 'Decision by November 20', text: 'Approve or decline the discount for virtual machines.' },
      items: [
        {
          category: 'Security',
          url: 'https://example.com/findings',
          title: 'Critical findings fell from 5 to 3',
          summary: 'One of them is past its target of 7 days.',
          date: 'November 6',
        },
        {
          category: 'Cost',
          url: 'https://example.com/cost',
          title: 'Spend rose 8.0 percent in the third quarter',
          summary: 'It is $34,600 under the approved budget.',
          date: 'November 4',
        },
      ],
      contact,
      signoff,
      footer: footerFor('You received this email because you subscribed to the weekly digest.'),
      unsubscribe,
    },
  },
  {
    name: 'Message in one column',
    layout: 'single-column-email',
    message: {
      subject: 'Your project parks-portal-prod is ready',
      preheader: 'Sign in with your office account.',
      account: 'Example service',
      title: 'Your project is ready',
      lead: 'The project parks-portal-prod was made on November 2, 2026.',
      paragraphs: ['Sign in with your office account to add the people who work on it.'],
      list: ['The budget is $4,000 a month.', 'The first cost report comes on December 1.'],
      callout: { tone: 'info', title: 'Backups', text: 'A backup is made each night and kept for 30 days.' },
      button: { url: 'https://example.com/projects/parks-portal-prod', label: 'Open the project' },
      contact,
      signoff,
      footer: footerFor('You received this email because you asked for the project.'),
    },
  },
];
