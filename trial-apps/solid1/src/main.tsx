import { createSignal, For, Show } from 'solid-js';
import { render } from 'solid-js/web';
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
} from 'design-system/solid-1';
import { defineCallout } from 'design-system';
import 'design-system/styles.css';
import { CHART, COLUMNS, METRICS, NAVIGATION, PROJECTS, TEAMS } from './data';

// A type of callout of this application, by its name in every callout.
defineCallout('alert-saved', { color: 'success', icon: 'bell', heading: 'Alert saved' });

// Settings that change while the page is open go through a component of the application, as in most SolidJS applications.
function DeleteDialog(settings: { readonly open: boolean; readonly onClose: () => void; readonly onDelete: () => void }) {
  return (
    <CfModalDialog heading="Delete all alerts?" open={settings.open} onCfClose={() => settings.onClose()}>
      <p class="cf-body-text">This removes the budget alerts of every team.</p>
      <CfButton slot="footer" variant="tertiary" onClick={() => settings.onClose()}>
        Cancel
      </CfButton>
      <CfButton slot="footer" variant="warning" onClick={() => settings.onDelete()}>
        Delete alerts
      </CfButton>
    </CfModalDialog>
  );
}

function App() {
  const [name, setName] = createSignal('');
  const [team, setTeam] = createSignal('');
  const [email, setEmail] = createSignal(false);
  const [saved, setSaved] = createSignal('');
  const [asking, setAsking] = createSignal(false);

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    setSaved(`${name()} watches ${TEAMS.find(({ value }) => value === team())?.label}. Email is ${email() ? 'on' : 'off'}.`);
  };
  const remove = () => {
    setSaved('');
    setAsking(false);
  };

  return (
    <>
      <header class="cf-band cf-band--brand cf-band--tight cf-band--sticky">
        <div class="cf-container cf-stack cf-stack--tight">
          <div class="cf-stack cf-stack--tight">
            <a class="cf-link cf-link--standalone" href="#overview">
              <strong class="cf-heading cf-heading--title-md">Cloud costs</strong>
            </a>
            <span class="cf-caption-text">Records team</span>
          </div>
          <CfPrimaryNavigation collapsible variant="on-brand" items={NAVIGATION} />
        </div>
      </header>
      <main class="cf-band cf-band--canvas">
        <div class="cf-container cf-stack cf-stack--loose">
          <div class="cf-stack">
            <h1 class="cf-page-title">Cloud spending, October 2026</h1>
            <p class="cf-lead-paragraph">A trial app in SolidJS 1. Its components are from a library that one command built from brand.json.</p>
          </div>
          <div class="cf-grid cf-grid--cols-3">
            <For each={METRICS}>
              {(metric) => (
                <CfCard>
                  <CfStatBlock {...metric} />
                </CfCard>
              )}
            </For>
          </div>
          <div class="cf-grid cf-grid--cols-2">
            <CfChart {...CHART} />
            <CfDataTable caption="Largest projects" columns={COLUMNS} rows={PROJECTS} />
          </div>
          <CfCard>
            <form class="cf-stack" onSubmit={save}>
              <h2 class="cf-section-heading">Add a budget alert</h2>
              <CfTextInput label="Alert name" name="name" required value={name()} onInput={(event) => setName(event.currentTarget.value)} />
              <CfSelect
                label="Team"
                name="team"
                placeholder="Select a team"
                required
                options={TEAMS}
                value={team()}
                onChange={(event) => setTeam(event.currentTarget.value)}
              />
              <CfCheckbox
                label="Email the project owners"
                name="email"
                checked={email()}
                onChange={(event) => setEmail(event.currentTarget.checked)}
              />
              <div class="cf-cluster">
                <CfButton type="submit">Save alert</CfButton>
                <CfButton variant="secondary" onClick={() => setAsking(true)}>
                  Delete all alerts
                </CfButton>
              </div>
            </form>
          </CfCard>
          <Show when={saved()}>
            <CfCallout variant="alert-saved">{saved()}</CfCallout>
          </Show>
        </div>
      </main>
      <DeleteDialog open={asking()} onClose={() => setAsking(false)} onDelete={remove} />
    </>
  );
}

render(() => <App />, document.querySelector('#app') ?? document.body);
