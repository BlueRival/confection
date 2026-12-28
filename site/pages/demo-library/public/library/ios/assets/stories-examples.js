import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,__namedExportsOrder:()=>a,default:()=>te}),te,i,a;function o(){return(o=e((()=>{n(),te={render:r,title:`Examples/Architecture sheet`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A drawing of a system for a review, with everything a reader needs beside it. It is a [`diagram-canvas`](?path=/docs/components-diagram-diagram-canvas--docs) over a numbered list and a list of open points, closed by a [`drawing-title-block`](?path=/docs/components-diagram-drawing-title-block--docs). The numbers in the list are the steps on the connectors."}},confection:{guidance:``,components:{},events:[]}}},i={name:`A booking system in review`,args:{innerHTML:`<div class="cf-stack">
  <cf-diagram-canvas label="Staff reach the booking service over a VPN, and every booking is copied to the data warehouse">
    <cf-diagram-group label="Office network" border="dashed">
      <cf-diagram-node
        id="sheet-staff"
        shape="stack"
        label="Booking staff"
        icon="users"
      ></cf-diagram-node>
    </cf-diagram-group>
    <cf-diagram-group
      label="Service network"
      detail="Run by the platform team"
      border="dashed"
    >
      <cf-diagram-node id="sheet-gateway" label="VPN gateway" icon="shield"></cf-diagram-node>
      <cf-diagram-group label="Project: booking" color="1">
        <cf-diagram-node
          id="sheet-app"
          label="Booking service"
          icon="server"
          badge="New"
        ></cf-diagram-node>
        <cf-diagram-node
          id="sheet-data"
          shape="cylinder"
          label="Bookings"
          detail="Database"
        ></cf-diagram-node>
        <cf-diagram-node
          id="sheet-copy"
          shape="cylinder"
          label="Data warehouse"
          detail="Reports"
        ></cf-diagram-node>
      </cf-diagram-group>
    </cf-diagram-group>
    <cf-connector from="sheet-staff" to="sheet-gateway" step="1" arrows="both"></cf-connector>
    <cf-connector from="sheet-gateway" to="sheet-app" step="2" arrows="both"></cf-connector>
    <cf-connector from="sheet-app" to="sheet-data" step="3" arrows="both"></cf-connector>
    <cf-connector from="sheet-app" to="sheet-copy" step="4" line="dashed"></cf-connector>
  </cf-diagram-canvas>
  <div class="cf-grid">
    <section aria-label="Flow">
      <ol>
        <li>Staff connect from the office network.</li>
        <li>The gateway sends the request to the booking service.</li>
        <li>The service reads and writes the bookings.</li>
        <li>Each new booking is copied to the data warehouse.</li>
      </ol>
    </section>
    <section aria-label="Open points">
      <ul>
        <li>Who approves access to the data warehouse?</li>
        <li>The gateway has one tunnel until the second line is ready.</li>
      </ul>
    </section>
  </div>
  <div class="cf-drawing-title-block">
    <div class="cf-drawing-title-block__header">
      <h2 class="cf-drawing-title-block__title">
        Booking system, network and data
      </h2>
    </div>
    <dl class="cf-drawing-title-block__fields">
      <div class="cf-drawing-title-block__field">
        <dt class="cf-drawing-title-block__field-label">Project</dt>
        <dd class="cf-drawing-title-block__field-value">Booking</dd>
      </div>
      <div class="cf-drawing-title-block__field">
        <dt class="cf-drawing-title-block__field-label">Status</dt>
        <dd class="cf-drawing-title-block__field-value">In review</dd>
      </div>
      <div class="cf-drawing-title-block__field">
        <dt class="cf-drawing-title-block__field-label">Date</dt>
        <dd class="cf-drawing-title-block__field-value">October 28, 2026</dd>
      </div>
      <div class="cf-drawing-title-block__field">
        <dt class="cf-drawing-title-block__field-label">Owner</dt>
        <dd class="cf-drawing-title-block__field-value">Platform team</dd>
      </div>
      <div class="cf-drawing-title-block__field">
        <dt class="cf-drawing-title-block__field-label">Version</dt>
        <dd class="cf-drawing-title-block__field-value">0.3.0</dd>
      </div>
      <div class="cf-drawing-title-block__field">
        <dt class="cf-drawing-title-block__field-label">Sheet</dt>
        <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
      </div>
    </dl>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},a=[`Sample1`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "A booking system in review",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <cf-diagram-canvas label=\\"Staff reach the booking service over a VPN, and every booking is copied to the data warehouse\\">\\n    <cf-diagram-group label=\\"Office network\\" border=\\"dashed\\">\\n      <cf-diagram-node\\n        id=\\"sheet-staff\\"\\n        shape=\\"stack\\"\\n        label=\\"Booking staff\\"\\n        icon=\\"users\\"\\n      ></cf-diagram-node>\\n    </cf-diagram-group>\\n    <cf-diagram-group\\n      label=\\"Service network\\"\\n      detail=\\"Run by the platform team\\"\\n      border=\\"dashed\\"\\n    >\\n      <cf-diagram-node id=\\"sheet-gateway\\" label=\\"VPN gateway\\" icon=\\"shield\\"></cf-diagram-node>\\n      <cf-diagram-group label=\\"Project: booking\\" color=\\"1\\">\\n        <cf-diagram-node\\n          id=\\"sheet-app\\"\\n          label=\\"Booking service\\"\\n          icon=\\"server\\"\\n          badge=\\"New\\"\\n        ></cf-diagram-node>\\n        <cf-diagram-node\\n          id=\\"sheet-data\\"\\n          shape=\\"cylinder\\"\\n          label=\\"Bookings\\"\\n          detail=\\"Database\\"\\n        ></cf-diagram-node>\\n        <cf-diagram-node\\n          id=\\"sheet-copy\\"\\n          shape=\\"cylinder\\"\\n          label=\\"Data warehouse\\"\\n          detail=\\"Reports\\"\\n        ></cf-diagram-node>\\n      </cf-diagram-group>\\n    </cf-diagram-group>\\n    <cf-connector from=\\"sheet-staff\\" to=\\"sheet-gateway\\" step=\\"1\\" arrows=\\"both\\"></cf-connector>\\n    <cf-connector from=\\"sheet-gateway\\" to=\\"sheet-app\\" step=\\"2\\" arrows=\\"both\\"></cf-connector>\\n    <cf-connector from=\\"sheet-app\\" to=\\"sheet-data\\" step=\\"3\\" arrows=\\"both\\"></cf-connector>\\n    <cf-connector from=\\"sheet-app\\" to=\\"sheet-copy\\" step=\\"4\\" line=\\"dashed\\"></cf-connector>\\n  </cf-diagram-canvas>\\n  <div class=\\"cf-grid\\">\\n    <section aria-label=\\"Flow\\">\\n      <ol>\\n        <li>Staff connect from the office network.</li>\\n        <li>The gateway sends the request to the booking service.</li>\\n        <li>The service reads and writes the bookings.</li>\\n        <li>Each new booking is copied to the data warehouse.</li>\\n      </ol>\\n    </section>\\n    <section aria-label=\\"Open points\\">\\n      <ul>\\n        <li>Who approves access to the data warehouse?</li>\\n        <li>The gateway has one tunnel until the second line is ready.</li>\\n      </ul>\\n    </section>\\n  </div>\\n  <div class=\\"cf-drawing-title-block\\">\\n    <div class=\\"cf-drawing-title-block__header\\">\\n      <h2 class=\\"cf-drawing-title-block__title\\">\\n        Booking system, network and data\\n      </h2>\\n    </div>\\n    <dl class=\\"cf-drawing-title-block__fields\\">\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">Booking</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">In review</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">October 28, 2026</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">0.3.0</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n      </div>\\n    </dl>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...i.parameters?.docs?.source}}}})))()}var ne=t({Sample1:()=>s,Sample2:()=>c,__namedExportsOrder:()=>l,default:()=>re}),re,s,c,l;function u(){return(u=e((()=>{n(),re={render:r,title:`Examples/Decision request`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"One decision that a named person makes by a date: the question, the facts, the options in a [`table`](?path=/docs/components-data-display-table--docs), and the recommendation. It is a [`card`](?path=/docs/components-cards-card--docs) with an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), a [`heading`](?path=/docs/components-content-heading--docs) and a [`key-value-list`](?path=/docs/components-content-key-value-list--docs)."}},confection:{guidance:``,components:{},events:[]}}},s={name:`Full decision request`,args:{innerHTML:`<cf-card>
  <section class="cf-stack" aria-labelledby="decision-question-full">
    <p class="cf-eyebrow-label">Decision needed</p>
    <h2 class="cf-heading cf-heading--headline-md" id="decision-question-full">
      Do you approve a 12-month virtual machine commitment of $18,500 per month?
    </h2>
    <cf-key-value-list>
      <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
      <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
      <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
    </cf-key-value-list>
    <p class="cf-paragraph">
      The current discount price ends on November 30, 2026. The 41 workloads in
      scope cost $70,750 at on-demand prices in the third quarter.
    </p>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Options for the virtual machine commitment
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Option</th>
            <th scope="col" class="cf-table__header-cell">What happens</th>
            <th scope="col" class="cf-table__header-cell">Cost</th>
            <th scope="col" class="cf-table__header-cell">Risk</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Recommended: A. Commit for 12 months
            </th>
            <td class="cf-table__cell">
              The office buys 12 months of capacity at $18,500 per month
            </td>
            <td class="cf-table__cell">
              $222,000 over 12 months, saves about $61,000
            </td>
            <td class="cf-table__cell">
              Low. The 41 workloads have run for more than 12 months
            </td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              B. Commit for 36 months
            </th>
            <td class="cf-table__cell">
              The office buys 36 months at $15,000 per month
            </td>
            <td class="cf-table__cell">
              $540,000 over 36 months, saves about $309,000
            </td>
            <td class="cf-table__cell">Medium. 6 workloads move in 2027</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              C. Do nothing
            </th>
            <td class="cf-table__cell">The office pays on-demand prices</td>
            <td class="cf-table__cell">$0 committed</td>
            <td class="cf-table__cell">
              Low. Costs stay about $61,000 higher per year
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-paragraph">
      The platform team recommends option A, because it saves about $61,000 and
      carries the lowest risk.
    </p>
    <p class="cf-paragraph">
      If no decision is made by November 20, 2026, the office pays on-demand
      prices.
    </p>
  </section>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c={name:`Decision request with approval line`,args:{innerHTML:`<cf-card>
  <section class="cf-stack" aria-labelledby="decision-question-approval">
    <p class="cf-eyebrow-label">Decision needed</p>
    <h2
      class="cf-heading cf-heading--headline-md"
      id="decision-question-approval"
    >
      Do you approve a 12-month virtual machine commitment of $18,500 per month?
    </h2>
    <cf-key-value-list>
      <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
      <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
      <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
    </cf-key-value-list>
    <p class="cf-paragraph">
      The current discount price ends on November 30, 2026. The 41 workloads in
      scope cost $70,750 at on-demand prices in the third quarter.
    </p>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Options for the virtual machine commitment
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Option</th>
            <th scope="col" class="cf-table__header-cell">What happens</th>
            <th scope="col" class="cf-table__header-cell">Cost</th>
            <th scope="col" class="cf-table__header-cell">Risk</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Recommended: A. Commit for 12 months
            </th>
            <td class="cf-table__cell">
              The office buys 12 months of capacity at $18,500 per month
            </td>
            <td class="cf-table__cell">
              $222,000 over 12 months, saves about $61,000
            </td>
            <td class="cf-table__cell">
              Low. The 41 workloads have run for more than 12 months
            </td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              B. Commit for 36 months
            </th>
            <td class="cf-table__cell">
              The office buys 36 months at $15,000 per month
            </td>
            <td class="cf-table__cell">
              $540,000 over 36 months, saves about $309,000
            </td>
            <td class="cf-table__cell">Medium. 6 workloads move in 2027</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              C. Do nothing
            </th>
            <td class="cf-table__cell">The office pays on-demand prices</td>
            <td class="cf-table__cell">$0 committed</td>
            <td class="cf-table__cell">
              Low. Costs stay about $61,000 higher per year
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-paragraph">
      The platform team recommends option A, because it saves about $61,000 and
      carries the lowest risk.
    </p>
    <p class="cf-paragraph">
      If no decision is made by November 20, 2026, the office pays on-demand
      prices.
    </p>
    <div class="cf-grid cf-grid--cols-4">
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Decision (Approve / Decline)</p>
      </div>
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Name</p>
      </div>
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Title</p>
      </div>
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Date</p>
      </div>
    </div>
  </section>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l=[`Sample1`,`Sample2`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Full decision request",
  "args": {
    "innerHTML": "<cf-card>\\n  <section class=\\"cf-stack\\" aria-labelledby=\\"decision-question-full\\">\\n    <p class=\\"cf-eyebrow-label\\">Decision needed</p>\\n    <h2 class=\\"cf-heading cf-heading--headline-md\\" id=\\"decision-question-full\\">\\n      Do you approve a 12-month virtual machine commitment of $18,500 per month?\\n    </h2>\\n    <cf-key-value-list>\\n      <cf-key-value-list-row label=\\"Decision needed by\\">November 20, 2026</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Decision maker\\">Chief Technology Officer</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Requested by\\">Records office platform team</cf-key-value-list-row>\\n    </cf-key-value-list>\\n    <p class=\\"cf-paragraph\\">\\n      The current discount price ends on November 30, 2026. The 41 workloads in\\n      scope cost $70,750 at on-demand prices in the third quarter.\\n    </p>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Options for the virtual machine commitment\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Option</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">What happens</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Cost</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Risk</th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Recommended: A. Commit for 12 months\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              The office buys 12 months of capacity at $18,500 per month\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              $222,000 over 12 months, saves about $61,000\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              Low. The 41 workloads have run for more than 12 months\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              B. Commit for 36 months\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              The office buys 36 months at $15,000 per month\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              $540,000 over 36 months, saves about $309,000\\n            </td>\\n            <td class=\\"cf-table__cell\\">Medium. 6 workloads move in 2027</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              C. Do nothing\\n            </th>\\n            <td class=\\"cf-table__cell\\">The office pays on-demand prices</td>\\n            <td class=\\"cf-table__cell\\">$0 committed</td>\\n            <td class=\\"cf-table__cell\\">\\n              Low. Costs stay about $61,000 higher per year\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <p class=\\"cf-paragraph\\">\\n      The platform team recommends option A, because it saves about $61,000 and\\n      carries the lowest risk.\\n    </p>\\n    <p class=\\"cf-paragraph\\">\\n      If no decision is made by November 20, 2026, the office pays on-demand\\n      prices.\\n    </p>\\n  </section>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Decision request with approval line",
  "args": {
    "innerHTML": "<cf-card>\\n  <section class=\\"cf-stack\\" aria-labelledby=\\"decision-question-approval\\">\\n    <p class=\\"cf-eyebrow-label\\">Decision needed</p>\\n    <h2\\n      class=\\"cf-heading cf-heading--headline-md\\"\\n      id=\\"decision-question-approval\\"\\n    >\\n      Do you approve a 12-month virtual machine commitment of $18,500 per month?\\n    </h2>\\n    <cf-key-value-list>\\n      <cf-key-value-list-row label=\\"Decision needed by\\">November 20, 2026</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Decision maker\\">Chief Technology Officer</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Requested by\\">Records office platform team</cf-key-value-list-row>\\n    </cf-key-value-list>\\n    <p class=\\"cf-paragraph\\">\\n      The current discount price ends on November 30, 2026. The 41 workloads in\\n      scope cost $70,750 at on-demand prices in the third quarter.\\n    </p>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Options for the virtual machine commitment\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Option</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">What happens</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Cost</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Risk</th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Recommended: A. Commit for 12 months\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              The office buys 12 months of capacity at $18,500 per month\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              $222,000 over 12 months, saves about $61,000\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              Low. The 41 workloads have run for more than 12 months\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              B. Commit for 36 months\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              The office buys 36 months at $15,000 per month\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              $540,000 over 36 months, saves about $309,000\\n            </td>\\n            <td class=\\"cf-table__cell\\">Medium. 6 workloads move in 2027</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              C. Do nothing\\n            </th>\\n            <td class=\\"cf-table__cell\\">The office pays on-demand prices</td>\\n            <td class=\\"cf-table__cell\\">$0 committed</td>\\n            <td class=\\"cf-table__cell\\">\\n              Low. Costs stay about $61,000 higher per year\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <p class=\\"cf-paragraph\\">\\n      The platform team recommends option A, because it saves about $61,000 and\\n      carries the lowest risk.\\n    </p>\\n    <p class=\\"cf-paragraph\\">\\n      If no decision is made by November 20, 2026, the office pays on-demand\\n      prices.\\n    </p>\\n    <div class=\\"cf-grid cf-grid--cols-4\\">\\n      <div class=\\"cf-stack cf-stack--tight\\">\\n        <hr class=\\"cf-divider cf-divider--strong\\" />\\n        <p class=\\"cf-caption-text\\">Decision (Approve / Decline)</p>\\n      </div>\\n      <div class=\\"cf-stack cf-stack--tight\\">\\n        <hr class=\\"cf-divider cf-divider--strong\\" />\\n        <p class=\\"cf-caption-text\\">Name</p>\\n      </div>\\n      <div class=\\"cf-stack cf-stack--tight\\">\\n        <hr class=\\"cf-divider cf-divider--strong\\" />\\n        <p class=\\"cf-caption-text\\">Title</p>\\n      </div>\\n      <div class=\\"cf-stack cf-stack--tight\\">\\n        <hr class=\\"cf-divider cf-divider--strong\\" />\\n        <p class=\\"cf-caption-text\\">Date</p>\\n      </div>\\n    </div>\\n  </section>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var ie=t({Sample1:()=>f,Sample2:()=>p,__namedExportsOrder:()=>m,default:()=>d}),d,f,p,m;function h(){return(h=e((()=>{n(),d={render:r,title:`Examples/Document title block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The title of a document with the office, a subtitle and the facts of the document. It is a [`stack`](?path=/docs/components-layout-primitives-stack--docs) with a brand [`divider`](?path=/docs/components-content-divider--docs) at its top, an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), a [`heading`](?path=/docs/components-content-heading--docs) and a [`key-value-list`](?path=/docs/components-content-key-value-list--docs)."}},confection:{guidance:``,components:{},events:[]}}},f={name:`Title block with all facts`,args:{innerHTML:`<header class="cf-stack">
  <hr class="cf-divider cf-divider--brand cf-divider--thick" />
  <p class="cf-eyebrow-label">Records office</p>
  <h1 class="cf-heading cf-heading--display-sm">
    Cloud landing zone assessment
  </h1>
  <p class="cf-lead-paragraph">
    Network, logging, and identity settings for 19 department workloads.
  </p>
  <cf-key-value-list variant="inline">
    <cf-key-value-list-row label="Date">October 28, 2026</cf-key-value-list-row>
    <cf-key-value-list-row label="Version">1.2</cf-key-value-list-row>
    <cf-key-value-list-row label="Classification">Internal</cf-key-value-list-row>
    <cf-key-value-list-row label="Prepared by">Platform team</cf-key-value-list-row>
  </cf-key-value-list>
</header>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},p={name:`Title block with the title only`,args:{innerHTML:`<header class="cf-stack">
  <hr class="cf-divider cf-divider--brand cf-divider--thick" />
  <h1 class="cf-heading cf-heading--display-sm">Annual security report</h1>
</header>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m=[`Sample1`,`Sample2`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Title block with all facts",
  "args": {
    "innerHTML": "<header class=\\"cf-stack\\">\\n  <hr class=\\"cf-divider cf-divider--brand cf-divider--thick\\" />\\n  <p class=\\"cf-eyebrow-label\\">Records office</p>\\n  <h1 class=\\"cf-heading cf-heading--display-sm\\">\\n    Cloud landing zone assessment\\n  </h1>\\n  <p class=\\"cf-lead-paragraph\\">\\n    Network, logging, and identity settings for 19 department workloads.\\n  </p>\\n  <cf-key-value-list variant=\\"inline\\">\\n    <cf-key-value-list-row label=\\"Date\\">October 28, 2026</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Version\\">1.2</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Classification\\">Internal</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Prepared by\\">Platform team</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</header>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Title block with the title only",
  "args": {
    "innerHTML": "<header class=\\"cf-stack\\">\\n  <hr class=\\"cf-divider cf-divider--brand cf-divider--thick\\" />\\n  <h1 class=\\"cf-heading cf-heading--display-sm\\">Annual security report</h1>\\n</header>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...p.parameters?.docs?.source}}}})))()}var ae=t({Sample1:()=>_,Sample2:()=>v,__namedExportsOrder:()=>oe,default:()=>g}),g,_,v,oe;function se(){return(se=e((()=>{n(),g={render:r,title:`Examples/Executive summary`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The page of a report that a reader with one minute reads: the conclusion, the figures, the main points, and the decision that is asked. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`heading`](?path=/docs/components-content-heading--docs), [`stat-block`](?path=/docs/components-data-display-stat-block--docs) figures and an [`unordered-list`](?path=/docs/components-content-unordered-list--docs)."}},confection:{guidance:``,components:{},events:[]}}},_={name:`Summary with a decision request`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Page 3 of 26">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Quarterly platform report
        </p>
        <p class="cf-running-header-and-footer__end">Executive summary</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <section class="cf-stack" aria-labelledby="exec-summary-decision">
        <h1
          class="cf-heading cf-heading--headline-lg"
          id="exec-summary-decision"
        >
          Executive summary
        </h1>
        <p class="cf-lead-paragraph">
          Platform spend was $1,284,600 in the third quarter of 2026, which is
          8.0 percent more than the second quarter and $34,600 under the
          approved budget. The platform team asks the Chief Technology Officer
          to decide by November 20, 2026 whether to commit to 12 months of
          virtual machine capacity.
        </p>
        <section class="cf-document-page__figures" aria-label="Key figures">
          <p class="cf-document-page__figures-period">
            Third quarter of 2026, compared with earlier periods
          </p>
          <ul class="cf-document-page__figure-list" role="list">
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Total spend</p>
                <p class="cf-stat-block__value">$1.28M</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                  of </span>8.0
                  percent</span><span class="cf-stat-block__context">since Q2
                  2026</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Under budget</p>
                <p class="cf-stat-block__value">$34.6K</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>Of
                  $1.32M</span><span class="cf-stat-block__context">approved</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Open findings</p>
                <p class="cf-stat-block__value">154</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                  of </span>2</span><span class="cf-stat-block__context">since
                  September</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Critical findings</p>
                <p class="cf-stat-block__value">3</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                  of </span>2</span><span class="cf-stat-block__context">since
                  September</span>
                </p>
              </div>
            </li>
          </ul>
        </section>
        <ul class="cf-unordered-list">
          <li>
            The Water utility grew fastest, up 32.5 percent to $189,400, because
            2 billing systems moved to the platform (Section 3).
          </li>
          <li>
            Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day
            target (Section 4).
          </li>
          <li>
            Four actions close 2 Critical and 10 High findings by January 15,
            2027 (Section 5).
          </li>
        </ul>
        <cf-card>
          <section class="cf-stack" aria-labelledby="decision-question-short">
            <p class="cf-eyebrow-label">Decision needed</p>
            <h2
              class="cf-heading cf-heading--headline-md"
              id="decision-question-short"
            >
              Do you approve a 12-month virtual machine commitment of $18,500
              per month?
            </h2>
            <cf-key-value-list>
              <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
              <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
              <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
            </cf-key-value-list>
            <p class="cf-paragraph">
              The platform team recommends option A, because it saves about
              $61,000 and carries the lowest risk.
            </p>
          </section>
        </cf-card>
        <p class="cf-caption-text">
          Prepared by the Records office platform team, October 30, 2026.
          Detail: Sections 1 to 6.
        </p>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">3</span><span> of
            </span><span class="cf-page-number__total">26</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},v={name:`Summary with a warning`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Page 3 of 26">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Quarterly platform report
        </p>
        <p class="cf-running-header-and-footer__end">Executive summary</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <section class="cf-stack" aria-labelledby="exec-summary-status">
        <h1 class="cf-heading cf-heading--headline-lg" id="exec-summary-status">
          Executive summary
        </h1>
        <p class="cf-lead-paragraph">
          Platform spend was $1,284,600 in the third quarter of 2026, which is
          8.0 percent more than the second quarter and $34,600 under the
          approved budget. The platform team asks the Chief Technology Officer
          to decide by November 20, 2026 whether to commit to 12 months of
          virtual machine capacity.
        </p>
        <section class="cf-document-page__figures" aria-label="Key figures">
          <p class="cf-document-page__figures-period">
            Third quarter of 2026, compared with earlier periods
          </p>
          <ul class="cf-document-page__figure-list" role="list">
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Total spend</p>
                <p class="cf-stat-block__value">$1.28M</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                  of </span>8.0
                  percent</span><span class="cf-stat-block__context">since Q2
                  2026</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Under budget</p>
                <p class="cf-stat-block__value">$34.6K</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>Of
                  $1.32M</span><span class="cf-stat-block__context">approved</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Open findings</p>
                <p class="cf-stat-block__value">154</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                  of </span>2</span><span class="cf-stat-block__context">since
                  September</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Critical findings</p>
                <p class="cf-stat-block__value">3</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                  of </span>2</span><span class="cf-stat-block__context">since
                  September</span>
                </p>
              </div>
            </li>
          </ul>
        </section>
        <ul class="cf-unordered-list">
          <li>
            The Water utility grew fastest, up 32.5 percent to $189,400, because
            2 billing systems moved to the platform (Section 3).
          </li>
          <li>
            Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day
            target (Section 4).
          </li>
          <li>
            Four actions close 2 Critical and 10 High findings by January 15,
            2027 (Section 5).
          </li>
        </ul>
        <div class="cf-callout cf-warning-callout" role="note">
          <svg
            class="cf-callout__icon"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            ></circle>
            <path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path>
          </svg>
          <div class="cf-callout__content">
            <p class="cf-callout__title">
              The virtual machine discount ends on November 30, 2026
            </p>
            <div class="cf-callout__body">
              <p>
                A decision by November 20, 2026 keeps the price. Section 6
                states the options.
              </p>
            </div>
          </div>
        </div>
        <p class="cf-caption-text">
          Prepared by the Records office platform team, October 30, 2026.
          Detail: Sections 1 to 6.
        </p>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">3</span><span> of
            </span><span class="cf-page-number__total">26</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},oe=[`Sample1`,`Sample2`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Summary with a decision request",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Page 3 of 26\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Quarterly platform report\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Executive summary</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <section class=\\"cf-stack\\" aria-labelledby=\\"exec-summary-decision\\">\\n        <h1\\n          class=\\"cf-heading cf-heading--headline-lg\\"\\n          id=\\"exec-summary-decision\\"\\n        >\\n          Executive summary\\n        </h1>\\n        <p class=\\"cf-lead-paragraph\\">\\n          Platform spend was $1,284,600 in the third quarter of 2026, which is\\n          8.0 percent more than the second quarter and $34,600 under the\\n          approved budget. The platform team asks the Chief Technology Officer\\n          to decide by November 20, 2026 whether to commit to 12 months of\\n          virtual machine capacity.\\n        </p>\\n        <section class=\\"cf-document-page__figures\\" aria-label=\\"Key figures\\">\\n          <p class=\\"cf-document-page__figures-period\\">\\n            Third quarter of 2026, compared with earlier periods\\n          </p>\\n          <ul class=\\"cf-document-page__figure-list\\" role=\\"list\\">\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Total spend</p>\\n                <p class=\\"cf-stat-block__value\\">$1.28M</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                  of </span>8.0\\n                  percent</span><span class=\\"cf-stat-block__context\\">since Q2\\n                  2026</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Under budget</p>\\n                <p class=\\"cf-stat-block__value\\">$34.6K</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--none\\"><span class=\\"cf-visually-hidden-text\\"></span>Of\\n                  $1.32M</span><span class=\\"cf-stat-block__context\\">approved</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Open findings</p>\\n                <p class=\\"cf-stat-block__value\\">154</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                  of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n                  September</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Critical findings</p>\\n                <p class=\\"cf-stat-block__value\\">3</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive\\"><span class=\\"cf-visually-hidden-text\\">Decrease\\n                  of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n                  September</span>\\n                </p>\\n              </div>\\n            </li>\\n          </ul>\\n        </section>\\n        <ul class=\\"cf-unordered-list\\">\\n          <li>\\n            The Water utility grew fastest, up 32.5 percent to $189,400, because\\n            2 billing systems moved to the platform (Section 3).\\n          </li>\\n          <li>\\n            Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day\\n            target (Section 4).\\n          </li>\\n          <li>\\n            Four actions close 2 Critical and 10 High findings by January 15,\\n            2027 (Section 5).\\n          </li>\\n        </ul>\\n        <cf-card>\\n          <section class=\\"cf-stack\\" aria-labelledby=\\"decision-question-short\\">\\n            <p class=\\"cf-eyebrow-label\\">Decision needed</p>\\n            <h2\\n              class=\\"cf-heading cf-heading--headline-md\\"\\n              id=\\"decision-question-short\\"\\n            >\\n              Do you approve a 12-month virtual machine commitment of $18,500\\n              per month?\\n            </h2>\\n            <cf-key-value-list>\\n              <cf-key-value-list-row label=\\"Decision needed by\\">November 20, 2026</cf-key-value-list-row>\\n              <cf-key-value-list-row label=\\"Decision maker\\">Chief Technology Officer</cf-key-value-list-row>\\n              <cf-key-value-list-row label=\\"Requested by\\">Records office platform team</cf-key-value-list-row>\\n            </cf-key-value-list>\\n            <p class=\\"cf-paragraph\\">\\n              The platform team recommends option A, because it saves about\\n              $61,000 and carries the lowest risk.\\n            </p>\\n          </section>\\n        </cf-card>\\n        <p class=\\"cf-caption-text\\">\\n          Prepared by the Records office platform team, October 30, 2026.\\n          Detail: Sections 1 to 6.\\n        </p>\\n      </section>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page\\n            </span><span class=\\"cf-page-number__current\\">3</span><span> of\\n            </span><span class=\\"cf-page-number__total\\">26</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Summary with a warning",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Page 3 of 26\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Quarterly platform report\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Executive summary</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <section class=\\"cf-stack\\" aria-labelledby=\\"exec-summary-status\\">\\n        <h1 class=\\"cf-heading cf-heading--headline-lg\\" id=\\"exec-summary-status\\">\\n          Executive summary\\n        </h1>\\n        <p class=\\"cf-lead-paragraph\\">\\n          Platform spend was $1,284,600 in the third quarter of 2026, which is\\n          8.0 percent more than the second quarter and $34,600 under the\\n          approved budget. The platform team asks the Chief Technology Officer\\n          to decide by November 20, 2026 whether to commit to 12 months of\\n          virtual machine capacity.\\n        </p>\\n        <section class=\\"cf-document-page__figures\\" aria-label=\\"Key figures\\">\\n          <p class=\\"cf-document-page__figures-period\\">\\n            Third quarter of 2026, compared with earlier periods\\n          </p>\\n          <ul class=\\"cf-document-page__figure-list\\" role=\\"list\\">\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Total spend</p>\\n                <p class=\\"cf-stat-block__value\\">$1.28M</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                  of </span>8.0\\n                  percent</span><span class=\\"cf-stat-block__context\\">since Q2\\n                  2026</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Under budget</p>\\n                <p class=\\"cf-stat-block__value\\">$34.6K</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--none\\"><span class=\\"cf-visually-hidden-text\\"></span>Of\\n                  $1.32M</span><span class=\\"cf-stat-block__context\\">approved</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Open findings</p>\\n                <p class=\\"cf-stat-block__value\\">154</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                  of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n                  September</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Critical findings</p>\\n                <p class=\\"cf-stat-block__value\\">3</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive\\"><span class=\\"cf-visually-hidden-text\\">Decrease\\n                  of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n                  September</span>\\n                </p>\\n              </div>\\n            </li>\\n          </ul>\\n        </section>\\n        <ul class=\\"cf-unordered-list\\">\\n          <li>\\n            The Water utility grew fastest, up 32.5 percent to $189,400, because\\n            2 billing systems moved to the platform (Section 3).\\n          </li>\\n          <li>\\n            Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day\\n            target (Section 4).\\n          </li>\\n          <li>\\n            Four actions close 2 Critical and 10 High findings by January 15,\\n            2027 (Section 5).\\n          </li>\\n        </ul>\\n        <div class=\\"cf-callout cf-warning-callout\\" role=\\"note\\">\\n          <svg\\n            class=\\"cf-callout__icon\\"\\n            viewBox=\\"0 0 24 24\\"\\n            width=\\"24\\"\\n            height=\\"24\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <circle\\n              cx=\\"12\\"\\n              cy=\\"12\\"\\n              r=\\"9\\"\\n              fill=\\"none\\"\\n              stroke=\\"currentColor\\"\\n              stroke-width=\\"2\\"\\n            ></circle>\\n            <path d=\\"M12 7v6M12 16v1\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"></path>\\n          </svg>\\n          <div class=\\"cf-callout__content\\">\\n            <p class=\\"cf-callout__title\\">\\n              The virtual machine discount ends on November 30, 2026\\n            </p>\\n            <div class=\\"cf-callout__body\\">\\n              <p>\\n                A decision by November 20, 2026 keeps the price. Section 6\\n                states the options.\\n              </p>\\n            </div>\\n          </div>\\n        </div>\\n        <p class=\\"cf-caption-text\\">\\n          Prepared by the Records office platform team, October 30, 2026.\\n          Detail: Sections 1 to 6.\\n        </p>\\n      </section>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page\\n            </span><span class=\\"cf-page-number__current\\">3</span><span> of\\n            </span><span class=\\"cf-page-number__total\\">26</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}var ce=t({Sample1:()=>y,Sample2:()=>b,__namedExportsOrder:()=>ue,default:()=>le}),le,y,b,ue;function de(){return(de=e((()=>{n(),le={render:r,title:`Examples/Findings summary`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"Open findings by severity, with the total, the change and what is late. It is a [`stat-block`](?path=/docs/components-data-display-stat-block--docs), a [`table`](?path=/docs/components-data-display-table--docs) with a [`severity-swatch`](?path=/docs/components-status-severity-swatch--docs) in each row, and a [`callout`](?path=/docs/components-callouts-callout--docs) for the most urgent finding."}},confection:{guidance:``,components:{},events:[]}}},y={name:`Severity table only`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack">
    <p class="cf-caption-text">
      Security findings export, 212 projects in 4 departments, October 1 to
      October 28, 2026. Export read 2026-10-28 06:00 UTC.
    </p>
    <div class="cf-stat-block">
      <p class="cf-stat-block__label">Open findings, October 28, 2026</p>
      <p class="cf-stat-block__value">154</p>
      <p class="cf-stat-block__footer">
        <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
        of </span>2</span><span class="cf-stat-block__context">since
        September</span>
      </p>
    </div>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Open findings by severity, October 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Severity</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Findings
            </th>
            <th scope="col" class="cf-table__header-cell">
              Change since September
            </th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Overdue
            </th>
            <th scope="col" class="cf-table__header-cell">Fix target</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">3</td>
            <td class="cf-table__cell">down 2</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>1</strong>
            </td>
            <td class="cf-table__cell">7 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--high">
                High
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">14</td>
            <td class="cf-table__cell">down 5</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>4</strong>
            </td>
            <td class="cf-table__cell">30 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--medium">
                Medium
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">41</td>
            <td class="cf-table__cell">up 3</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>6</strong>
            </td>
            <td class="cf-table__cell">90 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--low">
                Low
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">96</td>
            <td class="cf-table__cell">up 6</td>
            <td class="cf-table__cell cf-numeric-cell">0</td>
            <td class="cf-table__cell">180 days</td>
          </tr>
        </tbody>
        <tfoot class="cf-table__foot">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Total
            </th>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              154
            </td>
            <td class="cf-table__cell">up 2</td>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              11
            </td>
            <td class="cf-table__cell"></td>
          </tr>
        </tfoot>
      </table>
    </div>
    <div class="cf-callout cf-error-callout" role="note">
      <svg
        class="cf-callout__icon"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        ></circle>
        <path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path>
      </svg>
      <div class="cf-callout__content">
        <p class="cf-callout__title">
          1 Critical finding is past its 7-day fix target
        </p>
        <div class="cf-callout__body">
          <p>
            The public storage bucket in parks-portal-prod has been open for 21
            days. The Parks department project owner group fixes it.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},b={name:`Severity table with top findings`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack">
    <p class="cf-caption-text">
      Security findings export, 212 projects in 4 departments, October 1 to
      October 28, 2026. Export read 2026-10-28 06:00 UTC.
    </p>
    <div class="cf-stat-block">
      <p class="cf-stat-block__label">Open findings, October 28, 2026</p>
      <p class="cf-stat-block__value">154</p>
      <p class="cf-stat-block__footer">
        <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
        of </span>2</span><span class="cf-stat-block__context">since
        September</span>
      </p>
    </div>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Open findings by severity, October 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Severity</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Findings
            </th>
            <th scope="col" class="cf-table__header-cell">
              Change since September
            </th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Overdue
            </th>
            <th scope="col" class="cf-table__header-cell">Fix target</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">3</td>
            <td class="cf-table__cell">down 2</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>1</strong>
            </td>
            <td class="cf-table__cell">7 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--high">
                High
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">14</td>
            <td class="cf-table__cell">down 5</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>4</strong>
            </td>
            <td class="cf-table__cell">30 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--medium">
                Medium
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">41</td>
            <td class="cf-table__cell">up 3</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>6</strong>
            </td>
            <td class="cf-table__cell">90 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--low">
                Low
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">96</td>
            <td class="cf-table__cell">up 6</td>
            <td class="cf-table__cell cf-numeric-cell">0</td>
            <td class="cf-table__cell">180 days</td>
          </tr>
        </tbody>
        <tfoot class="cf-table__foot">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Total
            </th>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              154
            </td>
            <td class="cf-table__cell">up 2</td>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              11
            </td>
            <td class="cf-table__cell"></td>
          </tr>
        </tfoot>
      </table>
    </div>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Highest findings, October 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">ID</th>
            <th scope="col" class="cf-table__header-cell">Finding</th>
            <th scope="col" class="cf-table__header-cell">Severity</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Age
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-1042
            </th>
            <td class="cf-table__cell">
              Storage bucket allows public
              access<br><span class="cf-caption-text">parks-portal-prod, Parks
              department application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">21 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-1088
            </th>
            <td class="cf-table__cell">
              Firewall rule allows remote desktop from any
              address<br><span class="cf-caption-text">water-billing-prod, Water
              utility application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">5 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-1091
            </th>
            <td class="cf-table__cell">
              Database instance has a public IP
              address<br><span class="cf-caption-text">library-catalog-prod,
              Library district application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">2 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-0931
            </th>
            <td class="cf-table__cell">
              Service account key older than 90
              days<br><span class="cf-caption-text">transit-trip-planner-prod,
              Transit agency application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--high">
                High
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">64 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-0987
            </th>
            <td class="cf-table__cell">
              Data access audit logs are
              off<br><span class="cf-caption-text">water-meters-prod, Water
              utility application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--high">
                High
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">41 days</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="cf-callout cf-error-callout" role="note">
      <svg
        class="cf-callout__icon"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        ></circle>
        <path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path>
      </svg>
      <div class="cf-callout__content">
        <p class="cf-callout__title">
          1 Critical finding is past its 7-day fix target
        </p>
        <div class="cf-callout__body">
          <p>
            The public storage bucket in parks-portal-prod has been open for 21
            days. The Parks department project owner group fixes it.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ue=[`Sample1`,`Sample2`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Severity table only",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-stack\\">\\n    <p class=\\"cf-caption-text\\">\\n      Security findings export, 212 projects in 4 departments, October 1 to\\n      October 28, 2026. Export read 2026-10-28 06:00 UTC.\\n    </p>\\n    <div class=\\"cf-stat-block\\">\\n      <p class=\\"cf-stat-block__label\\">Open findings, October 28, 2026</p>\\n      <p class=\\"cf-stat-block__value\\">154</p>\\n      <p class=\\"cf-stat-block__footer\\">\\n        <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n        of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n        September</span>\\n      </p>\\n    </div>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Open findings by severity, October 2026\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Severity</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Findings\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">\\n              Change since September\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Overdue\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Fix target</th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--critical\\">\\n                Critical\\n              </span>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">3</td>\\n            <td class=\\"cf-table__cell\\">down 2</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>1</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">7 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--high\\">\\n                High\\n              </span>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">14</td>\\n            <td class=\\"cf-table__cell\\">down 5</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>4</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">30 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--medium\\">\\n                Medium\\n              </span>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">41</td>\\n            <td class=\\"cf-table__cell\\">up 3</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>6</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">90 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--low\\">\\n                Low\\n              </span>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">96</td>\\n            <td class=\\"cf-table__cell\\">up 6</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">0</td>\\n            <td class=\\"cf-table__cell\\">180 days</td>\\n          </tr>\\n        </tbody>\\n        <tfoot class=\\"cf-table__foot\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Total\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell cf-numeric-cell--total\\">\\n              154\\n            </td>\\n            <td class=\\"cf-table__cell\\">up 2</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell cf-numeric-cell--total\\">\\n              11\\n            </td>\\n            <td class=\\"cf-table__cell\\"></td>\\n          </tr>\\n        </tfoot>\\n      </table>\\n    </div>\\n    <div class=\\"cf-callout cf-error-callout\\" role=\\"note\\">\\n      <svg\\n        class=\\"cf-callout__icon\\"\\n        viewBox=\\"0 0 24 24\\"\\n        width=\\"24\\"\\n        height=\\"24\\"\\n        aria-hidden=\\"true\\"\\n      >\\n        <circle\\n          cx=\\"12\\"\\n          cy=\\"12\\"\\n          r=\\"9\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n        ></circle>\\n        <path d=\\"M12 7v6M12 16v1\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"></path>\\n      </svg>\\n      <div class=\\"cf-callout__content\\">\\n        <p class=\\"cf-callout__title\\">\\n          1 Critical finding is past its 7-day fix target\\n        </p>\\n        <div class=\\"cf-callout__body\\">\\n          <p>\\n            The public storage bucket in parks-portal-prod has been open for 21\\n            days. The Parks department project owner group fixes it.\\n          </p>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Severity table with top findings",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-stack\\">\\n    <p class=\\"cf-caption-text\\">\\n      Security findings export, 212 projects in 4 departments, October 1 to\\n      October 28, 2026. Export read 2026-10-28 06:00 UTC.\\n    </p>\\n    <div class=\\"cf-stat-block\\">\\n      <p class=\\"cf-stat-block__label\\">Open findings, October 28, 2026</p>\\n      <p class=\\"cf-stat-block__value\\">154</p>\\n      <p class=\\"cf-stat-block__footer\\">\\n        <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n        of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n        September</span>\\n      </p>\\n    </div>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Open findings by severity, October 2026\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Severity</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Findings\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">\\n              Change since September\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Overdue\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Fix target</th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--critical\\">\\n                Critical\\n              </span>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">3</td>\\n            <td class=\\"cf-table__cell\\">down 2</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>1</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">7 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--high\\">\\n                High\\n              </span>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">14</td>\\n            <td class=\\"cf-table__cell\\">down 5</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>4</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">30 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--medium\\">\\n                Medium\\n              </span>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">41</td>\\n            <td class=\\"cf-table__cell\\">up 3</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>6</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">90 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--low\\">\\n                Low\\n              </span>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">96</td>\\n            <td class=\\"cf-table__cell\\">up 6</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">0</td>\\n            <td class=\\"cf-table__cell\\">180 days</td>\\n          </tr>\\n        </tbody>\\n        <tfoot class=\\"cf-table__foot\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Total\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell cf-numeric-cell--total\\">\\n              154\\n            </td>\\n            <td class=\\"cf-table__cell\\">up 2</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell cf-numeric-cell--total\\">\\n              11\\n            </td>\\n            <td class=\\"cf-table__cell\\"></td>\\n          </tr>\\n        </tfoot>\\n      </table>\\n    </div>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Highest findings, October 2026\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">ID</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Finding</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Severity</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Age\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-1042\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Storage bucket allows public\\n              access<br><span class=\\"cf-caption-text\\">parks-portal-prod, Parks\\n              department application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--critical\\">\\n                Critical\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">21 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-1088\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Firewall rule allows remote desktop from any\\n              address<br><span class=\\"cf-caption-text\\">water-billing-prod, Water\\n              utility application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--critical\\">\\n                Critical\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">5 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-1091\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Database instance has a public IP\\n              address<br><span class=\\"cf-caption-text\\">library-catalog-prod,\\n              Library district application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--critical\\">\\n                Critical\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">2 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-0931\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Service account key older than 90\\n              days<br><span class=\\"cf-caption-text\\">transit-trip-planner-prod,\\n              Transit agency application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--high\\">\\n                High\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">64 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-0987\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Data access audit logs are\\n              off<br><span class=\\"cf-caption-text\\">water-meters-prod, Water\\n              utility application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <span class=\\"cf-severity-swatch cf-severity-swatch--high\\">\\n                High\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">41 days</td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <div class=\\"cf-callout cf-error-callout\\" role=\\"note\\">\\n      <svg\\n        class=\\"cf-callout__icon\\"\\n        viewBox=\\"0 0 24 24\\"\\n        width=\\"24\\"\\n        height=\\"24\\"\\n        aria-hidden=\\"true\\"\\n      >\\n        <circle\\n          cx=\\"12\\"\\n          cy=\\"12\\"\\n          r=\\"9\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n        ></circle>\\n        <path d=\\"M12 7v6M12 16v1\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"></path>\\n      </svg>\\n      <div class=\\"cf-callout__content\\">\\n        <p class=\\"cf-callout__title\\">\\n          1 Critical finding is past its 7-day fix target\\n        </p>\\n        <div class=\\"cf-callout__body\\">\\n          <p>\\n            The public storage bucket in parks-portal-prod has been open for 21\\n            days. The Parks department project owner group fixes it.\\n          </p>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...b.parameters?.docs?.source}}}})))()}var et=t({Sample1:()=>S,Sample2:()=>C,__namedExportsOrder:()=>w,default:()=>x}),x,S,C,w;function T(){return(T=e((()=>{n(),x={render:r,title:`Examples/Letter document`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A letter with the sender, the address for a window envelope, a subject line and a signature. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs) for the logo and the sender, the [`address-block`](?path=/docs/components-content-address-block--docs), [`paragraph`](?path=/docs/components-content-paragraph--docs) text and the [`signature-block`](?path=/docs/components-document-signature-block--docs)."}},confection:{guidance:``,components:{},events:[]}}},S={name:`Letter for a window envelope`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter, page 1 of 2">
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <address class="cf-address-block cf-address-block--compact">
          <p class="cf-address-block__name">Records office</p>
          <p class="cf-address-block__line">100 Example Avenue</p>
          <p class="cf-address-block__line">Exampleville, CO 80000</p>
          <p class="cf-address-block__line">records.example</p>
        </address>
      </header>
      <p class="cf-paragraph">November 2, 2026</p>
      <address class="cf-address-block cf-address-block--window">
        <p class="cf-address-block__line">Ms. Priya Raman, Director</p>
        <p class="cf-address-block__line">Parks department</p>
        <p class="cf-address-block__line">200 Sample Street</p>
        <p class="cf-address-block__line">Exampleville, CO 80001</p>
      </address>
      <p class="cf-paragraph">
        <strong>
          Re: Migration date for parks-portal-prod, November 14, 2026
        </strong>
      </p>
      <p class="cf-paragraph">Dear Ms. Raman:</p>
      <div class="cf-stack">
        <p class="cf-paragraph">
          The Records office will move the parks portal, the project
          parks-portal-prod, to the new organization on Saturday, November 14,
          2026. The move starts at 6:00 a.m. UTC and ends by 2:00 p.m. UTC.
        </p>
        <p class="cf-paragraph">
          The portal stays available for residents except for a 45-minute window
          between 9:00 a.m. and 10:00 a.m. UTC, when the production database
          moves. During that window the portal shows a maintenance page, and
          permit requests that are in progress resume afterward.
        </p>
        <p class="cf-paragraph">
          The platform team has rehearsed the move in the test environment 3
          times. The last rehearsal finished in 38 minutes and the Parks
          department application team confirmed the results.
        </p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Ms. Priya Raman | November 2, 2026
        </p>
        <p class="cf-running-header-and-footer__end">Page 2</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <div class="cf-stack">
        <p class="cf-paragraph">
          Before November 14, 2026, the department needs to complete 2 tasks.
          Name 1 person on the application team who is on call during the move,
          and tell us by November 9, 2026. Approve the maintenance page text
          that is attached to this letter, by November 11, 2026.
        </p>
        <p class="cf-paragraph">
          If either date cannot be met, the platform team will move the portal
          on November 21, 2026 instead. Send your answer to the Records office
          mailbox, or call 303-555-0142 on weekdays from 8:00 a.m. to 5:00 p.m.
          UTC.
        </p>
      </div>
      <p class="cf-paragraph">Sincerely,</p>
      <div class="cf-signature-block">
        <div class="cf-signature-block__signers">
          <div class="cf-signature-block__signer">
            <div class="cf-signature-block__space" aria-hidden="true"></div>
            <p class="cf-signature-block__name">Maria Torres</p>
            <p class="cf-signature-block__title">Chief Technology Officer</p>
            <p class="cf-signature-block__office">Records office</p>
          </div>
        </div>
      </div>
      <div class="cf-caption-text">
        <p>Enclosure: Maintenance page text</p>
        <p>cc: Chief Information Security Officer</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C={name:`Letter with a digital signature`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter, page 1 of 2">
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <address class="cf-address-block cf-address-block--compact">
          <p class="cf-address-block__name">Records office</p>
          <p class="cf-address-block__line">100 Example Avenue</p>
          <p class="cf-address-block__line">Exampleville, CO 80000</p>
          <p class="cf-address-block__line">records.example</p>
        </address>
      </header>
      <p class="cf-paragraph">November 2, 2026</p>
      <address class="cf-address-block cf-address-block--window">
        <p class="cf-address-block__line">Ms. Priya Raman, Director</p>
        <p class="cf-address-block__line">Parks department</p>
        <p class="cf-address-block__line">200 Sample Street</p>
        <p class="cf-address-block__line">Exampleville, CO 80001</p>
      </address>
      <p class="cf-paragraph">
        <strong>
          Re: Migration date for parks-portal-prod, November 14, 2026
        </strong>
      </p>
      <p class="cf-paragraph">Dear Ms. Raman:</p>
      <div class="cf-stack">
        <p class="cf-paragraph">
          The Records office will move the parks portal, the project
          parks-portal-prod, to the new organization on Saturday, November 14,
          2026. The move starts at 6:00 a.m. UTC and ends by 2:00 p.m. UTC.
        </p>
        <p class="cf-paragraph">
          The portal stays available for residents except for a 45-minute window
          between 9:00 a.m. and 10:00 a.m. UTC, when the production database
          moves. During that window the portal shows a maintenance page, and
          permit requests that are in progress resume afterward.
        </p>
        <p class="cf-paragraph">
          The platform team has rehearsed the move in the test environment 3
          times. The last rehearsal finished in 38 minutes and the Parks
          department application team confirmed the results.
        </p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Ms. Priya Raman | November 2, 2026
        </p>
        <p class="cf-running-header-and-footer__end">Page 2</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <div class="cf-stack">
        <p class="cf-paragraph">
          Before November 14, 2026, the department needs to complete 2 tasks.
          Name 1 person on the application team who is on call during the move,
          and tell us by November 9, 2026. Approve the maintenance page text
          that is attached to this letter, by November 11, 2026.
        </p>
        <p class="cf-paragraph">
          If either date cannot be met, the platform team will move the portal
          on November 21, 2026 instead. Send your answer to the Records office
          mailbox, or call 303-555-0142 on weekdays from 8:00 a.m. to 5:00 p.m.
          UTC.
        </p>
      </div>
      <p class="cf-paragraph">Sincerely,</p>
      <div class="cf-signature-block">
        <div class="cf-signature-block__signers">
          <div class="cf-signature-block__signer">
            <div class="cf-signature-block__space" aria-hidden="true"></div>
            <p class="cf-signature-block__name">Maria Torres</p>
            <p class="cf-signature-block__title">Chief Technology Officer</p>
            <p class="cf-signature-block__office">Records office</p>
          </div>
        </div>
      </div>
      <div class="cf-caption-text">
        <p>Enclosure: Maintenance page text</p>
        <p>cc: Chief Information Security Officer</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},w=[`Sample1`,`Sample2`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Letter for a window envelope",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter, page 1 of 2\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <address class=\\"cf-address-block cf-address-block--compact\\">\\n          <p class=\\"cf-address-block__name\\">Records office</p>\\n          <p class=\\"cf-address-block__line\\">100 Example Avenue</p>\\n          <p class=\\"cf-address-block__line\\">Exampleville, CO 80000</p>\\n          <p class=\\"cf-address-block__line\\">records.example</p>\\n        </address>\\n      </header>\\n      <p class=\\"cf-paragraph\\">November 2, 2026</p>\\n      <address class=\\"cf-address-block cf-address-block--window\\">\\n        <p class=\\"cf-address-block__line\\">Ms. Priya Raman, Director</p>\\n        <p class=\\"cf-address-block__line\\">Parks department</p>\\n        <p class=\\"cf-address-block__line\\">200 Sample Street</p>\\n        <p class=\\"cf-address-block__line\\">Exampleville, CO 80001</p>\\n      </address>\\n      <p class=\\"cf-paragraph\\">\\n        <strong>\\n          Re: Migration date for parks-portal-prod, November 14, 2026\\n        </strong>\\n      </p>\\n      <p class=\\"cf-paragraph\\">Dear Ms. Raman:</p>\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-paragraph\\">\\n          The Records office will move the parks portal, the project\\n          parks-portal-prod, to the new organization on Saturday, November 14,\\n          2026. The move starts at 6:00 a.m. UTC and ends by 2:00 p.m. UTC.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The portal stays available for residents except for a 45-minute window\\n          between 9:00 a.m. and 10:00 a.m. UTC, when the production database\\n          moves. During that window the portal shows a maintenance page, and\\n          permit requests that are in progress resume afterward.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The platform team has rehearsed the move in the test environment 3\\n          times. The last rehearsal finished in 38 minutes and the Parks\\n          department application team confirmed the results.\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>\\n<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter, page 2 of 2\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Ms. Priya Raman | November 2, 2026\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 2</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-paragraph\\">\\n          Before November 14, 2026, the department needs to complete 2 tasks.\\n          Name 1 person on the application team who is on call during the move,\\n          and tell us by November 9, 2026. Approve the maintenance page text\\n          that is attached to this letter, by November 11, 2026.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          If either date cannot be met, the platform team will move the portal\\n          on November 21, 2026 instead. Send your answer to the Records office\\n          mailbox, or call 303-555-0142 on weekdays from 8:00 a.m. to 5:00 p.m.\\n          UTC.\\n        </p>\\n      </div>\\n      <p class=\\"cf-paragraph\\">Sincerely,</p>\\n      <div class=\\"cf-signature-block\\">\\n        <div class=\\"cf-signature-block__signers\\">\\n          <div class=\\"cf-signature-block__signer\\">\\n            <div class=\\"cf-signature-block__space\\" aria-hidden=\\"true\\"></div>\\n            <p class=\\"cf-signature-block__name\\">Maria Torres</p>\\n            <p class=\\"cf-signature-block__title\\">Chief Technology Officer</p>\\n            <p class=\\"cf-signature-block__office\\">Records office</p>\\n          </div>\\n        </div>\\n      </div>\\n      <div class=\\"cf-caption-text\\">\\n        <p>Enclosure: Maintenance page text</p>\\n        <p>cc: Chief Information Security Officer</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Letter with a digital signature",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter, page 1 of 2\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <address class=\\"cf-address-block cf-address-block--compact\\">\\n          <p class=\\"cf-address-block__name\\">Records office</p>\\n          <p class=\\"cf-address-block__line\\">100 Example Avenue</p>\\n          <p class=\\"cf-address-block__line\\">Exampleville, CO 80000</p>\\n          <p class=\\"cf-address-block__line\\">records.example</p>\\n        </address>\\n      </header>\\n      <p class=\\"cf-paragraph\\">November 2, 2026</p>\\n      <address class=\\"cf-address-block cf-address-block--window\\">\\n        <p class=\\"cf-address-block__line\\">Ms. Priya Raman, Director</p>\\n        <p class=\\"cf-address-block__line\\">Parks department</p>\\n        <p class=\\"cf-address-block__line\\">200 Sample Street</p>\\n        <p class=\\"cf-address-block__line\\">Exampleville, CO 80001</p>\\n      </address>\\n      <p class=\\"cf-paragraph\\">\\n        <strong>\\n          Re: Migration date for parks-portal-prod, November 14, 2026\\n        </strong>\\n      </p>\\n      <p class=\\"cf-paragraph\\">Dear Ms. Raman:</p>\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-paragraph\\">\\n          The Records office will move the parks portal, the project\\n          parks-portal-prod, to the new organization on Saturday, November 14,\\n          2026. The move starts at 6:00 a.m. UTC and ends by 2:00 p.m. UTC.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The portal stays available for residents except for a 45-minute window\\n          between 9:00 a.m. and 10:00 a.m. UTC, when the production database\\n          moves. During that window the portal shows a maintenance page, and\\n          permit requests that are in progress resume afterward.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The platform team has rehearsed the move in the test environment 3\\n          times. The last rehearsal finished in 38 minutes and the Parks\\n          department application team confirmed the results.\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>\\n<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter, page 2 of 2\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Ms. Priya Raman | November 2, 2026\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 2</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-paragraph\\">\\n          Before November 14, 2026, the department needs to complete 2 tasks.\\n          Name 1 person on the application team who is on call during the move,\\n          and tell us by November 9, 2026. Approve the maintenance page text\\n          that is attached to this letter, by November 11, 2026.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          If either date cannot be met, the platform team will move the portal\\n          on November 21, 2026 instead. Send your answer to the Records office\\n          mailbox, or call 303-555-0142 on weekdays from 8:00 a.m. to 5:00 p.m.\\n          UTC.\\n        </p>\\n      </div>\\n      <p class=\\"cf-paragraph\\">Sincerely,</p>\\n      <div class=\\"cf-signature-block\\">\\n        <div class=\\"cf-signature-block__signers\\">\\n          <div class=\\"cf-signature-block__signer\\">\\n            <div class=\\"cf-signature-block__space\\" aria-hidden=\\"true\\"></div>\\n            <p class=\\"cf-signature-block__name\\">Maria Torres</p>\\n            <p class=\\"cf-signature-block__title\\">Chief Technology Officer</p>\\n            <p class=\\"cf-signature-block__office\\">Records office</p>\\n          </div>\\n        </div>\\n      </div>\\n      <div class=\\"cf-caption-text\\">\\n        <p>Enclosure: Maintenance page text</p>\\n        <p>cc: Chief Information Security Officer</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...C.parameters?.docs?.source}}}})))()}var tt=t({Sample1:()=>D,Sample2:()=>O,__namedExportsOrder:()=>k,default:()=>E}),E,D,O,k;function A(){return(A=e((()=>{n(),E={render:r,title:`Examples/Letterhead`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The top of the first page of a letter: the logo of the sender on the left, the name and address on the right, and a line under them. It is a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs) with an [`address-block`](?path=/docs/components-content-address-block--docs), and a [`divider`](?path=/docs/components-content-divider--docs). Put your own logo in place of the drawing."}},confection:{guidance:``,components:{},events:[]}}},D={name:`Letterhead`,args:{innerHTML:`<header class="cf-stack">
  <div class="cf-cluster cf-cluster--between">
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      role="img"
      aria-label="Records office"
    >
      <rect
        width="48"
        height="48"
        rx="10"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <circle
        cx="24"
        cy="24"
        r="11"
        style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
      ></circle>
      <circle cx="24" cy="24" r="3" style="fill: var(--cf-color-text-on-brand)"></circle>
    </svg>
    <address class="cf-address-block cf-address-block--compact">
      <p class="cf-address-block__name">Records office</p>
      <p class="cf-address-block__line">100 Example Avenue</p>
      <p class="cf-address-block__line">Exampleville, CO 80000</p>
      <p class="cf-address-block__line">records.example</p>
    </address>
  </div>
  <hr class="cf-divider" />
</header>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`On the first page of a letter`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter">
    <div class="cf-document-page__body">
      <header class="cf-stack">
        <div class="cf-cluster cf-cluster--between">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            role="img"
            aria-label="Records office"
          >
            <rect
              width="48"
              height="48"
              rx="10"
              style="fill: var(--cf-color-dataviz-categorical-1)"
            ></rect>
            <circle
              cx="24"
              cy="24"
              r="11"
              style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
            ></circle>
            <circle
              cx="24"
              cy="24"
              r="3"
              style="fill: var(--cf-color-text-on-brand)"
            ></circle>
          </svg>
          <address class="cf-address-block cf-address-block--compact">
            <p class="cf-address-block__name">Records office</p>
            <p class="cf-address-block__line">100 Example Avenue</p>
            <p class="cf-address-block__line">Exampleville, CO 80000</p>
            <p class="cf-address-block__line">records.example</p>
          </address>
        </div>
        <hr class="cf-divider" />
      </header>
      <p class="cf-paragraph">November 2, 2026</p>
      <address class="cf-address-block cf-address-block--window">
        <p class="cf-address-block__line">Ms. Priya Raman, Director</p>
        <p class="cf-address-block__line">Parks department</p>
        <p class="cf-address-block__line">200 Sample Street</p>
        <p class="cf-address-block__line">Exampleville, CO 80001</p>
      </address>
      <p class="cf-paragraph">
        <strong>Re: Approval of project parks-portal-prod</strong>
      </p>
      <p class="cf-paragraph">Dear Ms. Raman:</p>
      <p class="cf-paragraph">
        The Records office approved your request for the project
        parks-portal-prod on November 2, 2026. The platform team will create the
        project by November 9, 2026.
      </p>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k=[`Sample1`,`Sample2`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Letterhead",
  "args": {
    "innerHTML": "<header class=\\"cf-stack\\">\\n  <div class=\\"cf-cluster cf-cluster--between\\">\\n    <svg\\n      width=\\"48\\"\\n      height=\\"48\\"\\n      viewBox=\\"0 0 48 48\\"\\n      role=\\"img\\"\\n      aria-label=\\"Records office\\"\\n    >\\n      <rect\\n        width=\\"48\\"\\n        height=\\"48\\"\\n        rx=\\"10\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <circle\\n        cx=\\"24\\"\\n        cy=\\"24\\"\\n        r=\\"11\\"\\n        style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n      ></circle>\\n      <circle cx=\\"24\\" cy=\\"24\\" r=\\"3\\" style=\\"fill: var(--cf-color-text-on-brand)\\"></circle>\\n    </svg>\\n    <address class=\\"cf-address-block cf-address-block--compact\\">\\n      <p class=\\"cf-address-block__name\\">Records office</p>\\n      <p class=\\"cf-address-block__line\\">100 Example Avenue</p>\\n      <p class=\\"cf-address-block__line\\">Exampleville, CO 80000</p>\\n      <p class=\\"cf-address-block__line\\">records.example</p>\\n    </address>\\n  </div>\\n  <hr class=\\"cf-divider\\" />\\n</header>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "On the first page of a letter",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-stack\\">\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <svg\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            viewBox=\\"0 0 48 48\\"\\n            role=\\"img\\"\\n            aria-label=\\"Records office\\"\\n          >\\n            <rect\\n              width=\\"48\\"\\n              height=\\"48\\"\\n              rx=\\"10\\"\\n              style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n            ></rect>\\n            <circle\\n              cx=\\"24\\"\\n              cy=\\"24\\"\\n              r=\\"11\\"\\n              style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n            ></circle>\\n            <circle\\n              cx=\\"24\\"\\n              cy=\\"24\\"\\n              r=\\"3\\"\\n              style=\\"fill: var(--cf-color-text-on-brand)\\"\\n            ></circle>\\n          </svg>\\n          <address class=\\"cf-address-block cf-address-block--compact\\">\\n            <p class=\\"cf-address-block__name\\">Records office</p>\\n            <p class=\\"cf-address-block__line\\">100 Example Avenue</p>\\n            <p class=\\"cf-address-block__line\\">Exampleville, CO 80000</p>\\n            <p class=\\"cf-address-block__line\\">records.example</p>\\n          </address>\\n        </div>\\n        <hr class=\\"cf-divider\\" />\\n      </header>\\n      <p class=\\"cf-paragraph\\">November 2, 2026</p>\\n      <address class=\\"cf-address-block cf-address-block--window\\">\\n        <p class=\\"cf-address-block__line\\">Ms. Priya Raman, Director</p>\\n        <p class=\\"cf-address-block__line\\">Parks department</p>\\n        <p class=\\"cf-address-block__line\\">200 Sample Street</p>\\n        <p class=\\"cf-address-block__line\\">Exampleville, CO 80001</p>\\n      </address>\\n      <p class=\\"cf-paragraph\\">\\n        <strong>Re: Approval of project parks-portal-prod</strong>\\n      </p>\\n      <p class=\\"cf-paragraph\\">Dear Ms. Raman:</p>\\n      <p class=\\"cf-paragraph\\">\\n        The Records office approved your request for the project\\n        parks-portal-prod on November 2, 2026. The platform team will create the\\n        project by November 9, 2026.\\n      </p>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...O.parameters?.docs?.source}}}})))()}var nt=t({Sample1:()=>M,Sample2:()=>N,__namedExportsOrder:()=>P,default:()=>j}),j,M,N,P;function F(){return(F=e((()=>{n(),j={render:r,title:`Examples/Memo document`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"An internal memo with To, From, Date and Subject. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`key-value-list`](?path=/docs/components-content-key-value-list--docs) for the first lines, a [`divider`](?path=/docs/components-content-divider--docs), and a [`heading`](?path=/docs/components-content-heading--docs) for each section."}},confection:{guidance:``,components:{},events:[]}}},M={name:`Memo that asks readers to act`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 1 of 2">
    <div class="cf-document-page__body">
      <div class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Internal</p>
      </div>
      <p class="cf-eyebrow-label">Memorandum</p>
      <cf-key-value-list>
        <cf-key-value-list-row label="To">Department IT directors</cf-key-value-list-row>
        <cf-key-value-list-row label="From">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Date">November 2, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Subject">
          <h1 class="cf-heading cf-heading--headline-sm">
            Project portal opens November 16, 2026
          </h1>
        </cf-key-value-list-row>
      </cf-key-value-list>
      <hr class="cf-divider" />
      <p class="cf-lead-paragraph">
        The project portal opens to all departments on November 16, 2026.
        Departments request projects, track approvals, and see monthly cost
        there. Each department names 2 portal administrators by November 13,
        2026.
      </p>
      <div class="cf-callout cf-callout--brand" role="note">
        <svg
          class="cf-callout__icon"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          ></circle>
          <path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path>
        </svg>
        <div class="cf-callout__content">
          <p class="cf-callout__title">
            Name 2 portal administrators by November 13, 2026
          </p>
          <div class="cf-callout__body">
            <p>Send the 2 names to the Records office mailbox.</p>
          </div>
        </div>
      </div>
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">What changes</h2>
        <p class="cf-paragraph">
          Starting November 16, 2026, departments request projects in the portal
          instead of by email. The portal shows the status of each request and
          the monthly cost of each project.
        </p>
        <p class="cf-paragraph">
          The platform team approves a request in 2 business days on average.
        </p>
      </section>
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">What you need to do</h2>
        <ol class="cf-ordered-list">
          <li>
            Name 2 portal administrators for your department by November 13,
            2026.
          </li>
          <li>
            Sign in to the portal and select <strong>Department
            settings</strong>.
          </li>
          <li>
            Select <strong>Add administrator</strong> to confirm each name.
          </li>
        </ol>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">1</span><span> of
            </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Project portal opens November 16, 2026
        </p>
        <p class="cf-running-header-and-footer__end">November 2, 2026</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">Support</h2>
        <p class="cf-paragraph">
          Write to the Records office mailbox, weekdays 8:00 to 17:00 UTC. The
          platform team holds an open session for department IT directors on
          November 9, 2026 at 10:00 UTC.
        </p>
      </section>
      <p class="cf-caption-text">
        Attachment: Portal administrator checklist<br />cc: Department chief
        information security officers
      </p>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">2</span><span> of
            </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},N={name:`Memo that asks for a decision`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 1 of 2">
    <div class="cf-document-page__body">
      <div class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Internal</p>
      </div>
      <p class="cf-eyebrow-label">Memorandum</p>
      <cf-key-value-list>
        <cf-key-value-list-row label="To">Chief Technology Officer</cf-key-value-list-row>
        <cf-key-value-list-row label="From">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Date">November 2, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Subject">
          <h1 class="cf-heading cf-heading--headline-sm">
            Decision needed on virtual machine commitment
          </h1>
        </cf-key-value-list-row>
      </cf-key-value-list>
      <hr class="cf-divider" />
      <p class="cf-lead-paragraph">
        The platform team asks for a decision by November 20, 2026 on a 12-month
        commitment that saves about $61,000.
      </p>
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">Background</h2>
        <p class="cf-paragraph">
          The discount price for the 41 virtual machine workloads ends on
          November 30, 2026. From December 1, 2026 the office pays on-demand
          prices unless it commits to a term.
        </p>
        <p class="cf-paragraph">
          The platform team compared 3 options. The decision request on page 2
          gives the cost and the risk of each.
        </p>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">1</span><span> of
            </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Decision needed on virtual machine commitment
        </p>
        <p class="cf-running-header-and-footer__end">November 2, 2026</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <cf-card>
        <section class="cf-stack" aria-labelledby="decision-question-full">
          <p class="cf-eyebrow-label">Decision needed</p>
          <h2
            class="cf-heading cf-heading--headline-md"
            id="decision-question-full"
          >
            Do you approve a 12-month virtual machine commitment of $18,500 per
            month?
          </h2>
          <cf-key-value-list>
            <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
            <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
            <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
          </cf-key-value-list>
          <p class="cf-paragraph">
            The current discount price ends on November 30, 2026. The 41
            workloads in scope cost $70,750 at on-demand prices in the third
            quarter.
          </p>
          <div class="cf-table__wrapper">
            <table class="cf-table cf-table--compact">
              <caption class="cf-table__caption">
                Options for the virtual machine commitment
              </caption>
              <thead class="cf-table__head">
                <tr class="cf-table__row">
                  <th scope="col" class="cf-table__header-cell">Option</th>
                  <th scope="col" class="cf-table__header-cell">
                    What happens
                  </th>
                  <th scope="col" class="cf-table__header-cell">Cost</th>
                  <th scope="col" class="cf-table__header-cell">Risk</th>
                </tr>
              </thead>
              <tbody class="cf-table__body">
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Recommended: A. Commit for 12 months
                  </th>
                  <td class="cf-table__cell">
                    The office buys 12 months of capacity at $18,500 per month
                  </td>
                  <td class="cf-table__cell">
                    $222,000 over 12 months, saves about $61,000
                  </td>
                  <td class="cf-table__cell">
                    Low. The 41 workloads have run for more than 12 months
                  </td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    B. Commit for 36 months
                  </th>
                  <td class="cf-table__cell">
                    The office buys 36 months at $15,000 per month
                  </td>
                  <td class="cf-table__cell">
                    $540,000 over 36 months, saves about $309,000
                  </td>
                  <td class="cf-table__cell">
                    Medium. 6 workloads move in 2027
                  </td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    C. Do nothing
                  </th>
                  <td class="cf-table__cell">
                    The office pays on-demand prices
                  </td>
                  <td class="cf-table__cell">$0 committed</td>
                  <td class="cf-table__cell">
                    Low. Costs stay about $61,000 higher per year
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="cf-paragraph">
            The platform team recommends option A, because it saves about
            $61,000 and carries the lowest risk.
          </p>
          <p class="cf-paragraph">
            If no decision is made by November 20, 2026, the office pays
            on-demand prices.
          </p>
        </section>
      </cf-card>
      <p class="cf-caption-text">
        Attachment: Cost comparison of the 3 options<br />cc: Chief Financial
        Officer
      </p>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">2</span><span> of
            </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},P=[`Sample1`,`Sample2`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Memo that asks readers to act",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Memo, page 1 of 2\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <p class=\\"cf-caption-text\\">Internal</p>\\n      </div>\\n      <p class=\\"cf-eyebrow-label\\">Memorandum</p>\\n      <cf-key-value-list>\\n        <cf-key-value-list-row label=\\"To\\">Department IT directors</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"From\\">Records office platform team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Date\\">November 2, 2026</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Subject\\">\\n          <h1 class=\\"cf-heading cf-heading--headline-sm\\">\\n            Project portal opens November 16, 2026\\n          </h1>\\n        </cf-key-value-list-row>\\n      </cf-key-value-list>\\n      <hr class=\\"cf-divider\\" />\\n      <p class=\\"cf-lead-paragraph\\">\\n        The project portal opens to all departments on November 16, 2026.\\n        Departments request projects, track approvals, and see monthly cost\\n        there. Each department names 2 portal administrators by November 13,\\n        2026.\\n      </p>\\n      <div class=\\"cf-callout cf-callout--brand\\" role=\\"note\\">\\n        <svg\\n          class=\\"cf-callout__icon\\"\\n          viewBox=\\"0 0 24 24\\"\\n          width=\\"24\\"\\n          height=\\"24\\"\\n          aria-hidden=\\"true\\"\\n        >\\n          <circle\\n            cx=\\"12\\"\\n            cy=\\"12\\"\\n            r=\\"9\\"\\n            fill=\\"none\\"\\n            stroke=\\"currentColor\\"\\n            stroke-width=\\"2\\"\\n          ></circle>\\n          <path d=\\"M12 7v6M12 16v1\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"></path>\\n        </svg>\\n        <div class=\\"cf-callout__content\\">\\n          <p class=\\"cf-callout__title\\">\\n            Name 2 portal administrators by November 13, 2026\\n          </p>\\n          <div class=\\"cf-callout__body\\">\\n            <p>Send the 2 names to the Records office mailbox.</p>\\n          </div>\\n        </div>\\n      </div>\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-heading cf-heading--title-md\\">What changes</h2>\\n        <p class=\\"cf-paragraph\\">\\n          Starting November 16, 2026, departments request projects in the portal\\n          instead of by email. The portal shows the status of each request and\\n          the monthly cost of each project.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The platform team approves a request in 2 business days on average.\\n        </p>\\n      </section>\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-heading cf-heading--title-md\\">What you need to do</h2>\\n        <ol class=\\"cf-ordered-list\\">\\n          <li>\\n            Name 2 portal administrators for your department by November 13,\\n            2026.\\n          </li>\\n          <li>\\n            Sign in to the portal and select <strong>Department\\n            settings</strong>.\\n          </li>\\n          <li>\\n            Select <strong>Add administrator</strong> to confirm each name.\\n          </li>\\n        </ol>\\n      </section>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page\\n            </span><span class=\\"cf-page-number__current\\">1</span><span> of\\n            </span><span class=\\"cf-page-number__total\\">2</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>\\n<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Memo, page 2 of 2\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Project portal opens November 16, 2026\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">November 2, 2026</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-heading cf-heading--title-md\\">Support</h2>\\n        <p class=\\"cf-paragraph\\">\\n          Write to the Records office mailbox, weekdays 8:00 to 17:00 UTC. The\\n          platform team holds an open session for department IT directors on\\n          November 9, 2026 at 10:00 UTC.\\n        </p>\\n      </section>\\n      <p class=\\"cf-caption-text\\">\\n        Attachment: Portal administrator checklist<br />cc: Department chief\\n        information security officers\\n      </p>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page\\n            </span><span class=\\"cf-page-number__current\\">2</span><span> of\\n            </span><span class=\\"cf-page-number__total\\">2</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Memo that asks for a decision",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Memo, page 1 of 2\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <p class=\\"cf-caption-text\\">Internal</p>\\n      </div>\\n      <p class=\\"cf-eyebrow-label\\">Memorandum</p>\\n      <cf-key-value-list>\\n        <cf-key-value-list-row label=\\"To\\">Chief Technology Officer</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"From\\">Records office platform team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Date\\">November 2, 2026</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Subject\\">\\n          <h1 class=\\"cf-heading cf-heading--headline-sm\\">\\n            Decision needed on virtual machine commitment\\n          </h1>\\n        </cf-key-value-list-row>\\n      </cf-key-value-list>\\n      <hr class=\\"cf-divider\\" />\\n      <p class=\\"cf-lead-paragraph\\">\\n        The platform team asks for a decision by November 20, 2026 on a 12-month\\n        commitment that saves about $61,000.\\n      </p>\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-heading cf-heading--title-md\\">Background</h2>\\n        <p class=\\"cf-paragraph\\">\\n          The discount price for the 41 virtual machine workloads ends on\\n          November 30, 2026. From December 1, 2026 the office pays on-demand\\n          prices unless it commits to a term.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The platform team compared 3 options. The decision request on page 2\\n          gives the cost and the risk of each.\\n        </p>\\n      </section>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page\\n            </span><span class=\\"cf-page-number__current\\">1</span><span> of\\n            </span><span class=\\"cf-page-number__total\\">2</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>\\n<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Memo, page 2 of 2\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Decision needed on virtual machine commitment\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">November 2, 2026</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <cf-card>\\n        <section class=\\"cf-stack\\" aria-labelledby=\\"decision-question-full\\">\\n          <p class=\\"cf-eyebrow-label\\">Decision needed</p>\\n          <h2\\n            class=\\"cf-heading cf-heading--headline-md\\"\\n            id=\\"decision-question-full\\"\\n          >\\n            Do you approve a 12-month virtual machine commitment of $18,500 per\\n            month?\\n          </h2>\\n          <cf-key-value-list>\\n            <cf-key-value-list-row label=\\"Decision needed by\\">November 20, 2026</cf-key-value-list-row>\\n            <cf-key-value-list-row label=\\"Decision maker\\">Chief Technology Officer</cf-key-value-list-row>\\n            <cf-key-value-list-row label=\\"Requested by\\">Records office platform team</cf-key-value-list-row>\\n          </cf-key-value-list>\\n          <p class=\\"cf-paragraph\\">\\n            The current discount price ends on November 30, 2026. The 41\\n            workloads in scope cost $70,750 at on-demand prices in the third\\n            quarter.\\n          </p>\\n          <div class=\\"cf-table__wrapper\\">\\n            <table class=\\"cf-table cf-table--compact\\">\\n              <caption class=\\"cf-table__caption\\">\\n                Options for the virtual machine commitment\\n              </caption>\\n              <thead class=\\"cf-table__head\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Option</th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">\\n                    What happens\\n                  </th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Cost</th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Risk</th>\\n                </tr>\\n              </thead>\\n              <tbody class=\\"cf-table__body\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Recommended: A. Commit for 12 months\\n                  </th>\\n                  <td class=\\"cf-table__cell\\">\\n                    The office buys 12 months of capacity at $18,500 per month\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">\\n                    $222,000 over 12 months, saves about $61,000\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">\\n                    Low. The 41 workloads have run for more than 12 months\\n                  </td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    B. Commit for 36 months\\n                  </th>\\n                  <td class=\\"cf-table__cell\\">\\n                    The office buys 36 months at $15,000 per month\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">\\n                    $540,000 over 36 months, saves about $309,000\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">\\n                    Medium. 6 workloads move in 2027\\n                  </td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    C. Do nothing\\n                  </th>\\n                  <td class=\\"cf-table__cell\\">\\n                    The office pays on-demand prices\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">$0 committed</td>\\n                  <td class=\\"cf-table__cell\\">\\n                    Low. Costs stay about $61,000 higher per year\\n                  </td>\\n                </tr>\\n              </tbody>\\n            </table>\\n          </div>\\n          <p class=\\"cf-paragraph\\">\\n            The platform team recommends option A, because it saves about\\n            $61,000 and carries the lowest risk.\\n          </p>\\n          <p class=\\"cf-paragraph\\">\\n            If no decision is made by November 20, 2026, the office pays\\n            on-demand prices.\\n          </p>\\n        </section>\\n      </cf-card>\\n      <p class=\\"cf-caption-text\\">\\n        Attachment: Cost comparison of the 3 options<br />cc: Chief Financial\\n        Officer\\n      </p>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page\\n            </span><span class=\\"cf-page-number__current\\">2</span><span> of\\n            </span><span class=\\"cf-page-number__total\\">2</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...N.parameters?.docs?.source}}}})))()}var rt=t({Sample1:()=>L,Sample2:()=>R,__namedExportsOrder:()=>z,default:()=>I}),I,L,R,z;function B(){return(B=e((()=>{n(),I={render:r,title:`Examples/Newsletter`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A newsletter on paper: a masthead, and articles that run from one column to the next. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`heading`](?path=/docs/components-content-heading--docs) and a [`divider`](?path=/docs/components-content-divider--docs) over [`text-columns`](?path=/docs/components-layout-primitives-text-columns--docs)."}},confection:{guidance:``,components:{},events:[]}}},L={name:`First page of a newsletter`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--narrow-margins"
    aria-label="Platform Update, page 1 of 2"
  >
    <div class="cf-document-page__body">
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        role="img"
        aria-label="Logo"
      >
        <rect
          width="48"
          height="48"
          rx="10"
          style="fill: var(--cf-color-dataviz-categorical-1)"
        ></rect>
        <circle
          cx="24"
          cy="24"
          r="11"
          style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
        ></circle>
        <circle
          cx="24"
          cy="24"
          r="3"
          style="fill: var(--cf-color-text-on-brand)"
        ></circle>
      </svg>
      <header class="cf-stack cf-stack--tight">
        <h1 class="cf-heading cf-heading--display-sm">Platform Update</h1>
        <p class="cf-eyebrow-label">November 2026 | Issue 11</p>
      </header>
      <hr class="cf-divider cf-divider--strong" />
      <div class="cf-text-columns">
        <article>
          <h2 class="cf-heading cf-heading--headline-sm cf-text-columns__across">
            Project portal opens November 16
          </h2>
          <p class="cf-lead-paragraph">
            Requests move from email to the portal, and every department gets a
            monthly cost view.
          </p>
          <p>
            The project portal opens to all departments on November 16, 2026.
            Staff request projects, track approvals, and see monthly cost in one
            place.
          </p>
          <p>
            Each department names 2 portal administrators by November 13, 2026.
            Administrators add the project owners who may submit requests.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Project IDs follow a new naming standard
          </h2>
          <p>
            Standard PLAT-STD-009 takes effect on November 16, 2026. Every new
            project ID has the form department-workload-environment, such as
            parks-portal-prod.
          </p>
          <p>
            Existing projects keep their IDs. The portal rejects a request whose
            ID does not follow the standard.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Virtual machine discount ends November 30
          </h2>
          <p>
            The current committed use discount price ends on November 30, 2026.
            The office asks the Chief Technology Officer for a decision by
            November 20.
          </p>
          <p>
            A 12-month commitment of $18,500 per month saves about $61,000 over
            the year.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Critical findings fell to 3
          </h2>
          <p>
            Open Critical security findings fell from 5 to 3 in October 2026.
            One of the 3 is past its 7-day fix target.
          </p>
        </article>
      </div>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Public</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page </span
                        ><span class="cf-page-number__current">1</span
                        ><span> of </span
                        ><span class="cf-page-number__total">2</span>
          </span
          >
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},R={name:`Second page, with a table across both columns`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--narrow-margins"
    aria-label="Platform Update, page 2 of 2"
  >
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">Platform Update</p>
        <p class="cf-running-header-and-footer__end">
          November 2026 | Issue 11
        </p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <div class="cf-text-columns">
        <div class="cf-text-columns__across">
          <div class="cf-table__wrapper">
            <table class="cf-table cf-table--compact">
              <caption class="cf-table__caption">
                Spend by department, third quarter of 2026
              </caption>
              <thead class="cf-table__head">
                <tr class="cf-table__row">
                  <th scope="col" class="cf-table__header-cell">Department</th>
                  <th scope="col" class="cf-table__header-cell cf-numeric-cell">
                    Q3 2026 (USD)
                  </th>
                  <th scope="col" class="cf-table__header-cell cf-numeric-cell">
                    Change
                  </th>
                </tr>
              </thead>
              <tbody class="cf-table__body">
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Parks department
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">412,300</td>
                  <td class="cf-table__cell cf-numeric-cell">up 6.1 percent</td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Transit agency
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">318,900</td>
                  <td class="cf-table__cell cf-numeric-cell">up 5.9 percent</td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Library district
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">287,100</td>
                  <td class="cf-table__cell cf-numeric-cell">up 9.4 percent</td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Water utility
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">189,400</td>
                  <td class="cf-table__cell cf-numeric-cell">
                    up 32.5 percent
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Office hours for department IT directors
          </h2>
          <p>
            The platform team holds an open session on November 9, 2026 at 10:00
            UTC. Bring questions about the portal, project IDs, or the cost
            view.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Audit logs are on in 200 of 212 projects
          </h2>
          <p>
            The 12 projects that do not export data access audit logs to the
            organization log sink are in 3 departments. The platform team
            contacts each owner by November 20, 2026.
          </p>
        </article>
      </div>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Public</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page </span
                        ><span class="cf-page-number__current">2</span
                        ><span> of </span
                        ><span class="cf-page-number__total">2</span>
          </span
          >
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},z=[`Sample1`,`Sample2`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "First page of a newsletter",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--narrow-margins\\"\\n    aria-label=\\"Platform Update, page 1 of 2\\"\\n  >\\n    <div class=\\"cf-document-page__body\\">\\n      <svg\\n        width=\\"48\\"\\n        height=\\"48\\"\\n        viewBox=\\"0 0 48 48\\"\\n        role=\\"img\\"\\n        aria-label=\\"Logo\\"\\n      >\\n        <rect\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          rx=\\"10\\"\\n          style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n        ></rect>\\n        <circle\\n          cx=\\"24\\"\\n          cy=\\"24\\"\\n          r=\\"11\\"\\n          style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n        ></circle>\\n        <circle\\n          cx=\\"24\\"\\n          cy=\\"24\\"\\n          r=\\"3\\"\\n          style=\\"fill: var(--cf-color-text-on-brand)\\"\\n        ></circle>\\n      </svg>\\n      <header class=\\"cf-stack cf-stack--tight\\">\\n        <h1 class=\\"cf-heading cf-heading--display-sm\\">Platform Update</h1>\\n        <p class=\\"cf-eyebrow-label\\">November 2026 | Issue 11</p>\\n      </header>\\n      <hr class=\\"cf-divider cf-divider--strong\\" />\\n      <div class=\\"cf-text-columns\\">\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--headline-sm cf-text-columns__across\\">\\n            Project portal opens November 16\\n          </h2>\\n          <p class=\\"cf-lead-paragraph\\">\\n            Requests move from email to the portal, and every department gets a\\n            monthly cost view.\\n          </p>\\n          <p>\\n            The project portal opens to all departments on November 16, 2026.\\n            Staff request projects, track approvals, and see monthly cost in one\\n            place.\\n          </p>\\n          <p>\\n            Each department names 2 portal administrators by November 13, 2026.\\n            Administrators add the project owners who may submit requests.\\n          </p>\\n        </article>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Project IDs follow a new naming standard\\n          </h2>\\n          <p>\\n            Standard PLAT-STD-009 takes effect on November 16, 2026. Every new\\n            project ID has the form department-workload-environment, such as\\n            parks-portal-prod.\\n          </p>\\n          <p>\\n            Existing projects keep their IDs. The portal rejects a request whose\\n            ID does not follow the standard.\\n          </p>\\n        </article>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Virtual machine discount ends November 30\\n          </h2>\\n          <p>\\n            The current committed use discount price ends on November 30, 2026.\\n            The office asks the Chief Technology Officer for a decision by\\n            November 20.\\n          </p>\\n          <p>\\n            A 12-month commitment of $18,500 per month saves about $61,000 over\\n            the year.\\n          </p>\\n        </article>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Critical findings fell to 3\\n          </h2>\\n          <p>\\n            Open Critical security findings fell from 5 to 3 in October 2026.\\n            One of the 3 is past its 7-day fix target.\\n          </p>\\n        </article>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Public</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page </span\\n                        ><span class=\\"cf-page-number__current\\">1</span\\n                        ><span> of </span\\n                        ><span class=\\"cf-page-number__total\\">2</span>\\n          </span\\n          >\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Second page, with a table across both columns",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--narrow-margins\\"\\n    aria-label=\\"Platform Update, page 2 of 2\\"\\n  >\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Platform Update</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          November 2026 | Issue 11\\n        </p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-text-columns\\">\\n        <div class=\\"cf-text-columns__across\\">\\n          <div class=\\"cf-table__wrapper\\">\\n            <table class=\\"cf-table cf-table--compact\\">\\n              <caption class=\\"cf-table__caption\\">\\n                Spend by department, third quarter of 2026\\n              </caption>\\n              <thead class=\\"cf-table__head\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Department</th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n                    Q3 2026 (USD)\\n                  </th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n                    Change\\n                  </th>\\n                </tr>\\n              </thead>\\n              <tbody class=\\"cf-table__body\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Parks department\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">412,300</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">up 6.1 percent</td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Transit agency\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">318,900</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">up 5.9 percent</td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Library district\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">287,100</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">up 9.4 percent</td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Water utility\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">189,400</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">\\n                    up 32.5 percent\\n                  </td>\\n                </tr>\\n              </tbody>\\n            </table>\\n          </div>\\n        </div>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Office hours for department IT directors\\n          </h2>\\n          <p>\\n            The platform team holds an open session on November 9, 2026 at 10:00\\n            UTC. Bring questions about the portal, project IDs, or the cost\\n            view.\\n          </p>\\n        </article>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Audit logs are on in 200 of 212 projects\\n          </h2>\\n          <p>\\n            The 12 projects that do not export data access audit logs to the\\n            organization log sink are in 3 departments. The platform team\\n            contacts each owner by November 20, 2026.\\n          </p>\\n        </article>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Public</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page </span\\n                        ><span class=\\"cf-page-number__current\\">2</span\\n                        ><span> of </span\\n                        ><span class=\\"cf-page-number__total\\">2</span>\\n          </span\\n          >\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...R.parameters?.docs?.source}}}})))()}var it=t({Sample1:()=>H,Sample2:()=>U,__namedExportsOrder:()=>at,default:()=>V}),V,H,U,at;function W(){return(W=e((()=>{n(),V={render:r,title:`Examples/One-pager`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A fact sheet on one page: what it is, who it is for, and how to use it. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with [`stat-block`](?path=/docs/components-data-display-stat-block--docs) figures, and a [`grid`](?path=/docs/components-layout-primitives-grid--docs) or a [`stack`](?path=/docs/components-layout-primitives-stack--docs) for the sections."}},confection:{guidance:``,components:{},events:[]}}},H={name:`Fact sheet with two columns`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--compact-margins"
    aria-label="One-pager, 1 page"
  >
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Fact sheet, October 30, 2026</p>
      </header>
      <h1 class="cf-heading cf-heading--headline-lg">Project portal</h1>
      <p class="cf-lead-paragraph">
        The project portal is the single place where department staff request
        projects, track approvals, and see their monthly cost.
      </p>
      <section class="cf-document-page__figures" aria-label="Key facts">
        <p class="cf-document-page__figures-period">
          Third quarter of 2026, compared with the second quarter
        </p>
        <ul class="cf-document-page__figure-list" role="list">
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Departments on the platform</p>
              <p class="cf-stat-block__value">4</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>No
                change</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Projects</p>
              <p class="cf-stat-block__value">212</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>19</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Quarterly spend</p>
              <p class="cf-stat-block__value">$1.28M</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>8.0
                percent</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Days to approve</p>
              <p class="cf-stat-block__value">1.8</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                of </span>0.4</span><span class="cf-stat-block__context">since
                Q2 2026</span>
              </p>
            </div>
          </li>
        </ul>
      </section>
      <div class="cf-grid cf-grid--cols-2">
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">What it is</h2>
          <p>
            The project portal is where department staff request projects, track
            approvals, and see monthly cost. It replaces requests by email and
            spreadsheet.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">Who can use it</h2>
          <p>
            Department chief technology officers, IT directors, and the project
            owners they name. Each department names 2 portal administrators.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">
            How to request a project
          </h2>
          <ol class="cf-ordered-list">
            <li>Sign in to the portal with your office account.</li>
            <li>Select <strong>Request a project</strong>.</li>
            <li>
              Enter the department, workload, environment, and cost center.
            </li>
            <li>
              Select <strong>Submit request</strong>. The platform team replies
              in 2 business days.
            </li>
          </ol>
        </section>
      </div>
      <cf-key-value-list variant="inline">
        <cf-key-value-list-row label="Team">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Mailbox">Records office mailbox</cf-key-value-list-row>
        <cf-key-value-list-row label="Web">Project portal</cf-key-value-list-row>
      </cf-key-value-list>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">
          Internal | OFC-FS-001 | Updated October 30, 2026
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},U={name:`Fact sheet with one column`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--compact-margins"
    aria-label="One-pager, 1 page"
  >
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Fact sheet, October 30, 2026</p>
      </header>
      <h1 class="cf-heading cf-heading--headline-lg">Project portal</h1>
      <p class="cf-lead-paragraph">
        The project portal is the single place where department staff request
        projects, track approvals, and see their monthly cost.
      </p>
      <section class="cf-document-page__figures" aria-label="Key facts">
        <p class="cf-document-page__figures-period">
          Third quarter of 2026, compared with the second quarter
        </p>
        <ul class="cf-document-page__figure-list" role="list">
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Departments on the platform</p>
              <p class="cf-stat-block__value">4</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>No
                change</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Projects</p>
              <p class="cf-stat-block__value">212</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>19</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Quarterly spend</p>
              <p class="cf-stat-block__value">$1.28M</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>8.0
                percent</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Days to approve</p>
              <p class="cf-stat-block__value">1.8</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                of </span>0.4</span><span class="cf-stat-block__context">since
                Q2 2026</span>
              </p>
            </div>
          </li>
        </ul>
      </section>
      <div class="cf-stack">
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">What it is</h2>
          <p>
            The project portal is where department staff request projects, track
            approvals, and see monthly cost. It replaces requests by email and
            spreadsheet.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">Who can use it</h2>
          <p>
            Department chief technology officers, IT directors, and the project
            owners they name. Each department names 2 portal administrators.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">
            How to request a project
          </h2>
          <ol class="cf-ordered-list">
            <li>Sign in to the portal with your office account.</li>
            <li>Select <strong>Request a project</strong>.</li>
            <li>
              Enter the department, workload, environment, and cost center.
            </li>
            <li>
              Select <strong>Submit request</strong>. The platform team replies
              in 2 business days.
            </li>
          </ol>
        </section>
      </div>
      <cf-key-value-list variant="inline">
        <cf-key-value-list-row label="Team">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Mailbox">Records office mailbox</cf-key-value-list-row>
        <cf-key-value-list-row label="Web">Project portal</cf-key-value-list-row>
      </cf-key-value-list>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">
          Internal | OFC-FS-001 | Updated October 30, 2026
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},at=[`Sample1`,`Sample2`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Fact sheet with two columns",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--compact-margins\\"\\n    aria-label=\\"One-pager, 1 page\\"\\n  >\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <p class=\\"cf-caption-text\\">Fact sheet, October 30, 2026</p>\\n      </header>\\n      <h1 class=\\"cf-heading cf-heading--headline-lg\\">Project portal</h1>\\n      <p class=\\"cf-lead-paragraph\\">\\n        The project portal is the single place where department staff request\\n        projects, track approvals, and see their monthly cost.\\n      </p>\\n      <section class=\\"cf-document-page__figures\\" aria-label=\\"Key facts\\">\\n        <p class=\\"cf-document-page__figures-period\\">\\n          Third quarter of 2026, compared with the second quarter\\n        </p>\\n        <ul class=\\"cf-document-page__figure-list\\" role=\\"list\\">\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Departments on the platform</p>\\n              <p class=\\"cf-stat-block__value\\">4</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--none\\"><span class=\\"cf-visually-hidden-text\\"></span>No\\n                change</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Projects</p>\\n              <p class=\\"cf-stat-block__value\\">212</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                of </span>19</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Quarterly spend</p>\\n              <p class=\\"cf-stat-block__value\\">$1.28M</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                of </span>8.0\\n                percent</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Days to approve</p>\\n              <p class=\\"cf-stat-block__value\\">1.8</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive\\"><span class=\\"cf-visually-hidden-text\\">Decrease\\n                of </span>0.4</span><span class=\\"cf-stat-block__context\\">since\\n                Q2 2026</span>\\n              </p>\\n            </div>\\n          </li>\\n        </ul>\\n      </section>\\n      <div class=\\"cf-grid cf-grid--cols-2\\">\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">What it is</h2>\\n          <p>\\n            The project portal is where department staff request projects, track\\n            approvals, and see monthly cost. It replaces requests by email and\\n            spreadsheet.\\n          </p>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Who can use it</h2>\\n          <p>\\n            Department chief technology officers, IT directors, and the project\\n            owners they name. Each department names 2 portal administrators.\\n          </p>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            How to request a project\\n          </h2>\\n          <ol class=\\"cf-ordered-list\\">\\n            <li>Sign in to the portal with your office account.</li>\\n            <li>Select <strong>Request a project</strong>.</li>\\n            <li>\\n              Enter the department, workload, environment, and cost center.\\n            </li>\\n            <li>\\n              Select <strong>Submit request</strong>. The platform team replies\\n              in 2 business days.\\n            </li>\\n          </ol>\\n        </section>\\n      </div>\\n      <cf-key-value-list variant=\\"inline\\">\\n        <cf-key-value-list-row label=\\"Team\\">Records office platform team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Mailbox\\">Records office mailbox</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Web\\">Project portal</cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Internal | OFC-FS-001 | Updated October 30, 2026\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Fact sheet with one column",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--compact-margins\\"\\n    aria-label=\\"One-pager, 1 page\\"\\n  >\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <p class=\\"cf-caption-text\\">Fact sheet, October 30, 2026</p>\\n      </header>\\n      <h1 class=\\"cf-heading cf-heading--headline-lg\\">Project portal</h1>\\n      <p class=\\"cf-lead-paragraph\\">\\n        The project portal is the single place where department staff request\\n        projects, track approvals, and see their monthly cost.\\n      </p>\\n      <section class=\\"cf-document-page__figures\\" aria-label=\\"Key facts\\">\\n        <p class=\\"cf-document-page__figures-period\\">\\n          Third quarter of 2026, compared with the second quarter\\n        </p>\\n        <ul class=\\"cf-document-page__figure-list\\" role=\\"list\\">\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Departments on the platform</p>\\n              <p class=\\"cf-stat-block__value\\">4</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--none\\"><span class=\\"cf-visually-hidden-text\\"></span>No\\n                change</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Projects</p>\\n              <p class=\\"cf-stat-block__value\\">212</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                of </span>19</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Quarterly spend</p>\\n              <p class=\\"cf-stat-block__value\\">$1.28M</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                of </span>8.0\\n                percent</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Days to approve</p>\\n              <p class=\\"cf-stat-block__value\\">1.8</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive\\"><span class=\\"cf-visually-hidden-text\\">Decrease\\n                of </span>0.4</span><span class=\\"cf-stat-block__context\\">since\\n                Q2 2026</span>\\n              </p>\\n            </div>\\n          </li>\\n        </ul>\\n      </section>\\n      <div class=\\"cf-stack\\">\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">What it is</h2>\\n          <p>\\n            The project portal is where department staff request projects, track\\n            approvals, and see monthly cost. It replaces requests by email and\\n            spreadsheet.\\n          </p>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Who can use it</h2>\\n          <p>\\n            Department chief technology officers, IT directors, and the project\\n            owners they name. Each department names 2 portal administrators.\\n          </p>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            How to request a project\\n          </h2>\\n          <ol class=\\"cf-ordered-list\\">\\n            <li>Sign in to the portal with your office account.</li>\\n            <li>Select <strong>Request a project</strong>.</li>\\n            <li>\\n              Enter the department, workload, environment, and cost center.\\n            </li>\\n            <li>\\n              Select <strong>Submit request</strong>. The platform team replies\\n              in 2 business days.\\n            </li>\\n          </ol>\\n        </section>\\n      </div>\\n      <cf-key-value-list variant=\\"inline\\">\\n        <cf-key-value-list-row label=\\"Team\\">Records office platform team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Mailbox\\">Records office mailbox</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Web\\">Project portal</cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Internal | OFC-FS-001 | Updated October 30, 2026\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var ot=t({Sample1:()=>G,__namedExportsOrder:()=>ct,default:()=>st}),st,G,ct;function lt(){return(lt=e((()=>{n(),st={render:r,title:`Examples/Ownership chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"Which company owns which, and how much of it. It is a [`diagram-canvas`](?path=/docs/components-diagram-diagram-canvas--docs) that runs down, with the share as the label of each [`connector`](?path=/docs/components-diagram-connector--docs). A dashed line is a part and a solid line the whole. The companies are made up."}},confection:{guidance:``,components:{},events:[]}}},G={name:`A holding and three companies`,args:{innerHTML:`<cf-diagram-canvas
  direction="down"
  label="The holding owns all of Brightcart and Coinwell, and part of Northhaul"
>
  <cf-diagram-node
    id="own-top"
    label="Orchard Holding"
    icon="briefcase"
    emphasis="strong"
  ></cf-diagram-node>
  <cf-diagram-node id="own-shop" label="Brightcart" color="2">
    <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect
        width="24"
        height="24"
        rx="6"
        fill="var(--cf-color-dataviz-categorical-2)"
      />
      <path d="M6 8h12l-1.5 8h-9z" fill="white" />
    </svg>
  </cf-diagram-node>
  <cf-diagram-node id="own-pay" label="Coinwell" color="5">
    <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="9"
        cy="12"
        r="7"
        fill="var(--cf-color-dataviz-categorical-5)"
      />
      <circle
        cx="16"
        cy="12"
        r="6"
        fill="var(--cf-color-dataviz-categorical-4)"
        fill-opacity="0.85"
      />
    </svg>
  </cf-diagram-node>
  <cf-diagram-node id="own-ship" label="Northhaul" color="1" badge="New">
    <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1l11 21H1z" fill="var(--cf-color-dataviz-categorical-1)" />
      <path d="M12 9l5 10H7z" fill="white" />
    </svg>
  </cf-diagram-node>
  <cf-connector from="own-top" to="own-shop" label="100%"></cf-connector>
  <cf-connector from="own-top" to="own-pay" label="100%"></cf-connector>
  <cf-connector from="own-top" to="own-ship" label="35%" line="dashed"></cf-connector>
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ct=[`Sample1`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "A holding and three companies",
  "args": {
    "innerHTML": "<cf-diagram-canvas\\n  direction=\\"down\\"\\n  label=\\"The holding owns all of Brightcart and Coinwell, and part of Northhaul\\"\\n>\\n  <cf-diagram-node\\n    id=\\"own-top\\"\\n    label=\\"Orchard Holding\\"\\n    icon=\\"briefcase\\"\\n    emphasis=\\"strong\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node id=\\"own-shop\\" label=\\"Brightcart\\" color=\\"2\\">\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <rect\\n        width=\\"24\\"\\n        height=\\"24\\"\\n        rx=\\"6\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-2)\\"\\n      />\\n      <path d=\\"M6 8h12l-1.5 8h-9z\\" fill=\\"white\\" />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node id=\\"own-pay\\" label=\\"Coinwell\\" color=\\"5\\">\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <circle\\n        cx=\\"9\\"\\n        cy=\\"12\\"\\n        r=\\"7\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-5)\\"\\n      />\\n      <circle\\n        cx=\\"16\\"\\n        cy=\\"12\\"\\n        r=\\"6\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-4)\\"\\n        fill-opacity=\\"0.85\\"\\n      />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node id=\\"own-ship\\" label=\\"Northhaul\\" color=\\"1\\" badge=\\"New\\">\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <path d=\\"M12 1l11 21H1z\\" fill=\\"var(--cf-color-dataviz-categorical-1)\\" />\\n      <path d=\\"M12 9l5 10H7z\\" fill=\\"white\\" />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-connector from=\\"own-top\\" to=\\"own-shop\\" label=\\"100%\\"></cf-connector>\\n  <cf-connector from=\\"own-top\\" to=\\"own-pay\\" label=\\"100%\\"></cf-connector>\\n  <cf-connector from=\\"own-top\\" to=\\"own-ship\\" label=\\"35%\\" line=\\"dashed\\"></cf-connector>\\n</cf-diagram-canvas>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...G.parameters?.docs?.source}}}})))()}var ut=t({Sample1:()=>K,Sample2:()=>q,__namedExportsOrder:()=>en,default:()=>dt}),dt,K,q,en;function tn(){return(tn=e((()=>{n(),dt={render:r,title:`Examples/Policy document`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A policy with an owner, a review date and numbered clauses. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`document-control-block`](?path=/docs/components-document-document-control-block--docs), and an [`ordered-list`](?path=/docs/components-content-ordered-list--docs) whose levels number the clauses."}},confection:{guidance:``,components:{},events:[]}}},K={name:`First page of a policy`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page"
    aria-label="Project naming standard, page 1 of 3"
  >
    <div class="cf-document-page__body">
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        role="img"
        aria-label="Logo"
      >
        <rect
          width="48"
          height="48"
          rx="10"
          style="fill: var(--cf-color-dataviz-categorical-1)"
        ></rect>
        <circle
          cx="24"
          cy="24"
          r="11"
          style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
        ></circle>
        <circle
          cx="24"
          cy="24"
          r="3"
          style="fill: var(--cf-color-text-on-brand)"
        ></circle>
      </svg>
      <header class="cf-stack">
        <p class="cf-eyebrow-label">Records office</p>
        <h1 class="cf-heading cf-heading--headline-lg">
          Project naming standard
        </h1>
      </header>
      <div class="cf-document-control-block">
        <dl class="cf-document-control-block__facts">
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Document ID</dt>
            <dd class="cf-document-control-block__value cf-document-control-block__value--figure">
              PLAT-STD-009
            </dd>
          </div>
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Version</dt>
            <dd class="cf-document-control-block__value cf-document-control-block__value--figure">
              1.0
            </dd>
          </div>
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Effective date</dt>
            <dd class="cf-document-control-block__value">November 16, 2026</dd>
          </div>
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Owner</dt>
            <dd class="cf-document-control-block__value">
              Records office platform team lead
            </dd>
          </div>
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Approved by</dt>
            <dd class="cf-document-control-block__value">
              Chief Technology Officer
            </dd>
          </div>
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Next review</dt>
            <dd class="cf-document-control-block__value">November 16, 2027</dd>
          </div>
        </dl>
      </div>
      <ol class="cf-ordered-list cf-ordered-list--spaced" start="1">
        <li>
          <h2 class="cf-heading cf-heading--title-md">Purpose</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              This standard sets how every project is named, so that the
              department, the workload, and the environment are readable from
              the project ID.
            </li>
          </ol>
        </li>
        <li>
          <h2 class="cf-heading cf-heading--title-md">Scope</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              This standard covers every project created on or after November
              16, 2026.
            </li>
            <li>
              This standard does not cover projects in the legacy organization.
            </li>
            <li>
              In this standard:
              <ol class="cf-ordered-list cf-ordered-list--nested">
                <li><strong>Must</strong> means the rule is required.</li>
                <li>
                  <strong>Should</strong> means the rule is expected, and a team
                  that does not follow it records the reason.
                </li>
                <li><strong>May</strong> means the choice is the team's.</li>
              </ol>
            </li>
          </ol>
        </li>
      </ol>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">1</span><span> of
            </span><span class="cf-page-number__total">3</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},q={name:`Second page of a policy`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page"
    aria-label="Project naming standard, page 2 of 3"
  >
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          PLAT-STD-009 Project naming standard
        </p>
        <p class="cf-running-header-and-footer__end">Version 1.0</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <ol class="cf-ordered-list cf-ordered-list--spaced" start="3">
        <li>
          <h2 class="cf-heading cf-heading--title-md">Definitions</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              <strong>Project ID</strong> is the unique name of a project, such
              as parks-portal-prod.
            </li>
            <li>
              <strong>Department code</strong> is the lowercase abbreviation of
              a department: parks, library, transit, or water.
            </li>
            <li>
              <strong>Workload name</strong> is the name of the service that the
              project runs, such as portal.
            </li>
            <li>
              <strong>Environment</strong> is the stage of the workload: dev,
              test, stage, or prod.
            </li>
          </ol>
        </li>
        <li>
          <h2 class="cf-heading cf-heading--title-md">Requirements</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              Every project ID must have the form
              department-workload-environment.
            </li>
            <li>The department code must be the code defined in clause 3b.</li>
            <li>
              The workload name must use lowercase letters, digits, and hyphens,
              and must have at most 20 characters.
            </li>
            <li>The environment must be dev, test, stage, or prod.</li>
            <li>The project display name must equal the project ID.</li>
          </ol>
        </li>
      </ol>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">2</span><span> of
            </span><span class="cf-page-number__total">3</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},en=[`Sample1`,`Sample2`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "First page of a policy",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page\\"\\n    aria-label=\\"Project naming standard, page 1 of 3\\"\\n  >\\n    <div class=\\"cf-document-page__body\\">\\n      <svg\\n        width=\\"48\\"\\n        height=\\"48\\"\\n        viewBox=\\"0 0 48 48\\"\\n        role=\\"img\\"\\n        aria-label=\\"Logo\\"\\n      >\\n        <rect\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          rx=\\"10\\"\\n          style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n        ></rect>\\n        <circle\\n          cx=\\"24\\"\\n          cy=\\"24\\"\\n          r=\\"11\\"\\n          style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n        ></circle>\\n        <circle\\n          cx=\\"24\\"\\n          cy=\\"24\\"\\n          r=\\"3\\"\\n          style=\\"fill: var(--cf-color-text-on-brand)\\"\\n        ></circle>\\n      </svg>\\n      <header class=\\"cf-stack\\">\\n        <p class=\\"cf-eyebrow-label\\">Records office</p>\\n        <h1 class=\\"cf-heading cf-heading--headline-lg\\">\\n          Project naming standard\\n        </h1>\\n      </header>\\n      <div class=\\"cf-document-control-block\\">\\n        <dl class=\\"cf-document-control-block__facts\\">\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Document ID</dt>\\n            <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n              PLAT-STD-009\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Version</dt>\\n            <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n              1.0\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Effective date</dt>\\n            <dd class=\\"cf-document-control-block__value\\">November 16, 2026</dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Owner</dt>\\n            <dd class=\\"cf-document-control-block__value\\">\\n              Records office platform team lead\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Approved by</dt>\\n            <dd class=\\"cf-document-control-block__value\\">\\n              Chief Technology Officer\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Next review</dt>\\n            <dd class=\\"cf-document-control-block__value\\">November 16, 2027</dd>\\n          </div>\\n        </dl>\\n      </div>\\n      <ol class=\\"cf-ordered-list cf-ordered-list--spaced\\" start=\\"1\\">\\n        <li>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Purpose</h2>\\n          <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n            <li>\\n              This standard sets how every project is named, so that the\\n              department, the workload, and the environment are readable from\\n              the project ID.\\n            </li>\\n          </ol>\\n        </li>\\n        <li>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Scope</h2>\\n          <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n            <li>\\n              This standard covers every project created on or after November\\n              16, 2026.\\n            </li>\\n            <li>\\n              This standard does not cover projects in the legacy organization.\\n            </li>\\n            <li>\\n              In this standard:\\n              <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n                <li><strong>Must</strong> means the rule is required.</li>\\n                <li>\\n                  <strong>Should</strong> means the rule is expected, and a team\\n                  that does not follow it records the reason.\\n                </li>\\n                <li><strong>May</strong> means the choice is the team's.</li>\\n              </ol>\\n            </li>\\n          </ol>\\n        </li>\\n      </ol>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page\\n            </span><span class=\\"cf-page-number__current\\">1</span><span> of\\n            </span><span class=\\"cf-page-number__total\\">3</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Second page of a policy",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page\\"\\n    aria-label=\\"Project naming standard, page 2 of 3\\"\\n  >\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          PLAT-STD-009 Project naming standard\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Version 1.0</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <ol class=\\"cf-ordered-list cf-ordered-list--spaced\\" start=\\"3\\">\\n        <li>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Definitions</h2>\\n          <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n            <li>\\n              <strong>Project ID</strong> is the unique name of a project, such\\n              as parks-portal-prod.\\n            </li>\\n            <li>\\n              <strong>Department code</strong> is the lowercase abbreviation of\\n              a department: parks, library, transit, or water.\\n            </li>\\n            <li>\\n              <strong>Workload name</strong> is the name of the service that the\\n              project runs, such as portal.\\n            </li>\\n            <li>\\n              <strong>Environment</strong> is the stage of the workload: dev,\\n              test, stage, or prod.\\n            </li>\\n          </ol>\\n        </li>\\n        <li>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Requirements</h2>\\n          <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n            <li>\\n              Every project ID must have the form\\n              department-workload-environment.\\n            </li>\\n            <li>The department code must be the code defined in clause 3b.</li>\\n            <li>\\n              The workload name must use lowercase letters, digits, and hyphens,\\n              and must have at most 20 characters.\\n            </li>\\n            <li>The environment must be dev, test, stage, or prod.</li>\\n            <li>The project display name must equal the project ID.</li>\\n          </ol>\\n        </li>\\n      </ol>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span>Page\\n            </span><span class=\\"cf-page-number__current\\">2</span><span> of\\n            </span><span class=\\"cf-page-number__total\\">3</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var nn=t({Sample1:()=>J,Sample2:()=>Y,__namedExportsOrder:()=>an,default:()=>rn}),rn,J,Y,an;function on(){return(on=e((()=>{n(),rn={render:r,title:`Examples/Revision history table`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The approved versions of a document, the newest first, with a [`tag`](?path=/docs/components-status-tag--docs) on the current one. It is a [`heading`](?path=/docs/components-content-heading--docs) and a [`table`](?path=/docs/components-data-display-table--docs)."}},confection:{guidance:``,components:{},events:[]}}},J={name:`Three versions`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Revision
    history</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <section class="cf-stack" aria-labelledby="rev-heading-a">
      <h2 class="cf-heading cf-heading--headline-md" id="rev-heading-a">
        Revision history
      </h2>
      <div
        class="cf-table__wrapper"
        tabindex="0"
        role="region"
        aria-labelledby="rev-heading-a"
      >
        <table class="cf-table cf-table--compact">
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              <th scope="col" class="cf-table__header-cell">Version</th>
              <th scope="col" class="cf-table__header-cell">Date</th>
              <th scope="col" class="cf-table__header-cell">Change</th>
              <th scope="col" class="cf-table__header-cell">Approved by</th>
            </tr>
          </thead>
          <tbody class="cf-table__body">
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.2
              </th>
              <td class="cf-table__cell" data-label="Date">
                Oct&nbsp;30,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                Added clause 4.6 on label values.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.1
              </th>
              <td class="cf-table__cell" data-label="Date">
                Aug&nbsp;14,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                Clarified the scope in clause 1.2 to include container services.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.0
              </th>
              <td class="cf-table__cell" data-label="Date">
                May&nbsp;7,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                First approved version.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Technology Officer
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span>Page
    </span><span class="cf-page-number__current">5</span><span> of
    </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y={name:`Newest version marked current`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Revision
    history</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <section class="cf-stack" aria-labelledby="rev-heading-b">
      <h2 class="cf-heading cf-heading--headline-md" id="rev-heading-b">
        Revision history
      </h2>
      <div
        class="cf-table__wrapper"
        tabindex="0"
        role="region"
        aria-labelledby="rev-heading-b"
      >
        <table class="cf-table cf-table--compact">
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              <th scope="col" class="cf-table__header-cell">Version</th>
              <th scope="col" class="cf-table__header-cell">Date</th>
              <th scope="col" class="cf-table__header-cell">Change</th>
              <th scope="col" class="cf-table__header-cell">Approved by</th>
            </tr>
          </thead>
          <tbody class="cf-table__body">
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.2
                <cf-tag label="Current"></cf-tag>
              </th>
              <td class="cf-table__cell" data-label="Date">
                Oct&nbsp;30,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                Added clause 4.6 on label values.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.1
              </th>
              <td class="cf-table__cell" data-label="Date">
                Aug&nbsp;14,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                Clarified the scope in clause 1.2 to include container services.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.0
              </th>
              <td class="cf-table__cell" data-label="Date">
                May&nbsp;7,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                First approved version.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Technology Officer
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span>Page
    </span><span class="cf-page-number__current">5</span><span> of
    </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},an=[`Sample1`,`Sample2`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Three versions",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Revision\\n    history</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <section class=\\"cf-stack\\" aria-labelledby=\\"rev-heading-a\\">\\n      <h2 class=\\"cf-heading cf-heading--headline-md\\" id=\\"rev-heading-a\\">\\n        Revision history\\n      </h2>\\n      <div\\n        class=\\"cf-table__wrapper\\"\\n        tabindex=\\"0\\"\\n        role=\\"region\\"\\n        aria-labelledby=\\"rev-heading-a\\"\\n      >\\n        <table class=\\"cf-table cf-table--compact\\">\\n          <thead class=\\"cf-table__head\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Version</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Date</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Change</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Approved by</th>\\n            </tr>\\n          </thead>\\n          <tbody class=\\"cf-table__body\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.2\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                Oct&nbsp;30,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                Added clause 4.6 on label values.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Information Security Officer\\n              </td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.1\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                Aug&nbsp;14,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                Clarified the scope in clause 1.2 to include container services.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Information Security Officer\\n              </td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.0\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                May&nbsp;7,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                First approved version.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Technology Officer\\n              </td>\\n            </tr>\\n          </tbody>\\n        </table>\\n      </div>\\n    </section>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span>Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span> of\\n    </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Newest version marked current",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Revision\\n    history</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <section class=\\"cf-stack\\" aria-labelledby=\\"rev-heading-b\\">\\n      <h2 class=\\"cf-heading cf-heading--headline-md\\" id=\\"rev-heading-b\\">\\n        Revision history\\n      </h2>\\n      <div\\n        class=\\"cf-table__wrapper\\"\\n        tabindex=\\"0\\"\\n        role=\\"region\\"\\n        aria-labelledby=\\"rev-heading-b\\"\\n      >\\n        <table class=\\"cf-table cf-table--compact\\">\\n          <thead class=\\"cf-table__head\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Version</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Date</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Change</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Approved by</th>\\n            </tr>\\n          </thead>\\n          <tbody class=\\"cf-table__body\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.2\\n                <cf-tag label=\\"Current\\"></cf-tag>\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                Oct&nbsp;30,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                Added clause 4.6 on label values.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Information Security Officer\\n              </td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.1\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                Aug&nbsp;14,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                Clarified the scope in clause 1.2 to include container services.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Information Security Officer\\n              </td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.0\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                May&nbsp;7,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                First approved version.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Technology Officer\\n              </td>\\n            </tr>\\n          </tbody>\\n        </table>\\n      </div>\\n    </section>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span>Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span> of\\n    </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Y.parameters?.docs?.source}}}})))()}var sn=t({Sample1:()=>X,__namedExportsOrder:()=>ln,default:()=>cn}),cn,X,ln;function un(){return(un=e((()=>{n(),cn={render:r,title:`Examples/Supply chain`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:'Who delivers what to whom, and where it is stuck. It is a [`diagram-canvas`](?path=/docs/components-diagram-diagram-canvas--docs) with one [`diagram-node`](?path=/docs/components-diagram-diagram-node--docs) for each company. The connector with `state="broken"` shows a delivery that does not arrive. The companies are made up.'}},confection:{guidance:``,components:{},events:[]}}},X={name:`Two suppliers, a factory and two ways to sell`,args:{innerHTML:`<cf-diagram-canvas label="Two suppliers deliver to the factory, which delivers to two shops">
  <cf-diagram-node
    id="chain-wood"
    label="Mapleworks"
    detail="Wood, 60% of the cost"
    color="8"
  >
    <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="10"
        height="10"
        fill="var(--cf-color-dataviz-categorical-8)"
      />
      <rect
        x="13"
        y="1"
        width="10"
        height="10"
        rx="5"
        fill="var(--cf-color-dataviz-categorical-8)"
      />
      <rect
        x="1"
        y="13"
        width="10"
        height="10"
        rx="5"
        fill="var(--cf-color-dataviz-categorical-8)"
      />
      <rect
        x="13"
        y="13"
        width="10"
        height="10"
        fill="var(--cf-color-dataviz-categorical-8)"
      />
    </svg>
  </cf-diagram-node>
  <cf-diagram-node
    id="chain-cloth"
    label="Fibra"
    detail="Cloth, 25% of the cost"
    color="7"
  >
    <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2 6c5-5 15 5 20 0M2 12c5-5 15 5 20 0M2 18c5-5 15 5 20 0"
        fill="none"
        stroke="var(--cf-color-dataviz-categorical-7)"
        stroke-width="3"
        stroke-linecap="round"
      />
    </svg>
  </cf-diagram-node>
  <cf-diagram-node
    id="chain-factory"
    label="Our factory"
    icon="wrench"
    emphasis="strong"
    detail="Chairs"
  ></cf-diagram-node>
  <cf-diagram-node
    id="chain-shop"
    label="Brightcart"
    detail="Sells online"
    color="2"
  >
    <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect
        width="24"
        height="24"
        rx="6"
        fill="var(--cf-color-dataviz-categorical-2)"
      />
      <path d="M6 8h12l-1.5 8h-9z" fill="white" />
    </svg>
  </cf-diagram-node>
  <cf-diagram-node
    id="chain-store"
    label="Own stores"
    icon="bag"
    detail="12 stores"
  ></cf-diagram-node>
  <cf-connector from="chain-wood" to="chain-factory" label="Weekly" color="8"></cf-connector>
  <cf-connector
    from="chain-cloth"
    to="chain-factory"
    label="Monthly"
    color="7"
    state="broken"
  ></cf-connector>
  <cf-connector from="chain-factory" to="chain-shop" color="2"></cf-connector>
  <cf-connector from="chain-factory" to="chain-store"></cf-connector>
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ln=[`Sample1`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Two suppliers, a factory and two ways to sell",
  "args": {
    "innerHTML": "<cf-diagram-canvas label=\\"Two suppliers deliver to the factory, which delivers to two shops\\">\\n  <cf-diagram-node\\n    id=\\"chain-wood\\"\\n    label=\\"Mapleworks\\"\\n    detail=\\"Wood, 60% of the cost\\"\\n    color=\\"8\\"\\n  >\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <rect\\n        x=\\"1\\"\\n        y=\\"1\\"\\n        width=\\"10\\"\\n        height=\\"10\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-8)\\"\\n      />\\n      <rect\\n        x=\\"13\\"\\n        y=\\"1\\"\\n        width=\\"10\\"\\n        height=\\"10\\"\\n        rx=\\"5\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-8)\\"\\n      />\\n      <rect\\n        x=\\"1\\"\\n        y=\\"13\\"\\n        width=\\"10\\"\\n        height=\\"10\\"\\n        rx=\\"5\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-8)\\"\\n      />\\n      <rect\\n        x=\\"13\\"\\n        y=\\"13\\"\\n        width=\\"10\\"\\n        height=\\"10\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-8)\\"\\n      />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"chain-cloth\\"\\n    label=\\"Fibra\\"\\n    detail=\\"Cloth, 25% of the cost\\"\\n    color=\\"7\\"\\n  >\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <path\\n        d=\\"M2 6c5-5 15 5 20 0M2 12c5-5 15 5 20 0M2 18c5-5 15 5 20 0\\"\\n        fill=\\"none\\"\\n        stroke=\\"var(--cf-color-dataviz-categorical-7)\\"\\n        stroke-width=\\"3\\"\\n        stroke-linecap=\\"round\\"\\n      />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"chain-factory\\"\\n    label=\\"Our factory\\"\\n    icon=\\"wrench\\"\\n    emphasis=\\"strong\\"\\n    detail=\\"Chairs\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"chain-shop\\"\\n    label=\\"Brightcart\\"\\n    detail=\\"Sells online\\"\\n    color=\\"2\\"\\n  >\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <rect\\n        width=\\"24\\"\\n        height=\\"24\\"\\n        rx=\\"6\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-2)\\"\\n      />\\n      <path d=\\"M6 8h12l-1.5 8h-9z\\" fill=\\"white\\" />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"chain-store\\"\\n    label=\\"Own stores\\"\\n    icon=\\"bag\\"\\n    detail=\\"12 stores\\"\\n  ></cf-diagram-node>\\n  <cf-connector from=\\"chain-wood\\" to=\\"chain-factory\\" label=\\"Weekly\\" color=\\"8\\"></cf-connector>\\n  <cf-connector\\n    from=\\"chain-cloth\\"\\n    to=\\"chain-factory\\"\\n    label=\\"Monthly\\"\\n    color=\\"7\\"\\n    state=\\"broken\\"\\n  ></cf-connector>\\n  <cf-connector from=\\"chain-factory\\" to=\\"chain-shop\\" color=\\"2\\"></cf-connector>\\n  <cf-connector from=\\"chain-factory\\" to=\\"chain-store\\"></cf-connector>\\n</cf-diagram-canvas>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var dn=t({Sample1:()=>Z,__namedExportsOrder:()=>tr,default:()=>er}),er,Z,tr;function nr(){return(nr=e((()=>{n(),er={render:r,title:`Examples/System with partners`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A system that hands work to other companies, each with its own logo and color. It is a [`diagram-canvas`](?path=/docs/components-diagram-diagram-canvas--docs) with a [`diagram-group`](?path=/docs/components-diagram-diagram-group--docs) for our side and one for the partners. The logo of a company goes into the slot [`icon`](?path=/docs/components-media-icon--docs) of its [`diagram-node`](?path=/docs/components-diagram-diagram-node--docs), and the connector to it has the same color. The companies are made up."}},confection:{guidance:``,components:{},events:[]}}},Z={name:`An online shop and three partners`,args:{innerHTML:`<cf-diagram-canvas label="Brightcart takes an order. Coinwell takes the money, Northhaul brings the parcel, and Pingpost tells the customer.">
  <cf-diagram-node id="shop-customer" label="Customer" icon="person"></cf-diagram-node>
  <cf-diagram-group label="Brightcart" detail="Our own systems" color="2">
    <cf-diagram-node
      id="shop-site"
      label="Online shop"
      detail="Website"
      color="2"
    >
      <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
        <rect
          width="24"
          height="24"
          rx="6"
          fill="var(--cf-color-dataviz-categorical-2)"
        />
        <path d="M6 8h12l-1.5 8h-9z" fill="white" />
      </svg>
    </cf-diagram-node>
    <cf-diagram-node id="shop-orders" label="Orders" icon="server"></cf-diagram-node>
  </cf-diagram-group>
  <cf-diagram-group label="Partners" border="dashed">
    <cf-diagram-node id="shop-pay" label="Coinwell" detail="Payments" color="5">
      <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle
          cx="9"
          cy="12"
          r="7"
          fill="var(--cf-color-dataviz-categorical-5)"
        />
        <circle
          cx="16"
          cy="12"
          r="6"
          fill="var(--cf-color-dataviz-categorical-4)"
          fill-opacity="0.85"
        />
      </svg>
    </cf-diagram-node>
    <cf-diagram-node
      id="shop-ship"
      label="Northhaul"
      detail="Delivery"
      color="1"
    >
      <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1l11 21H1z" fill="var(--cf-color-dataviz-categorical-1)" />
        <path d="M12 9l5 10H7z" fill="white" />
      </svg>
    </cf-diagram-node>
    <cf-diagram-node
      id="shop-mail"
      label="Pingpost"
      detail="Messages"
      color="3"
    >
      <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="11"
          fill="var(--cf-color-dataviz-categorical-3)"
        />
        <path d="M5 9l7 5 7-5v7H5z" fill="white" />
      </svg>
    </cf-diagram-node>
  </cf-diagram-group>
  <cf-connector from="shop-customer" to="shop-site"></cf-connector>
  <cf-connector from="shop-site" to="shop-orders"></cf-connector>
  <cf-connector from="shop-orders" to="shop-pay" label="Charge" color="5"></cf-connector>
  <cf-connector from="shop-orders" to="shop-ship" label="Parcel" color="1"></cf-connector>
  <cf-connector
    from="shop-orders"
    to="shop-mail"
    label="Order sent"
    line="dashed"
    color="3"
  ></cf-connector>
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},tr=[`Sample1`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "An online shop and three partners",
  "args": {
    "innerHTML": "<cf-diagram-canvas label=\\"Brightcart takes an order. Coinwell takes the money, Northhaul brings the parcel, and Pingpost tells the customer.\\">\\n  <cf-diagram-node id=\\"shop-customer\\" label=\\"Customer\\" icon=\\"person\\"></cf-diagram-node>\\n  <cf-diagram-group label=\\"Brightcart\\" detail=\\"Our own systems\\" color=\\"2\\">\\n    <cf-diagram-node\\n      id=\\"shop-site\\"\\n      label=\\"Online shop\\"\\n      detail=\\"Website\\"\\n      color=\\"2\\"\\n    >\\n      <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n        <rect\\n          width=\\"24\\"\\n          height=\\"24\\"\\n          rx=\\"6\\"\\n          fill=\\"var(--cf-color-dataviz-categorical-2)\\"\\n        />\\n        <path d=\\"M6 8h12l-1.5 8h-9z\\" fill=\\"white\\" />\\n      </svg>\\n    </cf-diagram-node>\\n    <cf-diagram-node id=\\"shop-orders\\" label=\\"Orders\\" icon=\\"server\\"></cf-diagram-node>\\n  </cf-diagram-group>\\n  <cf-diagram-group label=\\"Partners\\" border=\\"dashed\\">\\n    <cf-diagram-node id=\\"shop-pay\\" label=\\"Coinwell\\" detail=\\"Payments\\" color=\\"5\\">\\n      <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n        <circle\\n          cx=\\"9\\"\\n          cy=\\"12\\"\\n          r=\\"7\\"\\n          fill=\\"var(--cf-color-dataviz-categorical-5)\\"\\n        />\\n        <circle\\n          cx=\\"16\\"\\n          cy=\\"12\\"\\n          r=\\"6\\"\\n          fill=\\"var(--cf-color-dataviz-categorical-4)\\"\\n          fill-opacity=\\"0.85\\"\\n        />\\n      </svg>\\n    </cf-diagram-node>\\n    <cf-diagram-node\\n      id=\\"shop-ship\\"\\n      label=\\"Northhaul\\"\\n      detail=\\"Delivery\\"\\n      color=\\"1\\"\\n    >\\n      <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n        <path d=\\"M12 1l11 21H1z\\" fill=\\"var(--cf-color-dataviz-categorical-1)\\" />\\n        <path d=\\"M12 9l5 10H7z\\" fill=\\"white\\" />\\n      </svg>\\n    </cf-diagram-node>\\n    <cf-diagram-node\\n      id=\\"shop-mail\\"\\n      label=\\"Pingpost\\"\\n      detail=\\"Messages\\"\\n      color=\\"3\\"\\n    >\\n      <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n        <circle\\n          cx=\\"12\\"\\n          cy=\\"12\\"\\n          r=\\"11\\"\\n          fill=\\"var(--cf-color-dataviz-categorical-3)\\"\\n        />\\n        <path d=\\"M5 9l7 5 7-5v7H5z\\" fill=\\"white\\" />\\n      </svg>\\n    </cf-diagram-node>\\n  </cf-diagram-group>\\n  <cf-connector from=\\"shop-customer\\" to=\\"shop-site\\"></cf-connector>\\n  <cf-connector from=\\"shop-site\\" to=\\"shop-orders\\"></cf-connector>\\n  <cf-connector from=\\"shop-orders\\" to=\\"shop-pay\\" label=\\"Charge\\" color=\\"5\\"></cf-connector>\\n  <cf-connector from=\\"shop-orders\\" to=\\"shop-ship\\" label=\\"Parcel\\" color=\\"1\\"></cf-connector>\\n  <cf-connector\\n    from=\\"shop-orders\\"\\n    to=\\"shop-mail\\"\\n    label=\\"Order sent\\"\\n    line=\\"dashed\\"\\n    color=\\"3\\"\\n  ></cf-connector>\\n</cf-diagram-canvas>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}var rr=t({Sample1:()=>Q,Sample2:()=>$,__namedExportsOrder:()=>ar,default:()=>ir}),ir,Q,$,ar;function or(){return(or=e((()=>{n(),ir={render:r,title:`Examples/Value to copy`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A value that a reader needs somewhere else, with a button that copies it. The [`button`](?path=/docs/components-actions-button--docs) copies the text of the element that its setting `copy-from` points to, so the value is written once."}},confection:{guidance:``,components:{},events:[]}}},Q={name:`Identifiers of a project`,args:{innerHTML:`<cf-key-value-list>
  <cf-key-value-list-row label="Project ID">
    <span class="cf-cluster cf-cluster--tight">
      <span class="cf-monospace-text" id="copy-project-id">
        records-storefront-prod
      </span>
      <cf-button
        show="icon"
        variant="tertiary"
        size="sm"
        label="Copy project ID"
        copy-from="#copy-project-id"
      ></cf-button>
    </span>
  </cf-key-value-list-row>
  <cf-key-value-list-row label="Billing account ID">
    <span class="cf-cluster cf-cluster--tight">
      <span class="cf-monospace-text" id="copy-billing-id">
        01F867-99257B-001217
      </span>
      <cf-button
        show="icon"
        variant="tertiary"
        size="sm"
        label="Copy billing account ID"
        copy-from="#copy-billing-id"
      ></cf-button>
    </span>
  </cf-key-value-list-row>
</cf-key-value-list>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},$={name:`One value with a labeled button`,args:{innerHTML:`<div class="cf-cluster">
  <span class="cf-monospace-text" id="copy-endpoint">
    https://api.example.test/v2/projects
  </span>
  <cf-button
    variant="secondary"
    label="Copy endpoint"
    copy-from="#copy-endpoint"
  ></cf-button>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ar=[`Sample1`,`Sample2`],Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Identifiers of a project",
  "args": {
    "innerHTML": "<cf-key-value-list>\\n  <cf-key-value-list-row label=\\"Project ID\\">\\n    <span class=\\"cf-cluster cf-cluster--tight\\">\\n      <span class=\\"cf-monospace-text\\" id=\\"copy-project-id\\">\\n        records-storefront-prod\\n      </span>\\n      <cf-button\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        label=\\"Copy project ID\\"\\n        copy-from=\\"#copy-project-id\\"\\n      ></cf-button>\\n    </span>\\n  </cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Billing account ID\\">\\n    <span class=\\"cf-cluster cf-cluster--tight\\">\\n      <span class=\\"cf-monospace-text\\" id=\\"copy-billing-id\\">\\n        01F867-99257B-001217\\n      </span>\\n      <cf-button\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        label=\\"Copy billing account ID\\"\\n        copy-from=\\"#copy-billing-id\\"\\n      ></cf-button>\\n    </span>\\n  </cf-key-value-list-row>\\n</cf-key-value-list>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "One value with a labeled button",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\">\\n  <span class=\\"cf-monospace-text\\" id=\\"copy-endpoint\\">\\n    https://api.example.test/v2/projects\\n  </span>\\n  <cf-button\\n    variant=\\"secondary\\"\\n    label=\\"Copy endpoint\\"\\n    copy-from=\\"#copy-endpoint\\"\\n  ></cf-button>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}export{ee as architecture_sheet_stories_exports,ne as decision_request_stories_exports,ie as document_title_block_stories_exports,ae as executive_summary_stories_exports,ce as findings_summary_stories_exports,o as init_architecture_sheet_stories,u as init_decision_request_stories,h as init_document_title_block_stories,se as init_executive_summary_stories,de as init_findings_summary_stories,T as init_letter_document_stories,A as init_letterhead_stories,F as init_memo_document_stories,B as init_newsletter_stories,W as init_one_pager_stories,lt as init_ownership_chart_stories,tn as init_policy_document_stories,on as init_revision_history_table_stories,un as init_supply_chain_stories,nr as init_system_with_partners_stories,or as init_value_to_copy_stories,et as letter_document_stories_exports,tt as letterhead_stories_exports,nt as memo_document_stories_exports,rt as newsletter_stories_exports,it as one_pager_stories_exports,ot as ownership_chart_stories_exports,ut as policy_document_stories_exports,nn as revision_history_table_stories_exports,sn as supply_chain_stories_exports,dn as system_with_partners_stories_exports,rr as value_to_copy_stories_exports};