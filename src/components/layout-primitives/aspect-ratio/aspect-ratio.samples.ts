import type { Sample } from '../../../../spec-support/sample.ts';

// A drawing of a map, wider than it is high.
const MAP =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Map of the way from the station to the office"><rect width="640" height="360" fill="#dfe8dc"/><path d="M0 250C160 210 260 330 640 220V360H0Z" fill="#b7d3ea"/><path d="M60 0V360M0 110H640M420 0L300 360" stroke="#ffffff" stroke-width="18" fill="none"/><path d="M60 110H384L340 240" stroke="#b3402e" stroke-width="8" fill="none"/><circle cx="60" cy="110" r="12" fill="#b3402e"/><circle cx="340" cy="240" r="12" fill="#b3402e"/></svg>';
// A page of its own, as another site would give it.
const FRAME =
  '<iframe title="Opening hours" srcdoc="<body style=\'margin:0;display:grid;place-items:center;height:100vh;font:16px sans-serif;background:#eef1f6;color:#1a1d21\'>Open Monday to Friday, 8 to 5</body>"></iframe>';

export const samples: readonly Sample[] = [
  { name: 'A map, 16 by 9', tag: 'cf-aspect-ratio', html: MAP },
  { name: 'A frame of another page, 21 by 9', tag: 'cf-aspect-ratio', settings: { ratio: '21x9' }, html: FRAME },
  {
    name: 'A whole drawing in a box of 5 by 2',
    tag: 'cf-aspect-ratio',
    settings: { ratio: '5x2', fit: 'contain' },
    html: MAP.replace(' slice', ' meet'),
  },
];
