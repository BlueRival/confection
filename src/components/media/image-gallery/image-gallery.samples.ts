import type { Sample } from '../../../../spec-support/sample.ts';
import * as drawings from '../../../shared/sample-pictures.ts';

const PEAKS = { src: drawings.PEAKS, alt: 'Snow-capped peaks above a forest', caption: 'The north ridge in early May.' };
const LAKE = { src: drawings.LAKE, alt: 'A lake at sunset below a mountain ridge', caption: 'The lake, seen from the east shore.' };
const TOWER = {
  src: drawings.TOWER,
  alt: 'A lighthouse with red bands on a low hill',
  caption: 'The lighthouse, built to be seen from 20 miles out.',
};
const FIELDS = { src: drawings.FIELDS, alt: 'A red barn beside green and yellow fields', caption: 'Fields along the county road.' };
const DUNES = { src: drawings.DUNES, alt: 'Sand dunes under a pale sky', caption: 'Dunes in the late afternoon.' };
const CITY = { src: drawings.CITY, alt: 'City buildings at night with lit windows', caption: 'Downtown after dark.' };

export const samples: readonly Sample[] = [
  {
    name: 'Pictures of one place',
    tag: 'cf-image-gallery',
    settings: { label: 'Pictures of the region', pictures: [PEAKS, LAKE, TOWER, FIELDS, DUNES, CITY] },
    html: '',
  },
  {
    name: 'Large, with captions',
    tag: 'cf-image-gallery',
    settings: { label: 'Pictures of the route', size: 'lg', captions: true, pictures: [LAKE, FIELDS, DUNES] },
    html: '',
  },
  {
    name: 'One picture open',
    tag: 'cf-image-gallery',
    settings: { label: 'Pictures of the coast', size: 'sm', current: 2, pictures: [DUNES, TOWER, LAKE, CITY] },
    html: '',
  },
];
