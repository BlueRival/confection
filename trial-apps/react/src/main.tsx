import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { createRoot } from 'react-dom/client';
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
} from 'design-system/react';
import { defineCallout } from 'design-system';
import 'design-system/styles.css';
import { BUDGET, COLUMNS, NAVIGATION, PROJECTS, SPEND, TEAMS } from './data';

// A type of callout of this application, by its name in every callout.
defineCallout('alert-saved', { color: 'success', icon: 'bell', heading: 'Alert saved' });

function App() {
  const [name, setName] = useState('');
  const [team, setTeam] = useState('');
  const [email, setEmail] = useState(false);
  const [saved, setSaved] = useState('');
  const [asking, setAsking] = useState(false);

  const save = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(`${name} watches ${TEAMS.find(({ value }) => value === team)?.label}. Email is ${email ? 'on' : 'off'}.`);
  };
  const remove = () => {
    setSaved('');
    setAsking(false);
  };

  return (
    <>
      <header className="cf-band cf-band--brand cf-band--tight cf-band--sticky">
        <div className="cf-container cf-stack cf-stack--tight">
          <div className="cf-stack cf-stack--tight">
            <a className="cf-link cf-link--standalone" href="#overview">
              <strong className="cf-heading cf-heading--title-md">Cloud costs</strong>
            </a>
            <span className="cf-caption-text">Records team</span>
          </div>
          <CfPrimaryNavigation collapsible variant="on-brand" items={NAVIGATION} />
        </div>
      </header>
      <main className="cf-band cf-band--canvas">
        <div className="cf-container cf-stack cf-stack--loose">
          <div className="cf-stack">
            <h1 className="cf-page-title">Cloud spending, October 2026</h1>
            <p className="cf-lead-paragraph">A trial app in React. Its components are from a library that one command built from brand.json.</p>
          </div>
          <div className="cf-grid cf-grid--cols-3">
            <CfCard>
              <CfStatBlock
                label="Spend this month"
                value="$229,580"
                delta="6.3%"
                direction="increase"
                sentiment="negative"
                context="compared with September"
              />
            </CfCard>
            <CfCard>
              <CfStatBlock
                label="Savings found"
                value="$18,200"
                delta="$4,100"
                direction="increase"
                sentiment="positive"
                context="compared with September"
              />
            </CfCard>
            <CfCard>
              <CfStatBlock
                label="Teams over budget"
                value="1"
                delta="2"
                direction="decrease"
                sentiment="positive"
                context="compared with September"
              />
            </CfCard>
          </div>
          <div className="cf-grid cf-grid--cols-2">
            <CfChart
              label="Spend by team"
              format="currency"
              data={SPEND}
              references={BUDGET}
              categoryLabel="Team"
              valueLabel="Spend"
              summary="Billing is the only team over the $60,000 monthly budget."
            />
            <CfDataTable caption="Largest projects" columns={COLUMNS} rows={PROJECTS} />
          </div>
          <CfCard>
            <form className="cf-stack" onSubmit={save}>
              <h2 className="cf-section-heading">Add a budget alert</h2>
              <CfTextInput label="Alert name" name="name" required value={name} onInput={(event) => setName(event.currentTarget.value)} />
              <CfSelect
                label="Team"
                name="team"
                placeholder="Select a team"
                required
                options={TEAMS}
                value={team}
                onChange={(event) => setTeam(event.currentTarget.value)}
              />
              <CfCheckbox label="Email the project owners" name="email" checked={email} onChange={(event) => setEmail(event.currentTarget.checked)} />
              <div className="cf-cluster">
                <CfButton type="submit">Save alert</CfButton>
                <CfButton variant="secondary" onClick={() => setAsking(true)}>
                  Delete all alerts
                </CfButton>
              </div>
            </form>
          </CfCard>
          {saved !== '' && <CfCallout variant="alert-saved">{saved}</CfCallout>}
        </div>
      </main>
      <CfModalDialog heading="Delete all alerts?" open={asking} onCfClose={() => setAsking(false)}>
        <p className="cf-body-text">This removes the budget alerts of every team.</p>
        <CfButton slot="footer" variant="tertiary" onClick={() => setAsking(false)}>
          Cancel
        </CfButton>
        <CfButton slot="footer" variant="warning" onClick={remove}>
          Delete alerts
        </CfButton>
      </CfModalDialog>
    </>
  );
}

const mount = document.getElementById('app');
if (mount === null) {
  throw new Error('The page has no element with the id app.');
}
createRoot(mount).render(<App />);
