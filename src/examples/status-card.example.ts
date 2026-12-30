import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Status card',
  group: 'Cards',
  description:
    'The health of one service: its state in a word, what that means for the people who use it, and when it was checked. It is a `card` with a `status`, a sentence, and the time of the check as a line of text with a `time` element. A `status` beside the time warns when the check is old.',
  samples: [
    {
      name: 'Operational',
      html: `<cf-card eyebrow="Records team" heading="Online filing">
  <cf-status form="pill" state="operational" detail="All checks pass"></cf-status>
  <p>Filings and payments work as usual.</p>
  <p slot="footer" class="cf-caption-text">Checked <time datetime="2026-10-31T09:40:00Z">9:40 a.m. UTC, October 31, 2026</time></p>
</cf-card>`,
    },
    {
      name: 'Outage, with a check that is old',
      html: `<cf-card eyebrow="Contact center" heading="Appointment phone line">
  <cf-status form="pill" state="outage" detail="Service unavailable"></cf-status>
  <p>Callers cannot reach the booking line. The on-call team started a failover.</p>
  <p slot="footer" class="cf-caption-text cf-cluster cf-cluster--tight">
    <span>Checked <time datetime="2026-10-31T06:42:00Z">6:42 a.m. UTC, October 31, 2026</time></span>
    <cf-status tone="warning" label="Older than 3 hours"></cf-status>
  </p>
</cf-card>`,
    },
  ],
};
