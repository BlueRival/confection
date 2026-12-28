import type { Sample } from '../../../../spec-support/sample.ts';

const picture = (name: string, color: string): string => `<cf-avatar slot="avatar" name="${name}" color="${color}" size="sm" decorative></cf-avatar>`;
const MARA = picture('Mara Lind', 'blue-20');
const ASSISTANT = '<cf-avatar slot="avatar" name="Assistant" neutral size="sm" decorative></cf-avatar>';

export const samples: readonly Sample[] = [
  {
    name: 'Two people',
    tag: 'cf-chat',
    settings: { label: 'Conversation with Mara Lind' },
    html: `<cf-chat-message author="Mara Lind" time="9:41 AM" datetime="2026-10-30T09:41">${MARA}<p>Hello, my order came today, but one of the lamps is broken.</p></cf-chat-message><cf-chat-message author="Mara Lind" time="9:41 AM" datetime="2026-10-30T09:41">${MARA}<p>Can you send a new one?</p></cf-chat-message><cf-chat-message own time="9:43 AM" datetime="2026-10-30T09:43"><p>I'm sorry about that. A new lamp goes out today, and you can keep the broken one.</p></cf-chat-message><cf-chat-message author="Mara Lind" state="writing">${MARA}</cf-chat-message>`,
  },
  {
    name: 'A message that was not sent',
    tag: 'cf-chat',
    settings: { label: 'Conversation with the warehouse' },
    html: `<cf-chat-message author="Tomas Berg" time="2:10 PM" datetime="2026-10-30T14:10">${picture('Tomas Berg', 'green-20')}<p>Which parcels are still open?</p></cf-chat-message><cf-chat-message own time="2:12 PM" datetime="2026-10-30T14:12" state="failed"><p>These two:</p><ul><li>4821, two lamps</li><li>4830, one chair</li></ul></cf-chat-message><cf-chat-message own time="2:13 PM" datetime="2026-10-30T14:13" state="sending"><p>I'll bring them down at three.</p></cf-chat-message>`,
  },
  {
    name: 'With an assistant',
    tag: 'cf-chat',
    settings: { label: 'Conversation with the assistant' },
    html: `<cf-chat-message own time="11:20 AM" datetime="2026-10-30T11:20"><p>How do I count the open orders?</p></cf-chat-message><cf-chat-message author="Assistant" time="11:20 AM" datetime="2026-10-30T11:20">${ASSISTANT}<p>Ask for the orders whose state is open, and count them:</p><cf-code-block language="sql">select count(*) from orders where state = 'open' and warehouse = 'north' and created &gt;= '2026-01-01';</cf-code-block><p>Leave out the last two conditions to count all of them.</p></cf-chat-message>`,
  },
];
