import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Two languages by default', tag: 'cf-language-selector', settings: { value: 'en' }, html: '' },
  {
    name: 'Five languages with another selected',
    tag: 'cf-language-selector',
    settings: {
      label: 'Choose a language',
      value: 'fr',
      languages: [
        { code: 'en', label: 'English' },
        { code: 'es', label: 'Espanol' },
        { code: 'fr', label: 'Francais' },
        { code: 'de', label: 'Deutsch' },
        { code: 'pt', label: 'Portugues' },
      ],
    },
    html: '',
  },
  { name: 'Compact selector', tag: 'cf-language-selector', settings: { compact: true, value: 'es' }, html: '' },
];
