import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Shell command', tag: 'bx-code-block', settings: { language: 'Shell', syntax: 'shell' }, html: 'gcloud config set project storefront-prod' },
  { name: 'File with a name', tag: 'bx-code-block', settings: { fileName: 'settings.json', language: 'JSON', syntax: 'json' }, html: '["us-central1", "us-east1", "europe-west1"]' },
  { name: 'Bare, without copy button', tag: 'bx-code-block', settings: { bare: true, noCopy: true, syntax: 'shell' }, html: 'terraform plan -out=plan.tfplan' },
];
