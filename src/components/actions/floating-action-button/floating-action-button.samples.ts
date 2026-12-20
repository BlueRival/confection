import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Icon only', tag: 'cf-floating-action-button', settings: { icon: 'plus', label: 'Add a project' }, html: '' },
  { name: 'With its label shown', tag: 'cf-floating-action-button', settings: { icon: 'edit', label: 'Write a message', extended: true }, html: '' },
  {
    name: 'Link',
    tag: 'cf-floating-action-button',
    settings: { icon: 'upload', label: 'Upload a document', href: '#upload', extended: true },
    html: '',
  },
];
