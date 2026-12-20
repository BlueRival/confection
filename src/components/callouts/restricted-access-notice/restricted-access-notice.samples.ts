import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Page notice with access request',
    tag: 'cf-restricted-access-notice',
    settings: {
      variant: 'page',
      label: 'Records',
      statement: 'Only people with a current training record may use this data. Do not copy it to a personal device or send it by email.',
      sourceText: 'Read the records policy',
      sourceHref: '#policy',
      contact: 'Records team security officer',
      request: true,
    },
    html: '',
  },
  {
    name: 'Section notice without a request line',
    tag: 'cf-restricted-access-notice',
    settings: {
      variant: 'section',
      label: 'Safeguarded',
      statement: 'Only staff with a current safeguards training record may use this section. Do not copy it outside approved systems.',
      sourceText: 'Read the safeguards policy',
      sourceHref: '#safeguards',
    },
    html: '',
  },
  {
    name: 'Export notice with extra content',
    tag: 'cf-restricted-access-notice',
    settings: {
      variant: 'export',
      label: 'Records',
      statement: 'Only people who need this data for their work may use it. Do not send the file by email.',
      sourceText: 'Read the records policy',
      sourceHref: '#policy',
      contact: 'Records team security officer',
    },
    html: '<p>Confirm you will handle this file as restricted data before you download it.</p>',
  },
];
