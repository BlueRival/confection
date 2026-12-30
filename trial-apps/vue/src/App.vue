<script setup lang="ts">
import { ref } from 'vue';
import {
  CfChart,
  CfButton,
  CfCallout,
  CfCard,
  CfCheckbox,
  CfDataTable,
  CfStatBlock,
  CfModalDialog,
  CfPrimaryNavigation,
  CfSelect,
  CfTextInput,
} from 'design-system/vue';
import { BUDGET, COLUMNS, NAVIGATION, PROJECTS, SPEND, TEAMS } from './data';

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
</script>

<template>
  <header class="cf-band cf-band--brand cf-band--tight cf-band--sticky">
    <div class="cf-container cf-stack cf-stack--tight">
      <div class="cf-stack cf-stack--tight">
        <a class="cf-link cf-link--standalone" href="#overview"><strong class="cf-heading cf-heading--title-md">Cloud costs</strong></a>
        <span class="cf-caption-text">Records team</span>
      </div>
      <cf-primary-navigation collapsible variant="on-brand" :items="NAVIGATION" />
    </div>
  </header>
  <main class="cf-band cf-band--canvas">
    <div class="cf-container cf-stack cf-stack--loose">
      <div class="cf-stack">
        <h1 class="cf-page-title">Cloud spending, October 2026</h1>
        <p class="cf-lead-paragraph">A trial app in Vue. Its components are from a library that one command built from brand.json.</p>
      </div>
      <div class="cf-grid cf-grid--cols-3">
        <cf-card
          ><cf-stat-block
            label="Spend this month"
            value="$229,580"
            delta="6.3%"
            direction="increase"
            sentiment="negative"
            context="compared with September"
        /></cf-card>
        <cf-card
          ><cf-stat-block
            label="Savings found"
            value="$18,200"
            delta="$4,100"
            direction="increase"
            sentiment="positive"
            context="compared with September"
        /></cf-card>
        <cf-card
          ><cf-stat-block label="Teams over budget" value="1" delta="2" direction="decrease" sentiment="positive" context="compared with September"
        /></cf-card>
      </div>
      <div class="cf-grid cf-grid--cols-2">
        <cf-chart
          label="Spend by team"
          format="currency"
          :data="SPEND"
          :references="BUDGET"
          category-label="Team"
          value-label="Spend"
          summary="Billing is the only team over the $60,000 monthly budget."
        />
        <cf-data-table caption="Largest projects" :columns="COLUMNS" :rows="PROJECTS" />
      </div>
      <cf-card>
        <form class="cf-stack" @submit.prevent="save">
          <h2 class="cf-section-heading">Add a budget alert</h2>
          <cf-text-input label="Alert name" name="name" required :value="name" @input="name = $event.target.value" />
          <cf-select
            label="Team"
            name="team"
            placeholder="Select a team"
            required
            :options="TEAMS"
            :value="team"
            @change="team = $event.target.value"
          />
          <cf-checkbox label="Email the project owners" name="email" :checked="email" @change="email = $event.target.checked" />
          <div class="cf-cluster">
            <cf-button type="submit">Save alert</cf-button>
            <cf-button variant="secondary" @click="asking = true">Delete all alerts</cf-button>
          </div>
        </form>
      </cf-card>
      <cf-callout v-if="saved !== ''" variant="alert-saved">{{ saved }}</cf-callout>
    </div>
  </main>
  <cf-modal-dialog heading="Delete all alerts?" :open="asking" @cf-close="asking = false">
    <p class="cf-body-text">This removes the budget alerts of every team.</p>
    <cf-button slot="footer" variant="tertiary" @click="asking = false">Cancel</cf-button>
    <cf-button slot="footer" variant="warning" @click="remove">Delete alerts</cf-button>
  </cf-modal-dialog>
</template>
