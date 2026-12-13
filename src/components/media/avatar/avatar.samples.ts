import { portrait } from '../../../../spec-support/portrait.ts';
import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Initials from a name', tag: 'bx-avatar', settings: { name: 'Maria Santos', color: 'cyan-10' }, html: '' },
  { name: 'Large, with a photo', tag: 'bx-avatar', settings: { name: 'James Whitaker', size: 'lg', src: portrait('#cfe3ea', '#2f5d7c') }, html: '' },
  { name: 'Small, account with no known name', tag: 'bx-avatar', settings: { name: 'Service account', size: 'sm', neutral: true, decorative: true }, html: '' },
];
