import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

type State = 'live' | 'building' | 'planned';
const STATES = {
  live: ['success', 'In production'],
  building: ['info', 'Building'],
  planned: ['neutral', 'Planned'],
} as const;

const capability = ([name, state]: readonly [string, State]): string =>
  `<li><div class="cf-cluster cf-cluster--between"><span>${name}</span><cf-status form="pill" tone="${STATES[state][0]}" label="${STATES[state][1]}"></cf-status></div></li>`;
const domain = (heading: string, items: readonly (readonly [string, State])[]): string => `<cf-card heading="${heading}">
    <cf-unordered-list variant="plain">${items.map(capability).join('')}</cf-unordered-list>
  </cf-card>`;

export const example: Example = {
  title: 'Capability map slide',
  group: 'Slides',
  description:
    'What a platform or a team can do, in groups, with the state of each thing. It is a `slide-frame` with a `grid` of `card`s, one for each group. A card holds a plain `unordered-list`, and each row is a `cluster` of the name and a `status` pill, so the state is in words. The title gives the count that the map proves.',
  samples: [
    {
      name: 'Four groups',
      html: slide({
        id: 'capability-four',
        title: '7 of 12 platform capabilities are in production',
        page: 7,
        body: `<div class="cf-grid cf-grid--cols-2">
  ${domain('Identity and access', [
    ['Workforce sign-on', 'live'],
    ['Group-based access', 'live'],
    ['Just-in-time access', 'planned'],
  ])}
  ${domain('Network', [
    ['Shared network', 'live'],
    ['VPN to on-premises', 'live'],
    ['Private service links', 'building'],
  ])}
  ${domain('Security and compliance', [
    ['Organization policy', 'live'],
    ['Threat detection', 'live'],
    ['Image signing', 'planned'],
  ])}
  ${domain('Cost and operations', [
    ['Budget enforcement', 'live'],
    ['Cost anomaly alerts', 'building'],
    ['Chargeback reports', 'planned'],
  ])}
</div>`,
      }),
    },
    {
      name: 'Two groups',
      html: slide({
        id: 'capability-two',
        title: 'The network is ready; access reviews are not',
        page: 8,
        body: `<div class="cf-grid cf-grid--cols-2">
  ${domain('Identity and access', [
    ['Workforce sign-on', 'live'],
    ['Access reviews', 'building'],
  ])}
  ${domain('Network', [
    ['Shared network', 'live'],
    ['VPN to on-premises', 'live'],
  ])}
</div>`,
      }),
    },
  ],
};
