import type { Sample } from '../../../../spec-support/sample.ts';

const guide = (href: string, heading: string, text: string): string => `<cf-link-card heading="${heading}" href="#${href}">${text}</cf-link-card>`;

const scene = (label: string, sky: string, ground: string, art: string): string =>
  `<cf-image ratio="21x9" caption="${label}."><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}"><rect width="840" height="360" fill="${sky}"/>${art}<path d="M0 290 Q320 240 840 300 V360 H0Z" fill="${ground}"/></svg></cf-image>`;

const office = (city: string, hours: string): string =>
  `<article class="cf-card cf-card--subtle"><div class="cf-card__content"><h3 class="cf-card__title">${city}</h3><p>${hours}</p></div></article>`;

export const samples: readonly Sample[] = [
  {
    name: 'Guides',
    tag: 'cf-carousel',
    settings: { heading: 'Related guides' },
    html: [
      guide('request', 'Request a new project', 'What to prepare, who approves, and how long it takes.'),
      guide('access', 'Give a person access', 'Add a person to a project and choose what they can do.'),
      guide('costs', 'Read the cost report', 'What each line means, and when the figures are final.'),
      guide('backup', 'Restore a backup', 'Bring back a file, a folder, or a whole project.'),
      guide('alerts', 'Set up alerts', 'Get a message before a limit is reached.'),
      guide('close', 'Close a project', 'What is kept, what is deleted, and after how many days.'),
      guide('audit', 'Prepare for an audit', 'The records to have ready, and where each one is.'),
    ].join(''),
  },
  {
    name: 'One picture at a time, without a heading',
    tag: 'cf-carousel',
    settings: { itemWidth: 'full', label: 'Pictures of the trail' },
    html: [
      scene('The trail head below the ridge', '#dbe8f4', '#2f6b4f', '<path d="M0 300 L240 90 L400 230 L560 60 L840 290 V360 H0Z" fill="#4a82b8"/>'),
      scene(
        'Dunes at the halfway point',
        '#f8ead2',
        '#c08440',
        '<circle cx="620" cy="90" r="36" fill="#f2b84b"/><path d="M0 250 Q220 130 460 240 T840 210 V360 H0Z" fill="#dba860"/>',
      ),
      scene(
        'The lake at the end of the trail',
        '#f6dcc0',
        '#4f7fa8',
        '<path d="M0 250 L180 130 L380 240 L590 110 L840 250 V360 H0Z" fill="#7a5a86"/>',
      ),
    ].join(''),
  },
  {
    name: 'Narrow items that all fit',
    tag: 'cf-carousel',
    settings: { heading: 'Offices', headingLevel: 3, itemWidth: 'sm' },
    html: [office('Denver', 'Open from 8 to 5.'), office('Pueblo', 'Open from 9 to 4.'), office('Durango', 'Open on Tuesdays.')].join(''),
  },
];
