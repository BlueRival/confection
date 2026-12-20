import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default question', tag: 'cf-feedback-widget', html: '' },
  {
    name: 'Own question, comment on both answers',
    tag: 'cf-feedback-widget',
    settings: { question: 'Did this guide answer your question?', commentOn: 'both', maxlength: 300 },
    html: '',
  },
  {
    name: 'Asking for a comment after No',
    tag: 'cf-feedback-widget',
    settings: { question: 'Was this page helpful?', state: 'comment', answer: 'no', maxlength: 200 },
    html: '',
  },
];
