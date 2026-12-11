import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Time and text', tag: 'bx-activity-item', settings: { time: 'October 30, 2026' }, html: 'Dana Ortiz submitted the request.' },
  { name: 'Time of day', tag: 'bx-activity-item', settings: { time: '9:42 a.m.' }, html: 'The records team assigned a reviewer.' },
  { name: 'Text with a link', tag: 'bx-activity-item', settings: { time: 'Yesterday' }, html: 'A reviewer returned the request. <a href="#request">Open the request</a>' },
];
