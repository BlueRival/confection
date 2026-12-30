import type { Example } from '../../spec-support/sample.ts';

const head = (heading: string, text: string): string =>
  `<header class="cf-stack cf-stack--tight"><h2 class="cf-section-heading">${heading}</h2><p class="cf-caption-text">${text}</p></header>`;
const actions = (button: string, message: string): string => `<hr class="cf-divider">
      <div class="cf-cluster"><cf-button type="submit">${button}</cf-button><cf-button variant="tertiary">Cancel</cf-button>${message}</div>`;
const row = (heading: string, text: string, button: string): string =>
  `<div class="cf-cluster cf-cluster--between"><div class="cf-stack cf-stack--tight"><strong>${heading}</strong><span class="cf-caption-text">${text}</span></div>${button}</div>`;

const NOTIFICATIONS = `<cf-tabs-panel label="Notifications" icon-start="bell"><div class="cf-stack">
    ${head('Notifications', 'Each switch saves when you change it.')}
    <cf-switch label="Email me when a budget threshold is reached" hint="Sent once for each threshold." show-state checked></cf-switch>
    <cf-switch label="Email me about new critical security findings" hint="Sent within 1 hour of the finding." show-state checked></cf-switch>
    <cf-switch label="Send me a weekly cost summary" hint="Sent on Mondays at 7 a.m. UTC." show-state></cf-switch>
  </div></cf-tabs-panel>`;
const BUDGET = `<cf-tabs-panel label="Budget alerts" icon-start="chart"><cf-form><form novalidate class="cf-stack">
    ${head('Budget alerts', 'The platform team sends an alert to these addresses when spend reaches the threshold in a month.')}
    <cf-text-input name="budget" label="Monthly budget" prefix-text="$" inputmode="numeric" width="md" hint="In whole dollars." value="60000"></cf-text-input>
    <cf-select name="threshold" label="Send an alert when spend reaches" data-inner="threshold" value="90"></cf-select>
    <cf-text-input name="to" label="Send alerts to" hint="Use a group address." value="storefront-owners@example.test"></cf-text-input>
    ${actions('Save budget alerts', '<cf-inline-message plain live="status">You have unsaved changes.</cf-inline-message>')}
  </form></cf-form></cf-tabs-panel>`;
const DEFAULTS = `<cf-tabs-panel label="Project defaults" icon-start="settings"><cf-form><form novalidate class="cf-stack">
    ${head('Project defaults', 'New resources start with these settings.')}
    <cf-select name="region" label="Default region" data-inner="region" value="region-one"></cf-select>
    <cf-checkbox name="approval" label="Require approval before changes to production" hint="A project owner approves each change before it applies." checked></cf-checkbox>
    ${actions('Save project defaults', '<cf-inline-message variant="success" plain live="status">Project defaults saved.</cf-inline-message>')}
  </form></cf-form></cf-tabs-panel>`;
const IRREVERSIBLE = `<cf-tabs-panel label="Irreversible actions" icon-start="warning"><div class="cf-stack">
    ${head('Irreversible actions', 'These actions affect every user of the project. Only project owners can use them.')}
    ${row('Archive this project', 'The project becomes read only. You can restore it within 90 days.', '<cf-button variant="secondary" icon-start="document">Archive project</cf-button>')}
    <hr class="cf-divider">
    ${row('Delete this project', 'The project and all of its resources are removed after 30 days.', '<cf-button variant="secondary" icon-start="trash">Delete project</cf-button>')}
  </div></cf-tabs-panel>`;
const INNER = {
  threshold: {
    options: [
      { value: '50', label: '50 percent of the budget' },
      { value: '80', label: '80 percent of the budget' },
      { value: '90', label: '90 percent of the budget' },
      { value: '100', label: '100 percent of the budget' },
    ],
  },
  region: {
    options: [
      { value: 'region-one', label: 'Region one' },
      { value: 'region-two', label: 'Region two' },
    ],
  },
};
const screen = (selected: number): string =>
  `<cf-tabs orientation="vertical" label="Project settings" selected="${selected}">\n  ${[NOTIFICATIONS, BUDGET, DEFAULTS, IRREVERSIBLE].join('\n  ')}\n</cf-tabs>`;

export const example: Example = {
  title: 'Settings screen',
  group: 'Screens',
  description:
    'The settings of one thing in groups, with a menu at the side and one group showing at a time. It is `tabs` with the tabs down the side: each panel has a label and an icon, and choosing a tab shows its group. A group opens with a `section-heading` and a line of `caption-text`. A setting that saves at once is a `switch`. Settings that save together stand in a `form` with its buttons under a `divider` and an `inline-message` that says whether there are unsaved changes. An action that cannot be undone is a row with its consequence in words and a secondary button, and the page asks again in a dialog.',
  samples: [
    { name: 'Switches that save at once', html: screen(0), inner: INNER },
    { name: 'A form with unsaved changes', html: screen(1), inner: INNER },
    { name: 'Actions that cannot be undone', html: screen(3), inner: INNER },
  ],
};
