import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'From another person',
    tag: 'cf-chat-message',
    settings: { author: 'Mara Lind', time: '9:41 AM', datetime: '2026-10-30T09:41' },
    html: '<cf-avatar slot="avatar" name="Mara Lind" color="blue-20" size="sm" decorative></cf-avatar><p>Hello, my order came today, but one of the lamps is broken.</p>',
  },
  {
    name: 'From the user, and not sent',
    tag: 'cf-chat-message',
    settings: { own: true, time: '9:43 AM', datetime: '2026-10-30T09:43', state: 'failed' },
    html: "<p>I'm sorry about that. A new lamp goes out today.</p>",
  },
  {
    name: 'Still being written',
    tag: 'cf-chat-message',
    settings: { author: 'Assistant', state: 'writing' },
    html: '<cf-avatar slot="avatar" name="Assistant" neutral size="sm" decorative></cf-avatar>',
  },
];
