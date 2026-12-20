import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Shell command', tag: 'cf-code-block', settings: { language: 'Shell', syntax: 'shell' }, html: 'cloud config set project storefront-prod' },
  {
    name: 'File with a name',
    tag: 'cf-code-block',
    settings: { fileName: 'settings.json', language: 'JSON', syntax: 'json' },
    html: '["central-1", "east-1", "europe-west1"]',
  },
  {
    name: 'Bare, without copy button',
    tag: 'cf-code-block',
    settings: { bare: true, noCopy: true, syntax: 'shell' },
    html: 'automation plan -out=plan.tfplan',
  },
];
