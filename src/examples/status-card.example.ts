import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Status card',
  group: 'Cards',
  description:
    'The health of one service: its state in a word, what that means for the people who use it, and when it was checked. It is a `card` with a `status`, a sentence and a `freshness-timestamp`, which warns when the check is old.',
  samples: [
    {
      name: 'Operational',
      html: `<cf-card eyebrow="Records team" heading="Online filing">
  <cf-status form="pill" state="operational" detail="All checks pass"></cf-status>
  <p>Filings and payments work as usual.</p>
  <cf-freshness-timestamp slot="footer" state="fresh" label="Checked" time="9:40 a.m. UTC, October 31, 2026" datetime="2026-10-31T09:40:00Z"></cf-freshness-timestamp>
</cf-card>`,
    },
    {
      name: 'Outage, with a check that is old',
      html: `<cf-card eyebrow="Contact center" heading="Appointment phone line">
  <cf-status form="pill" state="outage" detail="Service unavailable"></cf-status>
  <p>Callers cannot reach the booking line. The on-call team started a failover.</p>
  <cf-freshness-timestamp slot="footer" state="stale" label="Checked" time="6:42 a.m. UTC, October 31, 2026" datetime="2026-10-31T06:42:00Z" note="Older than 3 hours"></cf-freshness-timestamp>
</cf-card>`,
    },
  ],
};
