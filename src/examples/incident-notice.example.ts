import type { Example } from '../../spec-support/sample.ts';

const update = (stage: string, status: string, time: string, datetime: string, text: string): string =>
  `<cf-timeline-event heading="${stage}" status="${status}" time="${time}" datetime="${datetime}">${text}</cf-timeline-event>`;
const affected = (name: string, state: string): string =>
  `<cf-key-value-list-row label="${name}"><cf-status form="pill" state="${state}"></cf-status></cf-key-value-list-row>`;

export const example: Example = {
  title: 'Incident notice',
  group: 'Cards',
  description:
    'A notice of one incident for the people it affects: what is wrong, what to do now, which services it touches, and when the next update comes. It is a `card` whose heading is the incident, with a `status` pill for the stage. A `grid` with a side column holds a `callout` with what to do and a `timeline` of the updates, newest first, beside a `key-value-list` of the services with a `status` pill each. Give every update its time, and say when the next one comes.',
  samples: [
    {
      name: 'The cause is found',
      html: `<cf-card eyebrow="Incident on October 30, 2026" heading="Payment confirmations are slow" heading-level="2">
  <div class="cf-stack">
    <div class="cf-cluster"><cf-status form="pill" tone="warning" label="Identified"></cf-status><span class="cf-body-text">Payment confirmations take up to 90 seconds. Filings are not affected.</span></div>
    <div class="cf-grid cf-grid--side-end cf-grid--loose">
      <div class="cf-stack">
        <cf-callout variant="neutral" heading="What to do now"><p>You can still file. Wait for the confirmation before you pay again.</p></cf-callout>
        <h3 class="cf-heading cf-heading--title-sm">Updates, newest first</h3>
        <cf-timeline heading-level="4" label="Updates, newest first">
          ${update('Identified', 'warning', '10:20 a.m. UTC', '2026-10-30T10:20:00Z', 'A full disk on the payment queue is the cause. Engineers are adding capacity.')}
          ${update('Investigating', 'error', '9:45 a.m. UTC', '2026-10-30T09:45:00Z', 'Payment confirmations are slow. Engineers are looking for the cause.')}
        </cf-timeline>
      </div>
      <div class="cf-stack">
        <h3 class="cf-heading cf-heading--title-sm">Affected services</h3>
        <cf-key-value-list>
          ${affected('Payment confirmations', 'degraded')}
          ${affected('Online filing', 'operational')}
        </cf-key-value-list>
        <p class="cf-body-text"><strong>Next update by <time datetime="2026-10-30T11:00:00Z">11:00 a.m. UTC</time></strong></p>
      </div>
    </div>
  </div>
</cf-card>`,
    },
    {
      name: 'The first notice',
      html: `<cf-card heading="The booking phone line is down" heading-level="2">
  <div class="cf-stack">
    <div class="cf-cluster"><cf-status form="pill" tone="error" label="Investigating"></cf-status><span class="cf-body-text">Callers cannot reach the booking line. The on-call team is looking for the cause.</span></div>
    <cf-key-value-list>
      ${affected('Booking phone line', 'outage')}
    </cf-key-value-list>
  </div>
</cf-card>`,
    },
    {
      name: 'Resolved',
      html: `<cf-card eyebrow="Incident on October 30, 2026" heading="Payment confirmations are back to normal" heading-level="2">
  <div class="cf-stack">
    <div class="cf-cluster"><cf-status form="pill" tone="success" label="Resolved"></cf-status><span class="cf-body-text">The incident lasted 1 hour and 55 minutes.</span></div>
    <cf-timeline heading-level="4" label="Updates, newest first">
      ${update('Resolved', 'success', '11:40 a.m. UTC', '2026-10-30T11:40:00Z', 'Capacity was added and confirmations take under 2 seconds again.')}
    </cf-timeline>
  </div>
</cf-card>`,
    },
  ],
};
