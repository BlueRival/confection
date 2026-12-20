import { portrait } from '../../../shared/sample-portrait.ts';
import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Initials from a name', tag: 'cf-avatar', settings: { name: 'Maria Santos', color: 'cyan-10' }, html: '' },
  { name: 'Large, with a photo', tag: 'cf-avatar', settings: { name: 'James Whitaker', size: 'lg', src: portrait('#cfe3ea', '#2f5d7c') }, html: '' },
  {
    name: 'Small, account with no known name',
    tag: 'cf-avatar',
    settings: { name: 'Service account', size: 'sm', neutral: true, decorative: true },
    html: '',
  },
];
