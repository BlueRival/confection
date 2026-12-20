import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Announcer on the page',
    html: '<p>An announcer is on this page. It draws nothing: it reads messages to people who use a screen reader.</p><cf-live-region-announcer></cf-live-region-announcer>',
  },
  {
    name: 'Announcer beside content',
    html: '<p>12 results for "firewall". The announcer below this line reads the count aloud and draws nothing.</p><cf-live-region-announcer></cf-live-region-announcer>',
  },
  {
    name: 'Announcer with a status line',
    html: '<p role="status">Saved 3 changes.</p><p>The announcer below this line reads the same words aloud and draws nothing.</p><cf-live-region-announcer></cf-live-region-announcer>',
  },
];
