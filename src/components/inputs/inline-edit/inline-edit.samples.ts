import type { Sample } from '../../../../spec-support/sample.ts';

const editor = (value: string, extra = ''): string => `<bx-text-input slot="editor" autocomplete="off" spellcheck="false" value="${value}"${extra}></bx-text-input>`;

export const samples: readonly Sample[] = [
  { name: 'Table cell value', tag: 'bx-inline-edit', settings: { variant: 'table-cell', fieldLabel: 'Monthly budget', rowName: 'storefront-prod', value: '$60,000.00' }, html: editor('60000', ' prefix-text="$" inputmode="numeric"') },
  { name: 'Open for editing, in a key-value row', tag: 'bx-inline-edit', settings: { variant: 'key-value-row', fieldLabel: 'Owner group', rowName: 'storefront-prod', value: 'records-owners@example.test', editing: true }, html: editor('records-owners@example.test', ' inputmode="email"') },
  { name: 'Heading the user may not edit', tag: 'bx-inline-edit', settings: { variant: 'heading', fieldLabel: 'Display name', rowName: 'storefront-prod', value: 'Storefront platform', canEdit: false, note: 'Only project owners can change the display name.' }, html: editor('Storefront platform') },
];
