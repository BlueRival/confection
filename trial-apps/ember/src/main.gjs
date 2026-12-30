import { on } from '@ember/modifier';
import { fn } from '@ember/helper';
import { renderComponent } from '@ember/renderer';
import { trackedObject } from '@ember/reactive/collections';
import {
  CfChart, CfButton, CfCallout, CfCard, CfCheckbox, CfDataTable, CfStatBlock, CfModalDialog, CfPrimaryNavigation, CfSelect, CfTextInput,
} from 'design-system/ember';
import { defineCallout } from 'design-system';
import 'design-system/styles.css';
import { BUDGET, COLUMNS, NAVIGATION, PROJECTS, SPEND, TEAMS } from './data';

defineCallout('alert-saved', { color: 'success', icon: 'bell', heading: 'Alert saved' });

const alert = trackedObject({ name: '', team: '', email: false, saved: '', asking: false });
const setName = (event) => (alert.name = event.currentTarget.value);
const setTeam = (event) => (alert.team = event.currentTarget.value);
const setEmail = (event) => (alert.email = event.currentTarget.checked);
const ask = (asking) => (alert.asking = asking);
const save = (event) => {
  event.preventDefault();
  alert.saved = `${alert.name} watches ${TEAMS.find(({ value }) => value === alert.team)?.label}. Email is ${alert.email ? 'on' : 'off'}.`;
};
const remove = () => {
  alert.saved = '';
  alert.asking = false;
};

const App = <template>
  <header class="cf-band cf-band--brand cf-band--tight cf-band--sticky">
    <div class="cf-container cf-stack cf-stack--tight">
      <div class="cf-stack cf-stack--tight">
        <a class="cf-link cf-link--standalone" href="#overview"><strong class="cf-heading cf-heading--title-md">Cloud costs</strong></a>
        <span class="cf-caption-text">Records team</span>
      </div>
      <CfPrimaryNavigation @collapsible={{true}} @variant="on-brand" @items={{NAVIGATION}} />
    </div>
  </header>
  <main class="cf-band cf-band--canvas">
    <div class="cf-container cf-stack cf-stack--loose">
      <div class="cf-stack">
        <h1 class="cf-page-title">Cloud spending, October 2026</h1>
        <p class="cf-lead-paragraph">A trial app in Ember. Its components are from a library that one command built from brand.json.</p>
      </div>
      <div class="cf-grid cf-grid--cols-3">
        <CfCard><CfStatBlock @label="Spend this month" @value="$229,580" @delta="6.3%" @direction="increase" @sentiment="negative" @context="compared with September" /></CfCard>
        <CfCard><CfStatBlock @label="Savings found" @value="$18,200" @delta="$4,100" @direction="increase" @sentiment="positive" @context="compared with September" /></CfCard>
        <CfCard><CfStatBlock @label="Teams over budget" @value="1" @delta="2" @direction="decrease" @sentiment="positive" @context="compared with September" /></CfCard>
      </div>
      <div class="cf-grid cf-grid--cols-2">
        <CfChart @label="Spend by team" @format="currency" @data={{SPEND}} @references={{BUDGET}} @categoryLabel="Team" @valueLabel="Spend" @summary="Billing is the only team over the $60,000 monthly budget." />
        <CfDataTable @caption="Largest projects" @columns={{COLUMNS}} @rows={{PROJECTS}} />
      </div>
      <CfCard>
        <form class="cf-stack" {{on "submit" save}}>
          <h2 class="cf-section-heading">Add a budget alert</h2>
          <CfTextInput @label="Alert name" @name="name" @required={{true}} @value={{alert.name}} {{on "input" setName}} />
          <CfSelect @label="Team" @name="team" @placeholder="Select a team" @required={{true}} @options={{TEAMS}} @value={{alert.team}} {{on "change" setTeam}} />
          <CfCheckbox @label="Email the project owners" @name="email" @checked={{alert.email}} {{on "change" setEmail}} />
          <div class="cf-cluster">
            <CfButton @type="submit">Save alert</CfButton>
            <CfButton @variant="secondary" {{on "click" (fn ask true)}}>Delete all alerts</CfButton>
          </div>
        </form>
      </CfCard>
      {{#if alert.saved}}
        <CfCallout @variant="alert-saved">{{alert.saved}}</CfCallout>
      {{/if}}
    </div>
  </main>
  <CfModalDialog @heading="Delete all alerts?" @open={{alert.asking}} @onCfClose={{fn ask false}}>
    <p class="cf-body-text">This removes the budget alerts of every team.</p>
    <CfButton slot="footer" @variant="tertiary" {{on "click" (fn ask false)}}>Cancel</CfButton>
    <CfButton slot="footer" @variant="warning" {{on "click" remove}}>Delete alerts</CfButton>
  </CfModalDialog>
</template>;

renderComponent(App, { into: document.getElementById('app') });
