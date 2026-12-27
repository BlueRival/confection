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
    name: 'Bare, with the copy button over the corner',
    tag: 'cf-code-block',
    settings: { bare: true, syntax: 'shell' },
    html: `automation login --project storefront-prod --region central-1 --profile platform-team --output json
automation plan -out=plan.tfplan
automation apply plan.tfplan`,
  },
];
