// Components used with the keyboard, as a blind person does, and what Orca has to say after each key. Reading a page shows that a component is there;
// this shows that it can be used. Each walk starts just before the component.
import type { SheetSample } from '../framework-tests/samples.ts';

/** A key, or a change that the application makes to the settings of the component, and the words that Orca says then, in this order. */
export interface Step {
  readonly does: string | { readonly set: Readonly<Record<string, boolean>> };
  readonly says: readonly string[];
}

/** One component on the page, and the steps through it. */
export interface Walk {
  readonly name: string;
  readonly sample: SheetSample;
  readonly steps: readonly Step[];
}

type Settings = SheetSample['settings'];
const walk = (name: string, tag: string, settings: Settings, html: string, steps: readonly Step[]): Walk => ({
  name,
  sample: { element: tag, name, tag: `cf-${tag}`, settings, html, inner: {} },
  steps,
});

const TEAMS = [
  { value: 'records', label: 'Records team' },
  { value: 'storefront', label: 'Storefront team' },
];
const PLACES = [
  { value: 'test', label: 'Test' },
  { value: 'production', label: 'Production' },
];
const TREE = [
  { id: 'data', label: 'Data team', children: [{ id: 'reports', label: 'Reports' }] },
  { id: 'web', label: 'Web team' },
];
const TABS = '<cf-tabs-panel label="Overview">A summary.</cf-tabs-panel><cf-tabs-panel label="Activity">Recent changes.</cf-tabs-panel>';
const DIALOG = '<cf-text-input label="Amount"></cf-text-input><cf-button slot="footer">Save alert</cf-button>';
const CHAT =
  '<cf-chat-message author="Mara Lind" time="9:41 AM">This one:<cf-code-block language="sql" code="select 1"></cf-code-block></cf-chat-message>';

export const WALKS: readonly Walk[] = [
  walk('a button', 'button', { variant: 'primary' }, 'Submit request', [{ does: 'Tab', says: ['Submit request', 'button'] }]),
  walk('a button that is running', 'button', { loading: true }, 'Delete project', [
    { does: 'Tab', says: ['Delete project', 'Loading', 'button', 'grayed'] },
  ]),
  walk('a checkbox with a hint', 'checkbox', { label: 'Send me alerts', hint: 'One email for each budget.' }, '', [
    { does: 'Tab', says: ['Send me alerts', 'check box not checked', 'One email for each budget'] },
    { does: 'Space', says: ['checked'] },
    { does: 'Space', says: ['not checked'] },
  ]),
  walk('a checkbox with an error', 'checkbox', { label: 'I agree', required: true, error: 'Tick the box to continue' }, '', [
    { does: 'Tab', says: ['I agree', 'check box not checked', 'required', 'invalid entry', 'Error: Tick the box to continue'] },
  ]),
  walk('a checkbox that is partly checked', 'checkbox', { label: 'All alerts', checked: true, indeterminate: true }, '', [
    { does: 'Tab', says: ['All alerts', 'check box partially checked'] },
  ]),
  walk('a select', 'select', { label: 'Team', hint: 'The team that pays.', placeholder: 'Select a team', options: TEAMS, required: true }, '', [
    { does: 'Tab', says: ['Team', 'combo box', 'Select a team', 'required', 'The team that pays'] },
    { does: 'Enter', says: ['Team', 'List with 3 items'] },
    { does: 'Down', says: ['Records team'] },
    { does: 'Enter', says: ['Team', 'combo box', 'Records team'] },
  ]),
  walk('a dialog that opens', 'modal-dialog', { heading: 'Edit budget alert' }, DIALOG, [
    { does: { set: { open: true } }, says: ['Edit budget alert', 'dialog', 'Amount', 'entry'] },
    { does: 'Tab', says: ['Save alert', 'button'] },
    { does: 'Tab', says: ['Close', 'button'] },
    // The focus goes back to where it was before the dialog opened: the line above the component.
    { does: 'Escape', says: ['the reading starts here'] },
  ]),
  walk('tabs', 'tabs', { label: 'Project sections' }, TABS, [
    { does: 'Tab', says: ['Overview', 'page tab'] },
    { does: 'Right', says: ['Activity', 'page tab'] },
    { does: 'Tab', says: ['Activity'] },
  ]),
  walk('a text input with an error', 'text-input', { label: 'Project name', required: true, error: 'Enter a shorter name' }, '', [
    { does: 'Tab', says: ['Project name', 'entry', 'required', 'invalid entry', 'Error: Enter a shorter name'] },
  ]),
  walk('a radio group', 'radio-group', { label: 'Where does it run?', options: PLACES }, '', [
    { does: 'Tab', says: ['Where does it run?', 'Test', 'not selected radio button'] },
    { does: 'Space', says: ['selected'] },
    // Orca takes the arrow to read on, as it does on plain radio buttons, and Space to select.
    { does: 'Down', says: ['Production', 'not selected radio button'] },
    { does: 'Space', says: ['selected'] },
  ]),
  walk('a combobox', 'combobox', { label: 'Team', options: TEAMS, value: 'records' }, '', [
    { does: 'Tab', says: ['Team', 'editable combo box', 'Records team'] },
    { does: 'Down', says: ['Records team'] },
    { does: 'Down', says: ['Storefront team'] },
  ]),
  walk('a tree', 'tree-view', { label: 'Teams', nodes: TREE }, '', [
    { does: 'Tab', says: ['Data team', 'collapsed', 'tree level 1'] },
    { does: 'Right', says: ['expanded'] },
    { does: 'Down', says: ['Reports', 'tree level 2'] },
  ]),
  walk('a switch', 'switch', { label: 'Email me alerts', checked: true }, '', [
    { does: 'Tab', says: ['Email me alerts', 'on switch'] },
    { does: 'Space', says: ['off'] },
  ]),
  walk('a checkbox group', 'checkbox-group', { label: 'Which alerts?', options: PLACES, value: ['test'] }, '', [
    { does: 'Tab', says: ['Which alerts?', 'Test', 'check box checked'] },
    { does: 'Tab', says: ['Production', 'check box not checked'] },
  ]),
  walk('a chat', 'chat', { label: 'Conversation with Mara Lind' }, CHAT, [
    { does: 'Tab', says: ['Conversation with Mara Lind'] },
    { does: 'Tab', says: ['Copy', 'button'] },
  ]),
];
