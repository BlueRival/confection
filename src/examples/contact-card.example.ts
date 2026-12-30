import type { Example } from '../../spec-support/sample.ts';

const row = (label: string, value: string): string => `
    <cf-key-value-list-row label="${label}">${value}</cf-key-value-list-row>`;

export const example: Example = {
  title: 'Contact card',
  group: 'Cards',
  description:
    'How to reach a team: its mailbox, its phone number and the hours when someone answers. It is a `card` with a `key-value-list`, and the address and the number are links, so a tap writes a message or calls.',
  samples: [
    {
      name: 'Every way to reach the team',
      html: `<cf-card eyebrow="Support" heading="Platform help desk">
  <cf-key-value-list>${row('Email', '<cf-link href="mailto:help-desk@example.test">help-desk@example.test</cf-link>')}${row('Phone', '<cf-link href="tel:+15550100">555-0100</cf-link>')}${row('Hours', 'Monday to Friday, 8:00 a.m. to 5:00 p.m. UTC')}
  </cf-key-value-list>
</cf-card>`,
    },
    {
      name: 'With the initials of the team',
      html: `<cf-card variant="accent">
  <div class="cf-stack">
    <div class="cf-cluster">
      <cf-avatar name="Security response"></cf-avatar>
      <h3 class="cf-subheading">Security response team</h3>
    </div>
    <cf-key-value-list>${row('Phone', '<cf-link href="tel:+15550142">555-0142</cf-link>')}${row('Hours', 'Every day, at any hour')}
    </cf-key-value-list>
  </div>
</cf-card>`,
    },
  ],
};
