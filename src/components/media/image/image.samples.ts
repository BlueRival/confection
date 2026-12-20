import type { Sample } from '../../../../spec-support/sample.ts';

const SKY = '#dbe8f4';
const SUN = '#f2b84b';
const SNOW = '#ffffff';
const FOREST = '#2f6b4f';
const FIELD = '#8fb35a';
const BLUE_LIGHT = '#8fb8dc';
const BLUE_MID = '#4a82b8';
const BLUE_DEEP = '#1f4468';

const svg = (label: string, art: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${art}</svg>`;

const PEAKS = svg(
  'Illustration of snow-capped peaks above a pine forest under a clear sky',
  `<rect width="640" height="360" fill="${SKY}"/><circle cx="500" cy="82" r="30" fill="${SUN}"/><path d="M0 250 L90 150 L150 200 L240 110 L340 220 L420 160 L520 240 L640 170 V360 H0Z" fill="${BLUE_LIGHT}"/><path d="M-20 280 L120 120 L200 200 L290 70 L420 250 L520 150 L660 280 V360 H-20Z" fill="${BLUE_MID}"/><path d="M290 70 L248 132 L276 122 L290 140 L306 118 L336 134Z" fill="${SNOW}"/><path d="M0 320 Q160 270 320 310 T640 290 V360 H0Z" fill="${BLUE_DEEP}"/><path d="M40 300 l-18 52 h36z M92 314 l-18 52 h36z M470 300 l-18 52 h36z M540 314 l-18 52 h36z" fill="${FOREST}"/>`,
);
const PLAINS = svg(
  'Illustration of plains with crop fields running to a low horizon under a clear sky',
  `<rect width="640" height="360" fill="${SKY}"/><circle cx="470" cy="150" r="34" fill="${SUN}"/><path d="M0 200 Q120 170 240 192 T480 188 T640 196 V220 H0Z" fill="${BLUE_LIGHT}"/><rect y="204" width="640" height="156" fill="${FIELD}"/><path d="M300 204 H340 L520 360 H200Z" fill="#6f9a4a"/><rect y="200" width="640" height="6" fill="${BLUE_MID}"/>`,
);
const LAKE = svg(
  'Illustration of an alpine lake reflecting a mountain ridge',
  `<rect width="640" height="360" fill="${SKY}"/><circle cx="140" cy="70" r="24" fill="${SUN}"/><path d="M0 200 L110 120 L190 170 L300 80 L420 190 L520 130 L640 200 V210 H0Z" fill="${BLUE_MID}"/><path d="M300 80 L268 124 L292 118 L304 134 L318 114 L338 126Z" fill="${SNOW}"/><rect y="205" width="640" height="155" fill="${BLUE_LIGHT}"/><path d="M0 330 Q80 318 160 330 T320 330 T480 330 T640 330" fill="none" stroke="${SNOW}" stroke-width="3" opacity="0.7"/><path d="M0 360 V292 Q110 268 250 360Z" fill="${FOREST}"/>`,
);

export const samples: readonly Sample[] = [
  { name: 'Default ratio with a caption', tag: 'cf-image', settings: { caption: 'Mountain landscape.' }, html: PEAKS },
  { name: 'Ratio 4:3, framed', tag: 'cf-image', settings: { ratio: '4x3', framed: true, caption: 'Alpine lake.' }, html: LAKE },
  { name: 'Wide, square corners', tag: 'cf-image', settings: { ratio: '21x9', corners: 'square' }, html: PLAINS },
];
