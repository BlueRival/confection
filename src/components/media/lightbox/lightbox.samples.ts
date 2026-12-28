import type { Sample } from '../../../../spec-support/sample.ts';
import * as drawings from '../../../shared/sample-pictures.ts';

const PEAKS = { src: drawings.PEAKS, alt: 'Snow-capped peaks above a forest', caption: 'The north ridge in early May.' };
const LAKE = { src: drawings.LAKE, alt: 'A lake at sunset below a mountain ridge', caption: 'The lake, seen from the east shore.' };
const FIELDS = { src: drawings.FIELDS, alt: 'A red barn beside green and yellow fields', caption: 'Fields along the county road.' };
const DUNES = { src: drawings.DUNES, alt: 'Sand dunes under a pale sky', caption: 'Dunes in the late afternoon.' };

const picture = ({ src, alt, caption }: typeof PEAKS): string => `<img src="${src}" alt="${alt}" data-caption="${caption}">`;

export const samples: readonly Sample[] = [
  {
    name: 'A set of pictures, open at the second',
    tag: 'cf-lightbox',
    settings: { label: 'The region', current: 2 },
    html: [PEAKS, LAKE, FIELDS, DUNES].map(picture).join(''),
  },
  {
    name: 'One chart, open',
    tag: 'cf-lightbox',
    settings: { label: 'Requests by month', current: 1 },
    html: '<cf-column-chart label="Requests by month, January to June 2026" size="lg" data-inner="requests" data-caption="Requests rose by a third from January to June."></cf-column-chart>',
    inner: {
      requests: {
        data: [
          { label: 'Jan', value: 420 },
          { label: 'Feb', value: 455 },
          { label: 'Mar', value: 470 },
          { label: 'Apr', value: 510 },
          { label: 'May', value: 530 },
          { label: 'Jun', value: 560 },
        ],
      },
    },
  },
  {
    name: 'Opened from the page: a picture and a frame of another page',
    html: `<div class="cf-cluster"><cf-button variant="secondary" class="look">See the lake</cf-button><cf-button variant="secondary" class="look">See the opening hours</cf-button></div><cf-lightbox trigger=".look">${picture(LAKE)}<iframe title="Opening hours" data-caption="The hours of the main office." srcdoc="<body style='margin:0;display:grid;place-items:center;height:100vh;font:20px sans-serif;background:#eef1f6;color:#1a1d21'>Open Monday to Friday, 8 to 5</body>"></iframe></cf-lightbox>`,
  },
];
