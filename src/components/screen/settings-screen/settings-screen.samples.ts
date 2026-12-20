import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Notifications group',
    tag: 'cf-settings-screen',
    settings: { group: 'notifications' },
    html: '<cf-settings-section name="notifications" icon="bell" heading="Notifications" description="Each switch saves when you change it."><cf-switch label="Email me when a budget threshold is reached" hint="Sent once for each threshold." show-state checked></cf-switch><cf-switch label="Email me about new critical security findings" hint="Sent within 1 hour of the finding." show-state checked></cf-switch><cf-switch label="Send me a weekly cost summary" hint="Sent on Mondays at 7 a.m. UTC." show-state></cf-switch></cf-settings-section><cf-settings-section name="budget" icon="chart" heading="Budget alerts" description="The platform team sends an alert to these addresses when spend reaches the threshold in a month."><form novalidate><cf-text-input label="Monthly budget" prefix-text="$" inputmode="numeric" width="md" hint="In whole dollars." value="60000"></cf-text-input><cf-select label="Send an alert when spend reaches" data-inner="thr" value="90"></cf-select><cf-text-input label="Send alerts to" hint="Use a group address." value="storefront-owners@example.test"></cf-text-input><cf-settings-actions status="You have unsaved changes."><cf-button type="submit">Save budget alerts</cf-button><cf-button variant="tertiary">Cancel</cf-button></cf-settings-actions></form></cf-settings-section><cf-settings-section name="defaults" icon="settings" heading="Project defaults" description="New resources start with these settings."><form><cf-select label="Default region" data-inner="reg" value="region-one"></cf-select><cf-checkbox label="Require approval before changes to production" hint="A project owner approves each change before it applies." checked></cf-checkbox><cf-settings-actions status="Project defaults saved." saved><cf-button type="submit">Save project defaults</cf-button></cf-settings-actions></form></cf-settings-section><cf-settings-section name="irreversible" icon="warning" heading="Irreversible actions" irreversible description="These actions affect every user of the project. Only project owners can use them."><cf-settings-row heading="Archive this project" description="The project becomes read only. You can restore it within 90 days."><cf-button variant="secondary" icon-start="document">Archive project</cf-button></cf-settings-row><cf-settings-row heading="Delete this project" description="The project and all of its resources are removed after 30 days."><cf-button variant="secondary" icon-start="trash">Delete project</cf-button></cf-settings-row></cf-settings-section>',
    inner: {
      thr: {
        options: [
          { value: '50', label: '50 percent of the budget' },
          { value: '80', label: '80 percent of the budget' },
          { value: '90', label: '90 percent of the budget' },
          { value: '100', label: '100 percent of the budget' },
        ],
      },
      reg: {
        options: [
          { value: 'region-one', label: 'Region one' },
          { value: 'region-two', label: 'Region two' },
          { value: 'region-three', label: 'Region three' },
        ],
      },
    },
  },
  {
    name: 'Budget alerts group',
    tag: 'cf-settings-screen',
    settings: { group: 'budget', navLabel: 'Project settings' },
    html: '<cf-settings-section name="notifications" icon="bell" heading="Notifications" description="Each switch saves when you change it."><cf-switch label="Email me when a budget threshold is reached" hint="Sent once for each threshold." show-state checked></cf-switch><cf-switch label="Email me about new critical security findings" hint="Sent within 1 hour of the finding." show-state checked></cf-switch><cf-switch label="Send me a weekly cost summary" hint="Sent on Mondays at 7 a.m. UTC." show-state></cf-switch></cf-settings-section><cf-settings-section name="budget" icon="chart" heading="Budget alerts" description="The platform team sends an alert to these addresses when spend reaches the threshold in a month."><form novalidate><cf-text-input label="Monthly budget" prefix-text="$" inputmode="numeric" width="md" hint="In whole dollars." value="60000"></cf-text-input><cf-select label="Send an alert when spend reaches" data-inner="thr" value="90"></cf-select><cf-text-input label="Send alerts to" hint="Use a group address." value="storefront-owners@example.test"></cf-text-input><cf-settings-actions status="You have unsaved changes."><cf-button type="submit">Save budget alerts</cf-button><cf-button variant="tertiary">Cancel</cf-button></cf-settings-actions></form></cf-settings-section><cf-settings-section name="defaults" icon="settings" heading="Project defaults" description="New resources start with these settings."><form><cf-select label="Default region" data-inner="reg" value="region-one"></cf-select><cf-checkbox label="Require approval before changes to production" hint="A project owner approves each change before it applies." checked></cf-checkbox><cf-settings-actions status="Project defaults saved." saved><cf-button type="submit">Save project defaults</cf-button></cf-settings-actions></form></cf-settings-section><cf-settings-section name="irreversible" icon="warning" heading="Irreversible actions" irreversible description="These actions affect every user of the project. Only project owners can use them."><cf-settings-row heading="Archive this project" description="The project becomes read only. You can restore it within 90 days."><cf-button variant="secondary" icon-start="document">Archive project</cf-button></cf-settings-row><cf-settings-row heading="Delete this project" description="The project and all of its resources are removed after 30 days."><cf-button variant="secondary" icon-start="trash">Delete project</cf-button></cf-settings-row></cf-settings-section>',
    inner: {
      thr: {
        options: [
          { value: '50', label: '50 percent of the budget' },
          { value: '80', label: '80 percent of the budget' },
          { value: '90', label: '90 percent of the budget' },
          { value: '100', label: '100 percent of the budget' },
        ],
      },
      reg: {
        options: [
          { value: 'region-one', label: 'Region one' },
          { value: 'region-two', label: 'Region two' },
          { value: 'region-three', label: 'Region three' },
        ],
      },
    },
  },
  {
    name: 'Irreversible actions group',
    tag: 'cf-settings-screen',
    settings: { group: 'irreversible' },
    html: '<cf-settings-section name="notifications" icon="bell" heading="Notifications" description="Each switch saves when you change it."><cf-switch label="Email me when a budget threshold is reached" hint="Sent once for each threshold." show-state checked></cf-switch><cf-switch label="Email me about new critical security findings" hint="Sent within 1 hour of the finding." show-state checked></cf-switch><cf-switch label="Send me a weekly cost summary" hint="Sent on Mondays at 7 a.m. UTC." show-state></cf-switch></cf-settings-section><cf-settings-section name="irreversible" icon="warning" heading="Irreversible actions" irreversible description="These actions affect every user of the project. Only project owners can use them."><cf-settings-row heading="Archive this project" description="The project becomes read only. You can restore it within 90 days."><cf-button variant="secondary" icon-start="document">Archive project</cf-button></cf-settings-row><cf-settings-row heading="Delete this project" description="The project and all of its resources are removed after 30 days."><cf-button variant="secondary" icon-start="trash">Delete project</cf-button></cf-settings-row></cf-settings-section>',
  },
];
