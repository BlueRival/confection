import type { Sample } from '../../../../spec-support/sample.ts';

// A small drawing as the address of a picture, so the samples need no files.
const drawing = (width: number, height: number, art: string): string =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid slice">${art}</svg>`)}`;

const sky = (color: string): string => `<rect width="900" height="900" fill="${color}"/>`;

const PEAKS = {
  src: drawing(
    900,
    600,
    `${sky('#dbe8f4')}<circle cx="700" cy="130" r="48" fill="#f2b84b"/><path d="M0 420 L220 180 L360 330 L520 120 L900 440 V600 H0Z" fill="#4a82b8"/><path d="M520 120 L468 190 L510 178 L532 204 L556 172 L590 182Z" fill="#fff"/><path d="M0 480 Q300 420 900 500 V600 H0Z" fill="#2f6b4f"/>`,
  ),
  alt: 'Snow-capped peaks above a forest',
  caption: 'The north ridge in early May.',
};
const LAKE = {
  src: drawing(
    900,
    600,
    `${sky('#f6dcc0')}<circle cx="260" cy="230" r="60" fill="#e8894a"/><path d="M0 320 L200 200 L420 310 L640 170 L900 320Z" fill="#7a5a86"/><rect y="320" width="900" height="280" fill="#4f7fa8"/><rect x="210" y="360" width="100" height="10" fill="#f2b84b"/><rect x="190" y="400" width="140" height="10" fill="#f2b84b"/>`,
  ),
  alt: 'A lake at sunset below a mountain ridge',
  caption: 'The lake, seen from the east shore.',
};
const TOWER = {
  src: drawing(
    600,
    900,
    `${sky('#cfe3ea')}<path d="M250 260 H350 L390 800 H210Z" fill="#f4f1ea"/><path d="M240 380 H360 L368 480 H232Z M228 580 H372 L380 680 H220Z" fill="#b8463c"/><rect x="255" y="190" width="90" height="70" fill="#f2b84b"/><path d="M245 190 L300 130 L355 190Z" fill="#1f4468"/><path d="M0 780 Q300 720 600 800 V900 H0Z" fill="#5f7f52"/>`,
  ),
  alt: 'A lighthouse with red bands on a low hill',
  caption: 'The lighthouse, built to be seen from 20 miles out.',
};
const FIELDS = {
  src: drawing(
    900,
    600,
    `${sky('#e4eef6')}<path d="M0 300 Q300 250 900 310 V600 H0Z" fill="#c9b458"/><path d="M0 380 Q450 320 900 400 V600 H0Z" fill="#8fb35a"/><path d="M380 350 H440 L620 600 H260Z" fill="#6f9a4a"/><rect x="650" y="250" width="90" height="70" fill="#b8463c"/><path d="M635 252 L695 205 L755 252Z" fill="#5a2f2a"/>`,
  ),
  alt: 'A red barn beside green and yellow fields',
  caption: 'Fields along the county road.',
};
const DUNES = {
  src: drawing(
    900,
    600,
    `${sky('#f8ead2')}<circle cx="640" cy="150" r="54" fill="#f2b84b"/><path d="M0 360 Q250 200 500 350 T900 330 V600 H0Z" fill="#dba860"/><path d="M0 450 Q350 320 620 460 T900 450 V600 H0Z" fill="#c08440"/>`,
  ),
  alt: 'Sand dunes under a pale sky',
  caption: 'Dunes in the late afternoon.',
};
const CITY = {
  src: drawing(
    900,
    600,
    `${sky('#26364f')}<circle cx="730" cy="120" r="40" fill="#f4f1ea"/><path d="M60 600 V300 H180 V600Z M210 600 V200 H320 V600Z M350 600 V340 H480 V600Z M510 600 V160 H610 V600Z M640 600 V280 H790 V600Z" fill="#4a6285"/><path d="M90 340h20v24h-20Z M130 400h20v24h-20Z M240 250h20v24h-20Z M270 330h20v24h-20Z M390 390h20v24h-20Z M540 210h20v24h-20Z M570 300h20v24h-20Z M680 330h20v24h-20Z M730 410h20v24h-20Z" fill="#f2b84b"/>`,
  ),
  alt: 'City buildings at night with lit windows',
  caption: 'Downtown after dark.',
};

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
