import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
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
} from 'design-system/angular';
import { defineCallout } from 'design-system';
import { BUDGET, COLUMNS, NAVIGATION, PROJECTS, SPEND, TEAMS } from './data';

@Component({
  selector: 'app-root',
  imports: [CfChart, CfButton, CfCallout, CfCard, CfCheckbox, CfDataTable, CfStatBlock, CfModalDialog, CfPrimaryNavigation, CfSelect, CfTextInput],
  template: ` <header class="cf-band cf-band--brand cf-band--tight cf-band--sticky">
      <div class="cf-container cf-stack cf-stack--tight">
        <div class="cf-stack cf-stack--tight">
          <a class="cf-link cf-link--standalone" href="#overview"><strong class="cf-heading cf-heading--title-md">Cloud costs</strong></a>
          <span class="cf-caption-text">Records team</span>
        </div>
        <cf-primary-navigation collapsible variant="on-brand" [items]="navigation" />
      </div>
    </header>
    <main class="cf-band cf-band--canvas">
      <div class="cf-container cf-stack cf-stack--loose">
        <div class="cf-stack">
          <h1 class="cf-page-title">Cloud spending, October 2026</h1>
          <p class="cf-lead-paragraph">A trial app in Angular. Its components are from a library that one command built from brand.json.</p>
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
            [data]="spend"
            [references]="budget"
            categoryLabel="Team"
            valueLabel="Spend"
            summary="Billing is the only team over the $60,000 monthly budget."
          />
          <cf-data-table caption="Largest projects" [columns]="columns" [rows]="projects" />
        </div>
        <cf-card>
          <form class="cf-stack" (submit)="save($event)">
            <h2 class="cf-section-heading">Add a budget alert</h2>
            <cf-text-input #nameField label="Alert name" name="name" [required]="true" [value]="name()" (input)="name.set(nameField.value ?? '')" />
            <cf-select
              #teamField
              label="Team"
              name="team"
              placeholder="Select a team"
              [required]="true"
              [options]="teams"
              [value]="team()"
              (change)="team.set(teamField.value ?? '')"
            />
            <cf-checkbox
              #emailField
              label="Email the project owners"
              name="email"
              [checked]="email()"
              (change)="email.set(emailField.checked ?? false)"
            />
            <div class="cf-cluster">
              <cf-button type="submit">Save alert</cf-button>
              <cf-button variant="secondary" (click)="asking.set(true)">Delete all alerts</cf-button>
            </div>
          </form>
        </cf-card>
        @if (saved() !== '') {
          <cf-callout variant="alert-saved">{{ saved() }}</cf-callout>
        }
      </div>
    </main>
    <cf-modal-dialog heading="Delete all alerts?" [open]="asking()" (cf-close)="asking.set(false)">
      <p class="cf-body-text">This removes the budget alerts of every team.</p>
      <cf-button slot="footer" variant="tertiary" (click)="asking.set(false)">Cancel</cf-button>
      <cf-button slot="footer" variant="warning" (click)="remove()">Delete alerts</cf-button>
    </cf-modal-dialog>`,
})
class App {
  readonly navigation = NAVIGATION;
  readonly spend = SPEND;
  readonly budget = BUDGET;
  readonly columns = COLUMNS;
  readonly projects = PROJECTS;
  readonly teams = TEAMS;

  readonly name = signal('');
  readonly team = signal('');
  readonly email = signal(false);
  readonly saved = signal('');
  readonly asking = signal(false);

  save(event: Event): void {
    event.preventDefault();
    this.saved.set(`${this.name()} watches ${TEAMS.find(({ value }) => value === this.team())?.label}. Email is ${this.email() ? 'on' : 'off'}.`);
  }

  remove(): void {
    this.saved.set('');
    this.asking.set(false);
  }
}

// A type of callout of this application, by its name in every callout.
defineCallout('alert-saved', { color: 'success', icon: 'bell', heading: 'Alert saved' });
bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] }).catch(console.error);
