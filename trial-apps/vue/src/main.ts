import { createApp, defineComponent, ref } from 'vue';
import { CfAppHeader, CfAppShell, CfBarChart, CfButton, CfCard, CfCheckbox, CfDataTable, CfMetricCard, CfModalDialog, CfPrimaryNavigation, CfSelect, CfSuccessCallout, CfTextInput } from 'design-system/vue';
import 'design-system/fonts.css';
import 'design-system/tokens.css';
import 'design-system/elements.css';
import 'design-system/icons.css';
import { BUDGET, COLUMNS, NAVIGATION, PROJECTS, SPEND, TEAMS } from './data';

const components = { CfAppHeader, CfAppShell, CfBarChart, CfButton, CfCard, CfCheckbox, CfDataTable, CfMetricCard, CfModalDialog, CfPrimaryNavigation, CfSelect, CfSuccessCallout, CfTextInput };

const App = defineComponent({
  components,
  setup() {
    const name = ref('');
    const team = ref('');
    const email = ref(false);
    const saved = ref('');
    const asking = ref(false);
    const save = () => {
      saved.value = `${name.value} watches ${TEAMS.find(({ value }) => value === team.value)?.label}. Email is ${email.value ? 'on' : 'off'}.`;
    };
    const remove = () => {
      saved.value = '';
      asking.value = false;
    };
    return { name, team, email, saved, asking, save, remove, BUDGET, COLUMNS, NAVIGATION, PROJECTS, SPEND, TEAMS };
  },
  template: `
    <cf-app-shell>
      <cf-app-header slot="header" service-name="Cloud costs" account-name="Records team" href="#overview">
        <cf-primary-navigation slot="navigation" variant="on-brand" :items="NAVIGATION" />
      </cf-app-header>
      <div class="cf-stack">
        <h1 class="cf-page-title">Cloud spending, October 2026</h1>
        <p class="cf-lead-paragraph">A trial app in Vue. Its components are from a library that one command built from brand.json.</p>
      </div>
      <div class="cf-grid cf-grid--cols-3">
        <cf-metric-card label="Spend this month" value="$229,580" delta="6.3%" direction="increase" sentiment="negative" context="compared with September" />
        <cf-metric-card label="Savings found" value="$18,200" delta="$4,100" direction="increase" sentiment="positive" context="compared with September" />
        <cf-metric-card label="Teams over budget" value="1" delta="2" direction="decrease" sentiment="positive" context="compared with September" />
      </div>
      <div class="cf-grid cf-grid--cols-2">
        <cf-bar-chart label="Spend by team" format="currency" :data="SPEND" :references="BUDGET" category-label="Team" value-label="Spend" summary="Billing is the only team over the $60,000 monthly budget." />
        <cf-data-table caption="Largest projects" :columns="COLUMNS" :rows="PROJECTS" />
      </div>
      <cf-card>
        <form class="cf-stack" @submit.prevent="save">
          <h2 class="cf-section-heading">Add a budget alert</h2>
          <cf-text-input label="Alert name" name="name" required :value="name" @input="name = $event.target.value" />
          <cf-select label="Team" name="team" placeholder="Select a team" required :options="TEAMS" :value="team" @change="team = $event.target.value" />
          <cf-checkbox label="Email the project owners" name="email" :checked="email" @change="email = $event.target.checked" />
          <div class="cf-cluster">
            <cf-button type="submit">Save alert</cf-button>
            <cf-button variant="secondary" @click="asking = true">Delete all alerts</cf-button>
          </div>
        </form>
      </cf-card>
      <cf-success-callout v-if="saved !== ''" heading="Alert saved">{{ saved }}</cf-success-callout>
    </cf-app-shell>
    <cf-modal-dialog heading="Delete all alerts?" :open="asking" @cf-close="asking = false">
      <p class="cf-body-text">This removes the budget alerts of every team.</p>
      <cf-button slot="footer" variant="tertiary" @click="asking = false">Cancel</cf-button>
      <cf-button slot="footer" variant="warning" @click="remove">Delete alerts</cf-button>
    </cf-modal-dialog>`,
});

createApp(App).mount('#app');
