import type { Example } from '../../spec-support/sample.ts';
import { slide } from './slide.ts';

const event = ([heading, time, datetime, status, text]: readonly string[]): string =>
  `<cf-timeline-event heading="${heading}" time="${time}" datetime="${datetime}" status="${status}">${text}</cf-timeline-event>`;
const MILESTONES = [
  ['Shared network and VPN live', 'May 2026', '2026-05', 'success', 'Complete'],
  ['Permits team in production', 'July 2026', '2026-07', 'success', 'Complete'],
  ['Records team storefront cutover', 'October 2026', '2026-10', 'info', 'In progress'],
  ['Analytics team in production', 'February 2027', '2027-02', 'upcoming', 'Planned'],
  ['Finance team in production', 'June 2027', '2027-06', 'warning', 'At risk'],
] as const;
const PHASES = [
  ['Foundation: network and VPN', 'March 2027', '2027-03', 'upcoming', 'Phase 1'],
  ['Data: replication', 'June 2027', '2027-06', 'upcoming', 'Phase 2'],
  ['Cutover: container service live', 'September 2027', '2027-09', 'upcoming', 'Phase 3'],
] as const;

export const example: Example = {
  title: 'Timeline slide',
  group: 'Slides',
  description:
    'The milestones of a plan in order, with the date and the state of each. It is a `slide-frame` with a horizontal `timeline`: each event has its date, its name, and its state in words. Keep to five milestones. For a plan in phases, show the timeline of the phases first, then one slide for each phase with the number of the phase in its eyebrow.',
  samples: [
    {
      name: 'Five milestones with their states',
      html: slide({
        id: 'timeline-five',
        title: 'The first 3 business units reach production by February 2027',
        page: 5,
        body: `<cf-timeline orientation="horizontal">${MILESTONES.map(event).join('')}</cf-timeline>`,
        source: 'Report date October 31, 2026.',
      }),
    },
    {
      name: 'A plan in phases',
      html: slide({
        id: 'timeline-phases',
        title: 'The cutover takes 3 phases in 2027',
        page: 14,
        body: `<cf-timeline orientation="horizontal">${PHASES.map(event).join('')}</cf-timeline>`,
      }),
    },
    {
      name: 'The slide of one phase',
      html: slide({
        id: 'timeline-phase-1',
        eyebrow: 'Phase 1 of 3, March 2027',
        title: 'The foundation connects the data center to the landing zone',
        page: 15,
        body: `<cf-unordered-list>
  <li>Two VPN tunnels from the data center to the shared network hub</li>
  <li>Folders, projects and service accounts for the storefront</li>
  <li>Done when a test request reaches the new project from the data center</li>
</cf-unordered-list>`,
      }),
    },
  ],
};
