import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>s,default:()=>te}),te,i,a,o,s;function ne(){return(ne=e((()=>{n(),te={render:r,title:`Components/Document/Address block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An address block shows a name and a mailing address as short lines of text.

\`.cf-address-block\``}},confection:{guidance:`## When to use

- Show the recipient of a letter in the position of the window of a #10 double-window envelope.
- Show the sender address in a letterhead or the contact address of an office in a footer.

## When not to use

- Entering an address in a form: use [\`address-entry\`](?path=/docs/components-inputs-address-entry--docs).
- A phone number or email address alone: write it as text.
- Facts about a record, such as an owner and a date: use [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs).

## Content rules

1. A recipient address has at most 4 lines: name and title, organization, street address, and city and ZIP.
2. Use the two-letter state code and the ZIP code: "New York, NY 10001".
3. Write the title before the organization: "Ms. Priya Raman, Director" then "Harbor Supply Company".
4. Write no punctuation at the end of a line.
5. The window variant is the same text, placed so that it shows through the window of the envelope when the letter is folded in thirds.

## Accessibility

- 1.3.1 Info and relationships: the block is an \`address\` element. The \`address\` element names contact information for the nearest article or the body.
- 1.4.3 Contrast (minimum): [\`color.text.secondary\`](?path=/story/tokens-colors--all) at 9.75 pt meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.4 Resize text: lines wrap at 200 percent text and do not overflow.
- ARIA pattern: none.

## Related items

- [\`letterhead\`](?path=/docs/examples-letterhead--docs): uses the compact variant for the sender.
- [\`address-entry\`](?path=/docs/components-inputs-address-entry--docs): the form that collects an address.
- [\`signature-block\`](?path=/docs/components-document-signature-block--docs): the sender name at the end of a letter.
- [\`letter-document\`](?path=/docs/examples-letter-document--docs): places the window variant.`,components:{},events:[]}}},i={name:`Default address with a label`,args:{innerHTML:`<address class="cf-address-block">
  <p class="cf-address-block__label">Mailing address</p>
  <p class="cf-address-block__name">Ms. Priya Raman, Director</p>
  <p class="cf-address-block__line">Parks department</p>
  <p class="cf-address-block__line">200 Sample Street</p>
  <p class="cf-address-block__line">Exampleville, CO 80001</p>
</address>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},a={name:`Window envelope address`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter">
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
        <p class="cf-address-block__name">Ms. Priya Raman, Director</p>
        <p class="cf-address-block__line">Parks department</p>
        <p class="cf-address-block__line">200 Sample Street</p>
        <p class="cf-address-block__line">Exampleville, CO 80001</p>
      </address>
      <p class="cf-paragraph">Dear Ms. Raman:</p>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},o={name:`Compact address for a sender`,args:{innerHTML:`<address class="cf-address-block cf-address-block--compact">
  <p class="cf-address-block__label">Return address</p>
  <p class="cf-address-block__name">Library district</p>
  <p class="cf-address-block__line">300 Sample Road</p>
  <p class="cf-address-block__line">Lakewood, CO 80215</p>
</address>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Default address with a label",
  "args": {
    "innerHTML": "<address class=\\"cf-address-block\\">\\n  <p class=\\"cf-address-block__label\\">Mailing address</p>\\n  <p class=\\"cf-address-block__name\\">Ms. Priya Raman, Director</p>\\n  <p class=\\"cf-address-block__line\\">Parks department</p>\\n  <p class=\\"cf-address-block__line\\">200 Sample Street</p>\\n  <p class=\\"cf-address-block__line\\">Exampleville, CO 80001</p>\\n</address>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "Window envelope address",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <address class=\\"cf-address-block cf-address-block--compact\\">\\n          <p class=\\"cf-address-block__name\\">Records office</p>\\n          <p class=\\"cf-address-block__line\\">100 Example Avenue</p>\\n          <p class=\\"cf-address-block__line\\">Exampleville, CO 80000</p>\\n          <p class=\\"cf-address-block__line\\">records.example</p>\\n        </address>\\n      </header>\\n      <p class=\\"cf-paragraph\\">November 2, 2026</p>\\n      <address class=\\"cf-address-block cf-address-block--window\\">\\n        <p class=\\"cf-address-block__name\\">Ms. Priya Raman, Director</p>\\n        <p class=\\"cf-address-block__line\\">Parks department</p>\\n        <p class=\\"cf-address-block__line\\">200 Sample Street</p>\\n        <p class=\\"cf-address-block__line\\">Exampleville, CO 80001</p>\\n      </address>\\n      <p class=\\"cf-paragraph\\">Dear Ms. Raman:</p>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Compact address for a sender",
  "args": {
    "innerHTML": "<address class=\\"cf-address-block cf-address-block--compact\\">\\n  <p class=\\"cf-address-block__label\\">Return address</p>\\n  <p class=\\"cf-address-block__name\\">Library district</p>\\n  <p class=\\"cf-address-block__line\\">300 Sample Road</p>\\n  <p class=\\"cf-address-block__line\\">Lakewood, CO 80215</p>\\n</address>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...o.parameters?.docs?.source}}}})))()}var re=t({Sample1:()=>c,Sample2:()=>l,Sample3:()=>u,__namedExportsOrder:()=>ae,default:()=>ie}),ie,c,l,u,ae;function oe(){return(oe=e((()=>{n(),ie={render:r,title:`Components/Document/Appendix section`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An appendix section holds the supporting data, method, or sources that a reader checks after reading the body of a report.

\`.cf-appendix-section\``}},confection:{guidance:`## When to use

- A full table that the body summarizes, such as cost by service project for every account in the quarterly cost report.
- The method and data sources of a calculation, such as how shared network costs are split between accounts.
- A list of every finding behind a [\`findings-summary\`](?path=/docs/examples-findings-summary--docs).
- A glossary of the terms a report uses.

## When not to use

- A fact the reader needs to understand the conclusion: place it in a [\`report-section\`](?path=/docs/components-document-report-section--docs).
- A finding, a recommendation, or a decision: these are always in the body.
- A table of 5 rows or fewer that supports one section: place it in that section.
- A page that is only a table: place the [\`table\`](?path=/docs/components-data-display-table--docs) on its own [\`document-page\`](?path=/docs/components-document-document-page--docs).

## Content rules

1. The \`heading\` names the content: "Cost by project", "Data sources". It does not say "Additional information".
2. The \`purpose\` sentence reads "This appendix lists the monthly cost of all 212 service projects that support Section 3."
3. A table in an appendix has a caption that names the subject and the period: "Service cost by project, third quarter of 2026".
4. A table has at most 8 columns. A wider data set is split into 2 tables that repeat the first column.
5. Numeric columns are right-aligned, use tabular figures, and have the same number of decimals in every row.
6. Dates in tables are ISO dates: 2026-09-30.
7. An appendix never holds a finding, a recommendation, or a decision that the body lacks.
8. The glossary defines each term in one sentence, with no use of a term that the glossary does not define.
9. Each source entry names the system, the dataset, the person or team that owns it, and the date it was read: "Cloud Billing export, dataset billing_export, owned by the Example Company support team, read 2026-10-02."

## Accessibility

- 1.3.1 Info and relationships: each table has a header row, a caption, and row headers where a row has a name.
- 1.3.2 Meaningful sequence: the reading order matches the visual order. Tables are not images.
- 2.4.4 Link purpose: a reference reads "Appendix A, Cost by project".
- 1.4.4 Resize text: the PDF uses real text so a reader can enlarge it, and the document is also available as a spreadsheet when a table has more than 100 rows.
- 3.1.3 Unusual words: the glossary defines terms.
- ARIA pattern: None.

## Related items

- [\`document-page\`](?path=/docs/components-document-document-page--docs): the sheet that holds the section.
- [\`report-section\`](?path=/docs/components-document-report-section--docs): the body sections that refer to appendices.
- [\`findings-summary\`](?path=/docs/examples-findings-summary--docs): its full list of findings is an appendix.
- [\`table\`](?path=/docs/components-data-display-table--docs), [\`numeric-cell\`](?path=/docs/components-data-display-numeric-cell--docs), [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): the content.
- [\`table-of-contents\`](?path=/docs/components-document-table-of-contents--docs): lists the appendices.`,components:{},events:[]}}},c={name:`Appendix with a data table`,args:{innerHTML:`<section class="cf-appendix-section" aria-label="Appendix A, Cost by project">
  <p class="cf-appendix-section__eyebrow">Appendix A</p>
  <h1 class="cf-appendix-section__heading">Cost by project</h1>
  <p class="cf-appendix-section__purpose">
    This appendix lists the quarterly cost of the projects that support Section
    3.
  </p>
  <div class="cf-appendix-section__content">
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Cost by project, third quarter of 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Project</th>
            <th scope="col" class="cf-table__header-cell">Department</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Q2 2026 (USD)
            </th>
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
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              parks-portal-prod
            </th>
            <td class="cf-table__cell">Parks department</td>
            <td class="cf-table__cell cf-numeric-cell">142,800</td>
            <td class="cf-table__cell cf-numeric-cell">151,900</td>
            <td class="cf-table__cell cf-numeric-cell">up 6.4 percent</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              transit-trip-planner-prod
            </th>
            <td class="cf-table__cell">Transit agency</td>
            <td class="cf-table__cell cf-numeric-cell">98,200</td>
            <td class="cf-table__cell cf-numeric-cell">104,700</td>
            <td class="cf-table__cell cf-numeric-cell">up 6.6 percent</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              library-catalog-prod
            </th>
            <td class="cf-table__cell">Library district</td>
            <td class="cf-table__cell cf-numeric-cell">76,500</td>
            <td class="cf-table__cell cf-numeric-cell">83,100</td>
            <td class="cf-table__cell cf-numeric-cell">up 8.6 percent</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              water-billing-prod
            </th>
            <td class="cf-table__cell">Water utility</td>
            <td class="cf-table__cell cf-numeric-cell">61,400</td>
            <td class="cf-table__cell cf-numeric-cell">79,800</td>
            <td class="cf-table__cell cf-numeric-cell">up 30.0 percent</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              parks-permits-prod
            </th>
            <td class="cf-table__cell">Parks department</td>
            <td class="cf-table__cell cf-numeric-cell">38,600</td>
            <td class="cf-table__cell cf-numeric-cell">41,200</td>
            <td class="cf-table__cell cf-numeric-cell">up 6.7 percent</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              shared-network
            </th>
            <td class="cf-table__cell">Shared services</td>
            <td class="cf-table__cell cf-numeric-cell">41,900</td>
            <td class="cf-table__cell cf-numeric-cell">38,200</td>
            <td class="cf-table__cell cf-numeric-cell">down 8.8 percent</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              transit-intake-prod
            </th>
            <td class="cf-table__cell">Transit agency</td>
            <td class="cf-table__cell cf-numeric-cell">35,900</td>
            <td class="cf-table__cell cf-numeric-cell">37,600</td>
            <td class="cf-table__cell cf-numeric-cell">up 4.7 percent</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              water-meters-prod
            </th>
            <td class="cf-table__cell">Water utility</td>
            <td class="cf-table__cell cf-numeric-cell">29,700</td>
            <td class="cf-table__cell cf-numeric-cell">36,100</td>
            <td class="cf-table__cell cf-numeric-cell">up 21.5 percent</td>
          </tr>
        </tbody>
        <tfoot class="cf-table__foot">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Total, 8 projects
            </th>
            <td class="cf-table__cell"></td>
            <td class="cf-table__cell cf-numeric-cell">525,000</td>
            <td class="cf-table__cell cf-numeric-cell">572,600</td>
            <td class="cf-table__cell cf-numeric-cell">up 9.1 percent</td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
  <p class="cf-appendix-section__notes">
    Sorted by Q3 2026 cost, highest first.
  </p>
  <p class="cf-appendix-section__source">
    Source: Billing export, dataset billing_export, read 2026-10-02.
  </p>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l={name:`Appendix with a method`,args:{innerHTML:`<section
  class="cf-appendix-section"
  aria-label="Appendix B, How shared costs are split"
>
  <p class="cf-appendix-section__eyebrow">Appendix B</p>
  <h1 class="cf-appendix-section__heading">How shared costs are split</h1>
  <p class="cf-appendix-section__purpose">
    This appendix states how the office divided the shared networking cost that
    Section 3 reports.
  </p>
  <div class="cf-appendix-section__content">
    <ol class="cf-ordered-list cf-ordered-list--spaced">
      <li class="cf-ordered-list__item">
        Add the monthly cost of the networking project for the quarter.
      </li>
      <li class="cf-ordered-list__item">
        Read the gigabytes that each department sent through the project from
        the flow logs.
      </li>
      <li class="cf-ordered-list__item">
        Divide each department's gigabytes by the total, and multiply the share
        by the cost.
      </li>
    </ol>
    <dl class="cf-key-value-list cf-key-value-list--bordered">
      <div class="cf-key-value-list__row">
        <dt class="cf-key-value-list__key">Shared cost pool</dt>
        <dd class="cf-key-value-list__value">
          $76,900 for the third quarter of 2026
        </dd>
      </div>
      <div class="cf-key-value-list__row">
        <dt class="cf-key-value-list__key">Basis of the split</dt>
        <dd class="cf-key-value-list__value">
          Gigabytes sent through the networking project
        </dd>
      </div>
      <div class="cf-key-value-list__row">
        <dt class="cf-key-value-list__key">Traffic measured</dt>
        <dd class="cf-key-value-list__value">2026-07-01 to 2026-09-30</dd>
      </div>
    </dl>
  </div>
  <p class="cf-appendix-section__source">
    Source: Flow logs, project shared-network, read 2026-10-02.
  </p>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},u={name:`Appendix with a glossary`,args:{innerHTML:`<section class="cf-appendix-section" aria-label="Appendix D, Glossary">
  <p class="cf-appendix-section__eyebrow">Appendix D</p>
  <h1 class="cf-appendix-section__heading">Glossary</h1>
  <p class="cf-appendix-section__purpose">
    This appendix defines the terms in the executive summary.
  </p>
  <div class="cf-appendix-section__content">
    <dl class="cf-key-value-list cf-key-value-list--bordered">
      <div class="cf-key-value-list__row">
        <dt class="cf-key-value-list__key">Committed use discount</dt>
        <dd class="cf-key-value-list__value">
          A lower hourly price given in return for a commitment to pay for 1 or
          3 years.
        </dd>
      </div>
      <div class="cf-key-value-list__row">
        <dt class="cf-key-value-list__key">Fix target</dt>
        <dd class="cf-key-value-list__value">
          The number of days within which a finding of a given severity must be
          closed.
        </dd>
      </div>
      <div class="cf-key-value-list__row">
        <dt class="cf-key-value-list__key">Project</dt>
        <dd class="cf-key-value-list__value">
          The unit in which a department workload runs, with its own budget,
          access, and bill.
        </dd>
      </div>
      <div class="cf-key-value-list__row">
        <dt class="cf-key-value-list__key">Shared cost</dt>
        <dd class="cf-key-value-list__value">
          A cost of the networking or logging project that the office divides
          among departments.
        </dd>
      </div>
    </dl>
  </div>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ae=[`Sample1`,`Sample2`,`Sample3`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Appendix with a data table",
  "args": {
    "innerHTML": "<section class=\\"cf-appendix-section\\" aria-label=\\"Appendix A, Cost by project\\">\\n  <p class=\\"cf-appendix-section__eyebrow\\">Appendix A</p>\\n  <h1 class=\\"cf-appendix-section__heading\\">Cost by project</h1>\\n  <p class=\\"cf-appendix-section__purpose\\">\\n    This appendix lists the quarterly cost of the projects that support Section\\n    3.\\n  </p>\\n  <div class=\\"cf-appendix-section__content\\">\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Cost by project, third quarter of 2026\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Project</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Department</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Q2 2026 (USD)\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Q3 2026 (USD)\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Change\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              parks-portal-prod\\n            </th>\\n            <td class=\\"cf-table__cell\\">Parks department</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">142,800</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">151,900</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 6.4 percent</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              transit-trip-planner-prod\\n            </th>\\n            <td class=\\"cf-table__cell\\">Transit agency</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">98,200</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">104,700</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 6.6 percent</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              library-catalog-prod\\n            </th>\\n            <td class=\\"cf-table__cell\\">Library district</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">76,500</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">83,100</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 8.6 percent</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              water-billing-prod\\n            </th>\\n            <td class=\\"cf-table__cell\\">Water utility</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">61,400</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">79,800</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 30.0 percent</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              parks-permits-prod\\n            </th>\\n            <td class=\\"cf-table__cell\\">Parks department</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">38,600</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">41,200</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 6.7 percent</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              shared-network\\n            </th>\\n            <td class=\\"cf-table__cell\\">Shared services</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">41,900</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">38,200</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">down 8.8 percent</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              transit-intake-prod\\n            </th>\\n            <td class=\\"cf-table__cell\\">Transit agency</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">35,900</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">37,600</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 4.7 percent</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              water-meters-prod\\n            </th>\\n            <td class=\\"cf-table__cell\\">Water utility</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">29,700</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">36,100</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 21.5 percent</td>\\n          </tr>\\n        </tbody>\\n        <tfoot class=\\"cf-table__foot\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Total, 8 projects\\n            </th>\\n            <td class=\\"cf-table__cell\\"></td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">525,000</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">572,600</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 9.1 percent</td>\\n          </tr>\\n        </tfoot>\\n      </table>\\n    </div>\\n  </div>\\n  <p class=\\"cf-appendix-section__notes\\">\\n    Sorted by Q3 2026 cost, highest first.\\n  </p>\\n  <p class=\\"cf-appendix-section__source\\">\\n    Source: Billing export, dataset billing_export, read 2026-10-02.\\n  </p>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  "name": "Appendix with a method",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-appendix-section\\"\\n  aria-label=\\"Appendix B, How shared costs are split\\"\\n>\\n  <p class=\\"cf-appendix-section__eyebrow\\">Appendix B</p>\\n  <h1 class=\\"cf-appendix-section__heading\\">How shared costs are split</h1>\\n  <p class=\\"cf-appendix-section__purpose\\">\\n    This appendix states how the office divided the shared networking cost that\\n    Section 3 reports.\\n  </p>\\n  <div class=\\"cf-appendix-section__content\\">\\n    <ol class=\\"cf-ordered-list cf-ordered-list--spaced\\">\\n      <li class=\\"cf-ordered-list__item\\">\\n        Add the monthly cost of the networking project for the quarter.\\n      </li>\\n      <li class=\\"cf-ordered-list__item\\">\\n        Read the gigabytes that each department sent through the project from\\n        the flow logs.\\n      </li>\\n      <li class=\\"cf-ordered-list__item\\">\\n        Divide each department's gigabytes by the total, and multiply the share\\n        by the cost.\\n      </li>\\n    </ol>\\n    <dl class=\\"cf-key-value-list cf-key-value-list--bordered\\">\\n      <div class=\\"cf-key-value-list__row\\">\\n        <dt class=\\"cf-key-value-list__key\\">Shared cost pool</dt>\\n        <dd class=\\"cf-key-value-list__value\\">\\n          $76,900 for the third quarter of 2026\\n        </dd>\\n      </div>\\n      <div class=\\"cf-key-value-list__row\\">\\n        <dt class=\\"cf-key-value-list__key\\">Basis of the split</dt>\\n        <dd class=\\"cf-key-value-list__value\\">\\n          Gigabytes sent through the networking project\\n        </dd>\\n      </div>\\n      <div class=\\"cf-key-value-list__row\\">\\n        <dt class=\\"cf-key-value-list__key\\">Traffic measured</dt>\\n        <dd class=\\"cf-key-value-list__value\\">2026-07-01 to 2026-09-30</dd>\\n      </div>\\n    </dl>\\n  </div>\\n  <p class=\\"cf-appendix-section__source\\">\\n    Source: Flow logs, project shared-network, read 2026-10-02.\\n  </p>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "Appendix with a glossary",
  "args": {
    "innerHTML": "<section class=\\"cf-appendix-section\\" aria-label=\\"Appendix D, Glossary\\">\\n  <p class=\\"cf-appendix-section__eyebrow\\">Appendix D</p>\\n  <h1 class=\\"cf-appendix-section__heading\\">Glossary</h1>\\n  <p class=\\"cf-appendix-section__purpose\\">\\n    This appendix defines the terms in the executive summary.\\n  </p>\\n  <div class=\\"cf-appendix-section__content\\">\\n    <dl class=\\"cf-key-value-list cf-key-value-list--bordered\\">\\n      <div class=\\"cf-key-value-list__row\\">\\n        <dt class=\\"cf-key-value-list__key\\">Committed use discount</dt>\\n        <dd class=\\"cf-key-value-list__value\\">\\n          A lower hourly price given in return for a commitment to pay for 1 or\\n          3 years.\\n        </dd>\\n      </div>\\n      <div class=\\"cf-key-value-list__row\\">\\n        <dt class=\\"cf-key-value-list__key\\">Fix target</dt>\\n        <dd class=\\"cf-key-value-list__value\\">\\n          The number of days within which a finding of a given severity must be\\n          closed.\\n        </dd>\\n      </div>\\n      <div class=\\"cf-key-value-list__row\\">\\n        <dt class=\\"cf-key-value-list__key\\">Project</dt>\\n        <dd class=\\"cf-key-value-list__value\\">\\n          The unit in which a department workload runs, with its own budget,\\n          access, and bill.\\n        </dd>\\n      </div>\\n      <div class=\\"cf-key-value-list__row\\">\\n        <dt class=\\"cf-key-value-list__key\\">Shared cost</dt>\\n        <dd class=\\"cf-key-value-list__value\\">\\n          A cost of the networking or logging project that the office divides\\n          among departments.\\n        </dd>\\n      </div>\\n    </dl>\\n  </div>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...u.parameters?.docs?.source}}}})))()}var se=t({Sample1:()=>d,Sample2:()=>f,Sample3:()=>p,__namedExportsOrder:()=>le,default:()=>ce}),ce,d,f,p,le;function ue(){return(ue=e((()=>{n(),ce={render:r,title:`Components/Document/Citation reference`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A citation reference marks a source in running text and lists the full source in a numbered list of sources.

\`.cf-citation-reference\``}},confection:{guidance:`## When to use

- Cite a standard, a regulation, a report, or a web page that supports a statement in a document.
- End a report with the list of sources that the text cites.

## When not to use

- The source of a figure, a chart, or a table: use the source line under the caption in [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs).
- The source of a slide figure: use [\`slide-source-line\`](?path=/docs/components-slides-slide-source-line--docs).
- A link to another page of the same site: use [\`link\`](?path=/docs/components-actions-link--docs).
- A note that adds information to the text: write it as a sentence in the text.

## Content rules

1. Number the sources in the order of first citation: [1], [2], [3].
2. The marker follows the punctuation of the sentence: "...each project must have an owner [3]."
3. The marker is the number alone. It never carries words.
4. Write the title of the source as it appears at the source. Write the URL in full, with no shortened link.
5. Write the date of the source in prose: "September 2020". Add "Accessed October 28, 2026" for a web page.
6. A source cited twice keeps its first number.
7. The list has at most 15 sources. A longer list moves to an appendix.

## Accessibility

- 1.3.1 Info and relationships: the sources are an ordered list. The marker is a link with the text "[3]".
- 2.4.4 Link purpose: the title is the link text. The marker is understood in context, and has \`aria-describedby\` pointing to the entry when the page has more than one list.
- 1.4.3 Contrast (minimum): link and text colors meet 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- 2.5.8 Target size (minimum): a marker in running text is an inline link and falls under the inline exception. A marker in a list of links is 24 px tall.
- ARIA pattern: none.

## Related items

- [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs): the source line under a figure.
- [\`slide-source-line\`](?path=/docs/components-slides-slide-source-line--docs): the source of a slide.
- [\`link\`](?path=/docs/components-actions-link--docs): the link style the marker and the title use.
- [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs): the numbered list that the entries follow.`,components:{},events:[]}}},d={name:`Source list with links back`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Sources</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <section class="cf-citation-reference" aria-labelledby="sources-headinga">
      <h2 class="cf-citation-reference__heading" id="sources-headinga">
        Sources
      </h2>
      <ol class="cf-citation-reference__list">
        <li class="cf-citation-reference__entry" id="sourcea-1">
          <a class="cf-citation-reference__title" href="#source-link-1">Security
          and Privacy Controls, Revision
          5</a><span class="cf-citation-reference__detail">Standards body,
          September
          2020</span><a class="cf-citation-reference__url" href="https://standards.example.test/security-controls-5">https://standards.example.test/security-controls-5</a><a class="cf-citation-reference__backlink" href="#citea-1">Back
          to text</a>
        </li>
        <li class="cf-citation-reference__entry" id="sourcea-2">
          <a class="cf-citation-reference__title" href="#source-link-2">Information
          Security
          Policies</a><span class="cf-citation-reference__detail">Records
          office,
          2026</span><a class="cf-citation-reference__url" href="https://records.example.test/security-policies">https://records.example.test/security-policies</a><a class="cf-citation-reference__backlink" href="#citea-2">Back
          to text</a>
        </li>
        <li class="cf-citation-reference__entry" id="sourcea-3">
          <a class="cf-citation-reference__title" href="#source-link-3">Resource
          hierarchy
          guide</a><span class="cf-citation-reference__detail">Platform
          documentation, accessed October 28,
          2026</span><a class="cf-citation-reference__url" href="https://docs.example.test/resource-hierarchy">https://docs.example.test/resource-hierarchy</a><a class="cf-citation-reference__backlink" href="#citea-3">Back
          to text</a>
        </li>
      </ol>
    </section>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},f={name:`Short source list`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">References</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <section class="cf-citation-reference" aria-labelledby="sources-headingb">
      <h2 class="cf-citation-reference__heading" id="sources-headingb">
        References
      </h2>
      <ol class="cf-citation-reference__list">
        <li class="cf-citation-reference__entry" id="sourceb-1">
          <a class="cf-citation-reference__title" href="#source-link-1">Security
          and Privacy Controls, Revision
          5</a><span class="cf-citation-reference__detail">Standards body,
          September
          2020</span><a class="cf-citation-reference__url" href="https://standards.example.test/security-controls-5">https://standards.example.test/security-controls-5</a>
        </li>
        <li class="cf-citation-reference__entry" id="sourceb-2">
          <a class="cf-citation-reference__title" href="#source-link-2">Information
          Security
          Policies</a><span class="cf-citation-reference__detail">Records
          office,
          2026</span><a class="cf-citation-reference__url" href="https://records.example.test/security-policies">https://records.example.test/security-policies</a>
        </li>
      </ol>
    </section>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},p={name:`Markers in text with sources`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Sources</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-stack cf-stack--loose">
      <p class="cf-paragraph">
        Access to production projects follows the least privilege control family
        <a class="cf-citation-reference__marker" href="#sourcec-1" id="citec-1">[1]</a>.
        Each department applies the office policy on role assignment
        <a class="cf-citation-reference__marker cf-citation-reference__marker--raised" href="#sourcec-2" id="citec-2">[2]</a>
        and the resource hierarchy of the landing zone
        <a class="cf-citation-reference__marker cf-citation-reference__marker--raised" href="#sourcec-3" id="citec-3">[3]</a>.
      </p>
      <section class="cf-citation-reference" aria-labelledby="sources-headingc">
        <h2 class="cf-citation-reference__heading" id="sources-headingc">
          Sources
        </h2>
        <ol class="cf-citation-reference__list">
          <li class="cf-citation-reference__entry" id="sourcec-1">
            <a class="cf-citation-reference__title" href="#source-link-1">Security
            and Privacy Controls, Revision
            5</a><span class="cf-citation-reference__detail">Standards body,
            September
            2020</span><a class="cf-citation-reference__url" href="https://standards.example.test/security-controls-5">https://standards.example.test/security-controls-5</a><a class="cf-citation-reference__backlink" href="#citec-1">Back
            to text</a>
          </li>
          <li class="cf-citation-reference__entry" id="sourcec-2">
            <a class="cf-citation-reference__title" href="#source-link-2">Information
            Security
            Policies</a><span class="cf-citation-reference__detail">Records
            office,
            2026</span><a class="cf-citation-reference__url" href="https://records.example.test/security-policies">https://records.example.test/security-policies</a><a class="cf-citation-reference__backlink" href="#citec-2">Back
            to text</a>
          </li>
          <li class="cf-citation-reference__entry" id="sourcec-3">
            <a class="cf-citation-reference__title" href="#source-link-3">Resource
            hierarchy
            guide</a><span class="cf-citation-reference__detail">Platform
            documentation, accessed October 28,
            2026</span><a class="cf-citation-reference__url" href="https://docs.example.test/resource-hierarchy">https://docs.example.test/resource-hierarchy</a><a class="cf-citation-reference__backlink" href="#citec-3">Back
            to text</a>
          </li>
        </ol>
      </section>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},le=[`Sample1`,`Sample2`,`Sample3`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "Source list with links back",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Sources</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <section class=\\"cf-citation-reference\\" aria-labelledby=\\"sources-headinga\\">\\n      <h2 class=\\"cf-citation-reference__heading\\" id=\\"sources-headinga\\">\\n        Sources\\n      </h2>\\n      <ol class=\\"cf-citation-reference__list\\">\\n        <li class=\\"cf-citation-reference__entry\\" id=\\"sourcea-1\\">\\n          <a class=\\"cf-citation-reference__title\\" href=\\"#source-link-1\\">Security\\n          and Privacy Controls, Revision\\n          5</a><span class=\\"cf-citation-reference__detail\\">Standards body,\\n          September\\n          2020</span><a class=\\"cf-citation-reference__url\\" href=\\"https://standards.example.test/security-controls-5\\">https://standards.example.test/security-controls-5</a><a class=\\"cf-citation-reference__backlink\\" href=\\"#citea-1\\">Back\\n          to text</a>\\n        </li>\\n        <li class=\\"cf-citation-reference__entry\\" id=\\"sourcea-2\\">\\n          <a class=\\"cf-citation-reference__title\\" href=\\"#source-link-2\\">Information\\n          Security\\n          Policies</a><span class=\\"cf-citation-reference__detail\\">Records\\n          office,\\n          2026</span><a class=\\"cf-citation-reference__url\\" href=\\"https://records.example.test/security-policies\\">https://records.example.test/security-policies</a><a class=\\"cf-citation-reference__backlink\\" href=\\"#citea-2\\">Back\\n          to text</a>\\n        </li>\\n        <li class=\\"cf-citation-reference__entry\\" id=\\"sourcea-3\\">\\n          <a class=\\"cf-citation-reference__title\\" href=\\"#source-link-3\\">Resource\\n          hierarchy\\n          guide</a><span class=\\"cf-citation-reference__detail\\">Platform\\n          documentation, accessed October 28,\\n          2026</span><a class=\\"cf-citation-reference__url\\" href=\\"https://docs.example.test/resource-hierarchy\\">https://docs.example.test/resource-hierarchy</a><a class=\\"cf-citation-reference__backlink\\" href=\\"#citea-3\\">Back\\n          to text</a>\\n        </li>\\n      </ol>\\n    </section>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Short source list",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">References</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <section class=\\"cf-citation-reference\\" aria-labelledby=\\"sources-headingb\\">\\n      <h2 class=\\"cf-citation-reference__heading\\" id=\\"sources-headingb\\">\\n        References\\n      </h2>\\n      <ol class=\\"cf-citation-reference__list\\">\\n        <li class=\\"cf-citation-reference__entry\\" id=\\"sourceb-1\\">\\n          <a class=\\"cf-citation-reference__title\\" href=\\"#source-link-1\\">Security\\n          and Privacy Controls, Revision\\n          5</a><span class=\\"cf-citation-reference__detail\\">Standards body,\\n          September\\n          2020</span><a class=\\"cf-citation-reference__url\\" href=\\"https://standards.example.test/security-controls-5\\">https://standards.example.test/security-controls-5</a>\\n        </li>\\n        <li class=\\"cf-citation-reference__entry\\" id=\\"sourceb-2\\">\\n          <a class=\\"cf-citation-reference__title\\" href=\\"#source-link-2\\">Information\\n          Security\\n          Policies</a><span class=\\"cf-citation-reference__detail\\">Records\\n          office,\\n          2026</span><a class=\\"cf-citation-reference__url\\" href=\\"https://records.example.test/security-policies\\">https://records.example.test/security-policies</a>\\n        </li>\\n      </ol>\\n    </section>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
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
  "name": "Markers in text with sources",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Sources</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-stack cf-stack--loose\\">\\n      <p class=\\"cf-paragraph\\">\\n        Access to production projects follows the least privilege control family\\n        <a class=\\"cf-citation-reference__marker\\" href=\\"#sourcec-1\\" id=\\"citec-1\\">[1]</a>.\\n        Each department applies the office policy on role assignment\\n        <a class=\\"cf-citation-reference__marker cf-citation-reference__marker--raised\\" href=\\"#sourcec-2\\" id=\\"citec-2\\">[2]</a>\\n        and the resource hierarchy of the landing zone\\n        <a class=\\"cf-citation-reference__marker cf-citation-reference__marker--raised\\" href=\\"#sourcec-3\\" id=\\"citec-3\\">[3]</a>.\\n      </p>\\n      <section class=\\"cf-citation-reference\\" aria-labelledby=\\"sources-headingc\\">\\n        <h2 class=\\"cf-citation-reference__heading\\" id=\\"sources-headingc\\">\\n          Sources\\n        </h2>\\n        <ol class=\\"cf-citation-reference__list\\">\\n          <li class=\\"cf-citation-reference__entry\\" id=\\"sourcec-1\\">\\n            <a class=\\"cf-citation-reference__title\\" href=\\"#source-link-1\\">Security\\n            and Privacy Controls, Revision\\n            5</a><span class=\\"cf-citation-reference__detail\\">Standards body,\\n            September\\n            2020</span><a class=\\"cf-citation-reference__url\\" href=\\"https://standards.example.test/security-controls-5\\">https://standards.example.test/security-controls-5</a><a class=\\"cf-citation-reference__backlink\\" href=\\"#citec-1\\">Back\\n            to text</a>\\n          </li>\\n          <li class=\\"cf-citation-reference__entry\\" id=\\"sourcec-2\\">\\n            <a class=\\"cf-citation-reference__title\\" href=\\"#source-link-2\\">Information\\n            Security\\n            Policies</a><span class=\\"cf-citation-reference__detail\\">Records\\n            office,\\n            2026</span><a class=\\"cf-citation-reference__url\\" href=\\"https://records.example.test/security-policies\\">https://records.example.test/security-policies</a><a class=\\"cf-citation-reference__backlink\\" href=\\"#citec-2\\">Back\\n            to text</a>\\n          </li>\\n          <li class=\\"cf-citation-reference__entry\\" id=\\"sourcec-3\\">\\n            <a class=\\"cf-citation-reference__title\\" href=\\"#source-link-3\\">Resource\\n            hierarchy\\n            guide</a><span class=\\"cf-citation-reference__detail\\">Platform\\n            documentation, accessed October 28,\\n            2026</span><a class=\\"cf-citation-reference__url\\" href=\\"https://docs.example.test/resource-hierarchy\\">https://docs.example.test/resource-hierarchy</a><a class=\\"cf-citation-reference__backlink\\" href=\\"#citec-3\\">Back\\n            to text</a>\\n          </li>\\n        </ol>\\n      </section>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...p.parameters?.docs?.source}}}})))()}var de=t({Sample1:()=>h,Sample2:()=>g,Sample3:()=>_,__namedExportsOrder:()=>et,default:()=>m}),m,h,g,_,et;function tt(){return(tt=e((()=>{n(),m={render:r,title:`Components/Document/Cover page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A cover page is the first page of a report, with the document title, the account, the document facts, the logo, and the brand band.`}},confection:{guidance:`## When to use

- The first page of a report, assessment, plan, or study of 3 pages or more, such as the quarterly service cost report to account CTOs.
- The first page of a security findings report that an account director signs or files.
- The first page of a document that is filed, versioned, or sent outside the team.

## When not to use

- A document of 1 or 2 pages: use [\`one-pager\`](?path=/docs/examples-one-pager--docs), [\`memo-document\`](?path=/docs/examples-memo-document--docs), or [\`letter-document\`](?path=/docs/examples-letter-document--docs).
- A numbered policy with an owner: use [\`policy-document\`](?path=/docs/examples-policy-document--docs), which has its own title block.
- The first page of a newsletter: use [\`two-column-document\`](?path=/docs/components-document-two-column-document--docs).
- An internal note: use [\`memo-document\`](?path=/docs/examples-memo-document--docs).

## Content rules

1. The \`eyebrow\` is the full account name, never an abbreviation: "Example Company".
2. The \`title\` names the document: "Quarterly service cost report". It has at most 12 words.
3. The \`subtitle\` states the scope in one sentence: "Spend by account and project for July 1 to September 30, 2026, with a recommendation on committed use discounts."
4. The Date fact is the publication date in prose: "October 9, 2026".
5. The Version fact is a number with a status when the document is not final: "1.0" or "0.3 draft".
6. The Classification fact is one of the company's classification words: "Public", "Internal", "Confidential", or "Restricted", the same words [\`confidential-label\`](?path=/docs/components-status-confidential-label--docs) uses.
7. The Prepared by fact names the team: "Example Company support team".
8. The cover has no tagline, no slogan, no photograph, and no illustration.
9. The cover has one logo and one brand band.

## Accessibility

- 1.1.1 Non-text content: the logo has the alt text "Example Company" or the account name. The band is decorative and has no alt text.
- 1.3.1 Info and relationships: the title is the document's level 1 heading. The eyebrow, subtitle, and facts are text.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in both variants. White on [\`color.background.brand\`](?path=/story/tokens-colors--all) is above 4.5:1.
- 1.4.1 Use of color: no information depends on the band colors.
- 2.4.2 Page titled: the document title property equals the cover title.
- 3.1.1 Language of page: the document language is \`en-US\`.
- ARIA pattern: None.

## Related items

- [\`document-title-block\`](?path=/docs/examples-document-title-block--docs): the title, subtitle, and facts.
- [\`divider\`](?path=/docs/components-content-divider--docs): its brand look is the band.
- [\`document-page\`](?path=/docs/components-document-document-page--docs), [\`table-of-contents\`](?path=/docs/components-document-table-of-contents--docs): the pages after the cover.
- [\`executive-summary\`](?path=/docs/examples-executive-summary--docs): the usual page 2 or page 3.
- [\`site-identifier\`](?path=/docs/components-navigation-site-identifier--docs): the text identifier when no lockup is supplied.`,components:{},events:[]}}},h={name:`Standard cover`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page cf-cover-page" aria-label="Cover page">
    <div class="cf-document-page__body cf-cover-page__body">
      <div class="cf-cover-page__logo">
        <svg
          width="64"
          height="64"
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
      </div>
      <header class="cf-cover-page__title-area">
        <p class="cf-cover-page__eyebrow">Records office</p>
        <h1 class="cf-cover-page__title">Quarterly platform report</h1>
        <p class="cf-cover-page__subtitle">
          Spend, security findings, and recommendations for July 1 to September
          30, 2026, with a decision on a virtual machine commitment.
        </p>
      </header>
      <dl class="cf-cover-page__facts">
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Date</dt>
          <dd class="cf-cover-page__value">October 30, 2026</dd>
        </div>
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Version</dt>
          <dd class="cf-cover-page__value">1.0</dd>
        </div>
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Classification</dt>
          <dd class="cf-cover-page__value">Internal</dd>
        </div>
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Prepared by</dt>
          <dd class="cf-cover-page__value">Records office platform team</dd>
        </div>
      </dl>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},g={name:`Brand cover`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-cover-page cf-cover-page--brand"
    aria-label="Cover page"
  >
    <div class="cf-document-page__body cf-cover-page__body">
      <div class="cf-cover-page__logo">
        <svg
          width="64"
          height="64"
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
      </div>
      <header class="cf-cover-page__title-area">
        <p class="cf-cover-page__eyebrow">Records office</p>
        <h1 class="cf-cover-page__title">Annual security report</h1>
        <p class="cf-cover-page__subtitle">
          Open findings, fixes, and plans for 2027.
        </p>
      </header>
      <dl class="cf-cover-page__facts">
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Date</dt>
          <dd class="cf-cover-page__value">January 12, 2027</dd>
        </div>
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Version</dt>
          <dd class="cf-cover-page__value">1.0</dd>
        </div>
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Classification</dt>
          <dd class="cf-cover-page__value">Confidential</dd>
        </div>
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Prepared by</dt>
          <dd class="cf-cover-page__value">Security operations team</dd>
        </div>
      </dl>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},_={name:`Cover of a public report`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page cf-cover-page" aria-label="Cover page">
    <div class="cf-document-page__body cf-cover-page__body">
      <div class="cf-cover-page__logo">
        <svg
          width="64"
          height="64"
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
      </div>
      <header class="cf-cover-page__title-area">
        <p class="cf-cover-page__eyebrow">Library district</p>
        <h1 class="cf-cover-page__title">Digital access study</h1>
        <p class="cf-cover-page__subtitle">
          How residents use library services online.
        </p>
      </header>
      <dl class="cf-cover-page__facts">
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Date</dt>
          <dd class="cf-cover-page__value">March 3, 2027</dd>
        </div>
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Version</dt>
          <dd class="cf-cover-page__value">2.1</dd>
        </div>
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Classification</dt>
          <dd class="cf-cover-page__value">Public</dd>
        </div>
        <div class="cf-cover-page__fact">
          <dt class="cf-cover-page__label">Prepared by</dt>
          <dd class="cf-cover-page__value">Research group</dd>
        </div>
      </dl>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},et=[`Sample1`,`Sample2`,`Sample3`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Standard cover",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page cf-cover-page\\" aria-label=\\"Cover page\\">\\n    <div class=\\"cf-document-page__body cf-cover-page__body\\">\\n      <div class=\\"cf-cover-page__logo\\">\\n        <svg\\n          width=\\"64\\"\\n          height=\\"64\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n      </div>\\n      <header class=\\"cf-cover-page__title-area\\">\\n        <p class=\\"cf-cover-page__eyebrow\\">Records office</p>\\n        <h1 class=\\"cf-cover-page__title\\">Quarterly platform report</h1>\\n        <p class=\\"cf-cover-page__subtitle\\">\\n          Spend, security findings, and recommendations for July 1 to September\\n          30, 2026, with a decision on a virtual machine commitment.\\n        </p>\\n      </header>\\n      <dl class=\\"cf-cover-page__facts\\">\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Date</dt>\\n          <dd class=\\"cf-cover-page__value\\">October 30, 2026</dd>\\n        </div>\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Version</dt>\\n          <dd class=\\"cf-cover-page__value\\">1.0</dd>\\n        </div>\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Classification</dt>\\n          <dd class=\\"cf-cover-page__value\\">Internal</dd>\\n        </div>\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Prepared by</dt>\\n          <dd class=\\"cf-cover-page__value\\">Records office platform team</dd>\\n        </div>\\n      </dl>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Brand cover",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-cover-page cf-cover-page--brand\\"\\n    aria-label=\\"Cover page\\"\\n  >\\n    <div class=\\"cf-document-page__body cf-cover-page__body\\">\\n      <div class=\\"cf-cover-page__logo\\">\\n        <svg\\n          width=\\"64\\"\\n          height=\\"64\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n      </div>\\n      <header class=\\"cf-cover-page__title-area\\">\\n        <p class=\\"cf-cover-page__eyebrow\\">Records office</p>\\n        <h1 class=\\"cf-cover-page__title\\">Annual security report</h1>\\n        <p class=\\"cf-cover-page__subtitle\\">\\n          Open findings, fixes, and plans for 2027.\\n        </p>\\n      </header>\\n      <dl class=\\"cf-cover-page__facts\\">\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Date</dt>\\n          <dd class=\\"cf-cover-page__value\\">January 12, 2027</dd>\\n        </div>\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Version</dt>\\n          <dd class=\\"cf-cover-page__value\\">1.0</dd>\\n        </div>\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Classification</dt>\\n          <dd class=\\"cf-cover-page__value\\">Confidential</dd>\\n        </div>\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Prepared by</dt>\\n          <dd class=\\"cf-cover-page__value\\">Security operations team</dd>\\n        </div>\\n      </dl>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Cover of a public report",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page cf-cover-page\\" aria-label=\\"Cover page\\">\\n    <div class=\\"cf-document-page__body cf-cover-page__body\\">\\n      <div class=\\"cf-cover-page__logo\\">\\n        <svg\\n          width=\\"64\\"\\n          height=\\"64\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n      </div>\\n      <header class=\\"cf-cover-page__title-area\\">\\n        <p class=\\"cf-cover-page__eyebrow\\">Library district</p>\\n        <h1 class=\\"cf-cover-page__title\\">Digital access study</h1>\\n        <p class=\\"cf-cover-page__subtitle\\">\\n          How residents use library services online.\\n        </p>\\n      </header>\\n      <dl class=\\"cf-cover-page__facts\\">\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Date</dt>\\n          <dd class=\\"cf-cover-page__value\\">March 3, 2027</dd>\\n        </div>\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Version</dt>\\n          <dd class=\\"cf-cover-page__value\\">2.1</dd>\\n        </div>\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Classification</dt>\\n          <dd class=\\"cf-cover-page__value\\">Public</dd>\\n        </div>\\n        <div class=\\"cf-cover-page__fact\\">\\n          <dt class=\\"cf-cover-page__label\\">Prepared by</dt>\\n          <dd class=\\"cf-cover-page__value\\">Research group</dd>\\n        </div>\\n      </dl>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,..._.parameters?.docs?.source}}}})))()}var nt=t({Sample1:()=>v,Sample2:()=>y,Sample3:()=>b,__namedExportsOrder:()=>it,default:()=>rt}),rt,v,y,b,it;function at(){return(at=e((()=>{n(),rt={render:r,title:`Components/Document/Document control block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A document control block states the identifier, version, status, owner, and dates of a document in a ruled grid of facts.

\`.cf-document-control-block\``}},confection:{guidance:`## When to use

- Show the control facts of a policy, a standard, or a plan directly under its title.
- Let a reader see who owns a document, whether it is approved, and when it is reviewed next.

## When not to use

- The date, version, classification, and author on a report cover: the facts of [\`document-title-block\`](?path=/docs/examples-document-title-block--docs) hold them.
- The history of versions: use [\`revision-history-table\`](?path=/docs/examples-revision-history-table--docs).
- Facts about a record in an application: use [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs).

## Content rules

1. The facts, in this order: Document ID, Version, Effective date, Owner, Approved by, Next review. A status document adds Status after Version.
2. The Document ID has the form "EXC-SVC-STD-007": account, team, document type, and a 3-digit number.
3. Write dates in prose: "November 16, 2026".
4. Owner and Approved by name a role, such as "Example Company support team lead".
5. A status is one of Draft, In review, Approved, or Retired.
6. Fill in every fact. Write "None" for a fact that does not apply.

## Accessibility

- 1.3.1 Info and relationships: a description list with one \`dt\` and one \`dd\` per fact.
- 1.4.1 Use of color: each status has a shape and a word. The color is a third cue.
- 1.4.3 Contrast (minimum): [\`color.text.secondary\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes. Shapes meet 3:1.
- 1.4.10 Reflow: the grid keeps 2 columns at 320 CSS pixels and values wrap.
- ARIA pattern: none.

## Related items

- [\`document-title-block\`](?path=/docs/examples-document-title-block--docs): the title above the control block.
- [\`revision-history-table\`](?path=/docs/examples-revision-history-table--docs): the full list of versions.
- [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): facts in an application.
- [\`policy-document\`](?path=/docs/examples-policy-document--docs): the layout that places the block.`,components:{},events:[]}}},v={name:`Approved document`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Policy</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-document-control-block">
      <dl class="cf-document-control-block__facts">
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Document ID</dt>
          <dd class="cf-document-control-block__value cf-document-control-block__value--figure">
            PLAT-STD-007
          </dd>
        </div>
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Version</dt>
          <dd class="cf-document-control-block__value cf-document-control-block__value--figure">
            1.2
          </dd>
        </div>
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Status</dt>
          <dd class="cf-document-control-block__value cf-document-control-block__value--approved">
            Approved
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
            Chief Information Security Officer
          </dd>
        </div>
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Next review</dt>
          <dd class="cf-document-control-block__value">November 16, 2027</dd>
        </div>
      </dl>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},y={name:`Draft document`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Policy</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-document-control-block">
      <dl class="cf-document-control-block__facts">
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Document ID</dt>
          <dd class="cf-document-control-block__value cf-document-control-block__value--figure">
            PLAT-STD-007
          </dd>
        </div>
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Version</dt>
          <dd class="cf-document-control-block__value cf-document-control-block__value--figure">
            0.3
          </dd>
        </div>
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Status</dt>
          <dd class="cf-document-control-block__value cf-document-control-block__value--draft">
            Draft
          </dd>
        </div>
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Effective date</dt>
          <dd class="cf-document-control-block__value">Not set</dd>
        </div>
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Owner</dt>
          <dd class="cf-document-control-block__value">
            Records office platform team lead
          </dd>
        </div>
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Approved by</dt>
          <dd class="cf-document-control-block__value">Not yet approved</dd>
        </div>
        <div class="cf-document-control-block__fact">
          <dt class="cf-document-control-block__label">Next review</dt>
          <dd class="cf-document-control-block__value">Not set</dd>
        </div>
      </dl>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},b={name:`Retired document in context`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Policy</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-stack">
      <p class="cf-eyebrow-label">Records office</p>
      <h1 class="cf-heading cf-heading--headline-lg">
        Project labeling standard
      </h1>
      <div class="cf-document-control-block">
        <dl class="cf-document-control-block__facts">
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Document ID</dt>
            <dd class="cf-document-control-block__value cf-document-control-block__value--figure">
              PLAT-STD-007
            </dd>
          </div>
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Version</dt>
            <dd class="cf-document-control-block__value cf-document-control-block__value--figure">
              1.2
            </dd>
          </div>
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Status</dt>
            <dd class="cf-document-control-block__value cf-document-control-block__value--retired">
              Retired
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
              Chief Information Security Officer
            </dd>
          </div>
          <div class="cf-document-control-block__fact">
            <dt class="cf-document-control-block__label">Next review</dt>
            <dd class="cf-document-control-block__value">None</dd>
          </div>
        </dl>
      </div>
      <h2 class="cf-heading cf-heading--headline-sm">
        <span class="cf-section-number">1</span> Purpose
      </h2>
      <p class="cf-paragraph">
        This standard sets the labels that every project must carry so that cost
        and ownership can be reported by department.
      </p>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},it=[`Sample1`,`Sample2`,`Sample3`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Approved document",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Policy</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-document-control-block\\">\\n      <dl class=\\"cf-document-control-block__facts\\">\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Document ID</dt>\\n          <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n            PLAT-STD-007\\n          </dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Version</dt>\\n          <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n            1.2\\n          </dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Status</dt>\\n          <dd class=\\"cf-document-control-block__value cf-document-control-block__value--approved\\">\\n            Approved\\n          </dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Effective date</dt>\\n          <dd class=\\"cf-document-control-block__value\\">November 16, 2026</dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Owner</dt>\\n          <dd class=\\"cf-document-control-block__value\\">\\n            Records office platform team lead\\n          </dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Approved by</dt>\\n          <dd class=\\"cf-document-control-block__value\\">\\n            Chief Information Security Officer\\n          </dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Next review</dt>\\n          <dd class=\\"cf-document-control-block__value\\">November 16, 2027</dd>\\n        </div>\\n      </dl>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Draft document",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Policy</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-document-control-block\\">\\n      <dl class=\\"cf-document-control-block__facts\\">\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Document ID</dt>\\n          <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n            PLAT-STD-007\\n          </dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Version</dt>\\n          <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n            0.3\\n          </dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Status</dt>\\n          <dd class=\\"cf-document-control-block__value cf-document-control-block__value--draft\\">\\n            Draft\\n          </dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Effective date</dt>\\n          <dd class=\\"cf-document-control-block__value\\">Not set</dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Owner</dt>\\n          <dd class=\\"cf-document-control-block__value\\">\\n            Records office platform team lead\\n          </dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Approved by</dt>\\n          <dd class=\\"cf-document-control-block__value\\">Not yet approved</dd>\\n        </div>\\n        <div class=\\"cf-document-control-block__fact\\">\\n          <dt class=\\"cf-document-control-block__label\\">Next review</dt>\\n          <dd class=\\"cf-document-control-block__value\\">Not set</dd>\\n        </div>\\n      </dl>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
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
  "name": "Retired document in context",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Policy</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-stack\\">\\n      <p class=\\"cf-eyebrow-label\\">Records office</p>\\n      <h1 class=\\"cf-heading cf-heading--headline-lg\\">\\n        Project labeling standard\\n      </h1>\\n      <div class=\\"cf-document-control-block\\">\\n        <dl class=\\"cf-document-control-block__facts\\">\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Document ID</dt>\\n            <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n              PLAT-STD-007\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Version</dt>\\n            <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n              1.2\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Status</dt>\\n            <dd class=\\"cf-document-control-block__value cf-document-control-block__value--retired\\">\\n              Retired\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Effective date</dt>\\n            <dd class=\\"cf-document-control-block__value\\">November 16, 2026</dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Owner</dt>\\n            <dd class=\\"cf-document-control-block__value\\">\\n              Records office platform team lead\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Approved by</dt>\\n            <dd class=\\"cf-document-control-block__value\\">\\n              Chief Information Security Officer\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Next review</dt>\\n            <dd class=\\"cf-document-control-block__value\\">None</dd>\\n          </div>\\n        </dl>\\n      </div>\\n      <h2 class=\\"cf-heading cf-heading--headline-sm\\">\\n        <span class=\\"cf-section-number\\">1</span> Purpose\\n      </h2>\\n      <p class=\\"cf-paragraph\\">\\n        This standard sets the labels that every project must carry so that cost\\n        and ownership can be reported by department.\\n      </p>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...b.parameters?.docs?.source}}}})))()}var ot=t({Sample1:()=>x,Sample2:()=>S,Sample3:()=>C,__namedExportsOrder:()=>ct,default:()=>st}),st,x,S,C,ct;function lt(){return(lt=e((()=>{n(),st={render:r,title:`Components/Document/Document page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A document page is the frame of one sheet of paper, with its size, margins, running header slot, body region, and running footer slot.

\`.cf-document-page\``}},confection:{guidance:'## When to use\n\n- Every page of a document: the pages of a report, its contents page and its appendices, and the pages of a [`cover-page`](?path=/docs/components-document-cover-page--docs), [`one-pager`](?path=/docs/examples-one-pager--docs), [`letter-document`](?path=/docs/examples-letter-document--docs), [`memo-document`](?path=/docs/examples-memo-document--docs), [`policy-document`](?path=/docs/examples-policy-document--docs), and [`two-column-document`](?path=/docs/components-document-two-column-document--docs).\n- A page that shows a report component in context, such as an [`executive-summary`](?path=/docs/examples-executive-summary--docs) on a report page.\n- A Tabloid landscape sheet, 17 by 11 inches, for an architecture sheet.\n\n## When not to use\n\n- A web page or a screen: use [`container`](?path=/docs/components-layout-primitives-container--docs) and the page layouts.\n- A slide: use the slide layouts.\n- Text that reflows in Word or Google Docs: those mediums set the page size and margins in the file.\n\n## Content rules\n\n1. A sheet holds one page of one document. Content never continues past the `footer`.\n2. The `header` shows the document title at the start and the section name at the end. The `footer` shows the classification at the start and "Page X of Y" at the end.\n3. A cover page and a one-pager have no `header`.\n4. The `band` holds one [`divider`](?path=/docs/components-content-divider--docs) in the brand look and nothing else.\n5. A `figures` strip shows values short enough for a quarter of the text area, such as "$1.28M" and "212".\n\n## Accessibility\n\n- 1.3.2 Meaningful sequence: the reading order is the `band`, the `header`, the `body`, and the `footer`. The `header`, `footer`, and `band` are artifacts in the tagged PDF.\n- 1.4.3 Contrast (minimum): text is [`color.text.primary`](?path=/story/tokens-colors--all) on [`color.background.surface`](?path=/story/tokens-colors--all) and meets 4.5:1.\n- 1.4.4 Resize text: the sheet grows taller when text wraps and clips nothing.\n- 1.4.11 Non-text contrast: the border of the sheet on screen is decorative. The shadow is decorative.\n- ARIA pattern: none. Each sheet is a `section` with an accessible name such as "Page 2 of 6".\n\n## Related items\n\n- [`running-header-and-footer`](?path=/docs/components-document-running-header-and-footer--docs), [`page-number`](?path=/docs/components-document-page-number--docs): the rows in the `header` and `footer`.\n- [`divider`](?path=/docs/components-content-divider--docs): its brand look is the content of the `band`.\n- [`page-break-rule`](?path=/docs/components-document-page-break-rule--docs): the break rules for blocks inside the `body`.\n- [`cover-page`](?path=/docs/components-document-cover-page--docs), [`one-pager`](?path=/docs/examples-one-pager--docs), [`letter-document`](?path=/docs/examples-letter-document--docs), [`memo-document`](?path=/docs/examples-memo-document--docs), [`policy-document`](?path=/docs/examples-policy-document--docs), [`two-column-document`](?path=/docs/components-document-two-column-document--docs): the layouts that use the sheet.',components:{},events:[]}}},x={name:`Letter page with header and footer`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Page 5 of 26">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Quarterly platform report
        </p>
        <p class="cf-running-header-and-footer__end">Network settings</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <h2 class="cf-heading cf-heading--headline-sm">Network settings</h2>
      <p class="cf-paragraph">
        Every department workload connects to the shared networking project
        through peering. The platform team reviews each peering request and
        confirms that the address range does not overlap an existing range.
      </p>
      <p class="cf-paragraph">
        On-premises connectivity runs over the VPN in the networking project.
        Firewall rules default to deny, and each department owns the rules
        inside its own project.
      </p>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span class="cf-page-number__label">Page
            </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
            of </span><span class="cf-page-number__total">26</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`Narrow margins page`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--narrow-margins"
    aria-label="Page 6 of 26"
  >
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Quarterly platform report
        </p>
        <p class="cf-running-header-and-footer__end">Network settings</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <h2 class="cf-heading cf-heading--headline-sm">Network settings</h2>
      <p class="cf-paragraph">
        Every department workload connects to the shared networking project
        through peering. The platform team reviews each peering request and
        confirms that the address range does not overlap an existing range.
      </p>
      <p class="cf-paragraph">
        On-premises connectivity runs over the VPN in the networking project.
        Firewall rules default to deny, and each department owns the rules
        inside its own project.
      </p>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span class="cf-page-number__label">Page
            </span><span class="cf-page-number__current">6</span><span class="cf-page-number__separator">
            of </span><span class="cf-page-number__total">26</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C={name:`Tabloid page with a table`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--tabloid"
    aria-label="Network architecture, tabloid sheet"
  >
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">Network architecture</p>
        <p class="cf-running-header-and-footer__end">Networking hub</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <h1 class="cf-heading cf-heading--headline-md">Networking hub</h1>
      <div class="cf-table__wrapper">
        <table class="cf-table cf-table--compact">
          <caption class="cf-table__caption">
            Peered networks in the networking project, October 2026
          </caption>
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              <th scope="col" class="cf-table__header-cell">Network</th>
              <th scope="col" class="cf-table__header-cell">Department</th>
              <th scope="col" class="cf-table__header-cell">Address range</th>
              <th scope="col" class="cf-table__header-cell">Peering state</th>
            </tr>
          </thead>
          <tbody class="cf-table__body">
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                parks-portal-vpc
              </th>
              <td class="cf-table__cell">Parks department</td>
              <td class="cf-table__cell">10.40.0.0/20</td>
              <td class="cf-table__cell">Active</td>
            </tr>
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                transit-trip-planner-vpc
              </th>
              <td class="cf-table__cell">Transit agency</td>
              <td class="cf-table__cell">10.41.0.0/20</td>
              <td class="cf-table__cell">Active</td>
            </tr>
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                library-catalog-vpc
              </th>
              <td class="cf-table__cell">Library district</td>
              <td class="cf-table__cell">10.42.0.0/20</td>
              <td class="cf-table__cell">Active</td>
            </tr>
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                water-billing-vpc
              </th>
              <td class="cf-table__cell">Water utility</td>
              <td class="cf-table__cell">10.43.0.0/20</td>
              <td class="cf-table__cell">Active</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span class="cf-page-number__label">Page
            </span><span class="cf-page-number__current">1</span><span class="cf-page-number__separator">
            of </span><span class="cf-page-number__total">1</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ct=[`Sample1`,`Sample2`,`Sample3`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Letter page with header and footer",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Page 5 of 26\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Quarterly platform report\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Network settings</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <h2 class=\\"cf-heading cf-heading--headline-sm\\">Network settings</h2>\\n      <p class=\\"cf-paragraph\\">\\n        Every department workload connects to the shared networking project\\n        through peering. The platform team reviews each peering request and\\n        confirms that the address range does not overlap an existing range.\\n      </p>\\n      <p class=\\"cf-paragraph\\">\\n        On-premises connectivity runs over the VPN in the networking project.\\n        Firewall rules default to deny, and each department owns the rules\\n        inside its own project.\\n      </p>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span class=\\"cf-page-number__label\\">Page\\n            </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n            of </span><span class=\\"cf-page-number__total\\">26</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Narrow margins page",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--narrow-margins\\"\\n    aria-label=\\"Page 6 of 26\\"\\n  >\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Quarterly platform report\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Network settings</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <h2 class=\\"cf-heading cf-heading--headline-sm\\">Network settings</h2>\\n      <p class=\\"cf-paragraph\\">\\n        Every department workload connects to the shared networking project\\n        through peering. The platform team reviews each peering request and\\n        confirms that the address range does not overlap an existing range.\\n      </p>\\n      <p class=\\"cf-paragraph\\">\\n        On-premises connectivity runs over the VPN in the networking project.\\n        Firewall rules default to deny, and each department owns the rules\\n        inside its own project.\\n      </p>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span class=\\"cf-page-number__label\\">Page\\n            </span><span class=\\"cf-page-number__current\\">6</span><span class=\\"cf-page-number__separator\\">\\n            of </span><span class=\\"cf-page-number__total\\">26</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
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
  "name": "Tabloid page with a table",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--tabloid\\"\\n    aria-label=\\"Network architecture, tabloid sheet\\"\\n  >\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Network architecture</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Networking hub</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <h1 class=\\"cf-heading cf-heading--headline-md\\">Networking hub</h1>\\n      <div class=\\"cf-table__wrapper\\">\\n        <table class=\\"cf-table cf-table--compact\\">\\n          <caption class=\\"cf-table__caption\\">\\n            Peered networks in the networking project, October 2026\\n          </caption>\\n          <thead class=\\"cf-table__head\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Network</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Department</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Address range</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Peering state</th>\\n            </tr>\\n          </thead>\\n          <tbody class=\\"cf-table__body\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                parks-portal-vpc\\n              </th>\\n              <td class=\\"cf-table__cell\\">Parks department</td>\\n              <td class=\\"cf-table__cell\\">10.40.0.0/20</td>\\n              <td class=\\"cf-table__cell\\">Active</td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                transit-trip-planner-vpc\\n              </th>\\n              <td class=\\"cf-table__cell\\">Transit agency</td>\\n              <td class=\\"cf-table__cell\\">10.41.0.0/20</td>\\n              <td class=\\"cf-table__cell\\">Active</td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                library-catalog-vpc\\n              </th>\\n              <td class=\\"cf-table__cell\\">Library district</td>\\n              <td class=\\"cf-table__cell\\">10.42.0.0/20</td>\\n              <td class=\\"cf-table__cell\\">Active</td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                water-billing-vpc\\n              </th>\\n              <td class=\\"cf-table__cell\\">Water utility</td>\\n              <td class=\\"cf-table__cell\\">10.43.0.0/20</td>\\n              <td class=\\"cf-table__cell\\">Active</td>\\n            </tr>\\n          </tbody>\\n        </table>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span class=\\"cf-page-number__label\\">Page\\n            </span><span class=\\"cf-page-number__current\\">1</span><span class=\\"cf-page-number__separator\\">\\n            of </span><span class=\\"cf-page-number__total\\">1</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...C.parameters?.docs?.source}}}})))()}var ut=t({Sample1:()=>w,Sample2:()=>T,Sample3:()=>E,__namedExportsOrder:()=>en,default:()=>dt}),dt,w,T,E,en;function D(){return(D=e((()=>{n(),dt={render:r,title:`Components/Document/Page break rule`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A page break rule decides where the content of a printed document may and may not break across pages.

\`.cf-page-break-rule\``}},confection:{guidance:`## When to use

- Keep a table row, a figure with its caption, a callout, or a key figure strip on one page.
- Keep a heading on the same page as the first lines of the text that follows it.
- Start a section, an appendix, or a signature page on a new page.

## When not to use

- The size and margins of the page: set them in the \`@page\` rule of the medium.
- Space between blocks on a web page: use [\`stack\`](?path=/docs/components-layout-primitives-stack--docs).
- A break that depends on how much space is left, such as "new page when less than 25 percent remains": the author checks it by hand, because CSS cannot test the remaining space.

## Content rules

1. A heading is never the last item on a page. Give a heading the keep with next rule.
2. A paragraph never leaves 1 line alone at the top or at the bottom of a page. The minimum is 2 lines.
3. A table row, a figure with its caption, a callout, and a key figure strip are never split across pages. Give each the keep together rule.
4. A table that crosses a page repeats its header row.
5. A level 1 section starts on a new page when less than 25 percent of the text area remains. The author applies the start new page rule at that point.
6. No page is filled with blank space to line up the next section.
7. The marker names the rule in 6 words or fewer, such as "Kept together on one page".

## Accessibility

- 1.3.2 Meaningful sequence: a break rule never changes the reading order.
- 1.4.3 Contrast (minimum): [\`color.text.brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- The marker states the rule in words. The dashed edge is a second cue and the meaning never depends on its color.
- ARIA pattern: none. The marker is plain text and is hidden in print.

## Related items

- [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs): the page furniture that repeats on every page.
- [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs), [\`callout\`](?path=/docs/components-callouts-callout--docs), [\`table\`](?path=/docs/components-data-display-table--docs): blocks that use the keep together rule.
- [\`document-page\`](?path=/docs/components-document-document-page--docs): the sheet whose content follows these rules.`,components:{},events:[]}}},w={name:`Block kept together`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Labeling</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-page-break-rule cf-page-break-rule--keep-together cf-page-break-rule--annotated">
      <p class="cf-page-break-rule__marker">Kept together on one page</p>
      <div class="cf-callout cf-callout--neutral">
        <div class="cf-callout__content">
          <p class="cf-callout__title">Required labels</p>
          <p class="cf-callout__body">
            Every project must carry the labels department, workload,
            environment, cost-center, and owner-group.
          </p>
        </div>
      </div>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},T={name:`Heading kept with next block`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Labeling</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-stack">
      <h2 class="cf-heading cf-page-break-rule cf-page-break-rule--keep-with-next">
        Labeling requirements
      </h2>
      <div class="cf-page-break-rule cf-page-break-rule--keep-with-next cf-page-break-rule--annotated">
        <p class="cf-page-break-rule__marker">Kept with the block after it</p>
        <div class="cf-callout cf-callout--neutral">
          <div class="cf-callout__content">
            <p class="cf-callout__title">Required labels</p>
            <p class="cf-callout__body">
              Every project must carry the labels department, workload,
              environment, cost-center, and owner-group.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},E={name:`Blocks that start and end a page`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Labeling</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-stack">
      <div class="cf-page-break-rule cf-page-break-rule--start-new-page cf-page-break-rule--annotated">
        <p class="cf-page-break-rule__marker">Starts a new page</p>
        <div class="cf-callout cf-callout--neutral">
          <div class="cf-callout__content">
            <p class="cf-callout__title">Appendix A starts on a new page</p>
            <p class="cf-callout__body">
              Appendix A lists the approved label values for each department.
            </p>
          </div>
        </div>
      </div>
      <div class="cf-page-break-rule cf-page-break-rule--end-page cf-page-break-rule--annotated">
        <p class="cf-page-break-rule__marker">Ends the page</p>
        <div class="cf-callout cf-callout--neutral">
          <div class="cf-callout__content">
            <p class="cf-callout__title">The page ends here</p>
            <p class="cf-callout__body">The next block starts on a new page.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},en=[`Sample1`,`Sample2`,`Sample3`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Block kept together",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Labeling</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-page-break-rule cf-page-break-rule--keep-together cf-page-break-rule--annotated\\">\\n      <p class=\\"cf-page-break-rule__marker\\">Kept together on one page</p>\\n      <div class=\\"cf-callout cf-callout--neutral\\">\\n        <div class=\\"cf-callout__content\\">\\n          <p class=\\"cf-callout__title\\">Required labels</p>\\n          <p class=\\"cf-callout__body\\">\\n            Every project must carry the labels department, workload,\\n            environment, cost-center, and owner-group.\\n          </p>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Heading kept with next block",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Labeling</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-stack\\">\\n      <h2 class=\\"cf-heading cf-page-break-rule cf-page-break-rule--keep-with-next\\">\\n        Labeling requirements\\n      </h2>\\n      <div class=\\"cf-page-break-rule cf-page-break-rule--keep-with-next cf-page-break-rule--annotated\\">\\n        <p class=\\"cf-page-break-rule__marker\\">Kept with the block after it</p>\\n        <div class=\\"cf-callout cf-callout--neutral\\">\\n          <div class=\\"cf-callout__content\\">\\n            <p class=\\"cf-callout__title\\">Required labels</p>\\n            <p class=\\"cf-callout__body\\">\\n              Every project must carry the labels department, workload,\\n              environment, cost-center, and owner-group.\\n            </p>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Blocks that start and end a page",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Labeling</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-stack\\">\\n      <div class=\\"cf-page-break-rule cf-page-break-rule--start-new-page cf-page-break-rule--annotated\\">\\n        <p class=\\"cf-page-break-rule__marker\\">Starts a new page</p>\\n        <div class=\\"cf-callout cf-callout--neutral\\">\\n          <div class=\\"cf-callout__content\\">\\n            <p class=\\"cf-callout__title\\">Appendix A starts on a new page</p>\\n            <p class=\\"cf-callout__body\\">\\n              Appendix A lists the approved label values for each department.\\n            </p>\\n          </div>\\n        </div>\\n      </div>\\n      <div class=\\"cf-page-break-rule cf-page-break-rule--end-page cf-page-break-rule--annotated\\">\\n        <p class=\\"cf-page-break-rule__marker\\">Ends the page</p>\\n        <div class=\\"cf-callout cf-callout--neutral\\">\\n          <div class=\\"cf-callout__content\\">\\n            <p class=\\"cf-callout__title\\">The page ends here</p>\\n            <p class=\\"cf-callout__body\\">The next block starts on a new page.</p>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...E.parameters?.docs?.source}}}})))()}var tn=t({Sample1:()=>k,Sample2:()=>A,Sample3:()=>j,__namedExportsOrder:()=>nn,default:()=>O}),O,k,A,j,nn;function rn(){return(rn=e((()=>{n(),O={render:r,title:`Components/Document/Page number`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A page number shows the number of the current page, and optionally the total number of pages, in a printed page.

\`.cf-page-number\``}},confection:{guidance:`## When to use

- Show the position of a page in a report, in the footer of each page.
- Place it in the end slot of [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs).

## When not to use

- Moving between pages of a web list or search result: use a pagination component.
- Slide numbers on a slide: the slide master supplies them.

## Content rules

1. The full form is "Page 3 of 12": the word, the number, the word "of", and the total.
2. The short form is the number alone, such as "3".
3. The cover page has no number. Numbering starts at 1 on the first page after the cover, or on the cover when the document has no cover.

## Accessibility

- 1.3.1 Info and relationships: the full form is plain text that reads as a sentence.
- 1.4.3 Contrast (minimum): [\`color.text.secondary\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- ARIA pattern: none.

## Related items

- [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs): holds the page number in its footer.
- [\`document-title-block\`](?path=/docs/examples-document-title-block--docs): the cover page, which carries no number.`,components:{},events:[]}}},k={name:`Page number with total`,args:{innerHTML:`<p class="cf-page-number">
  <span class="cf-page-number__label">Page
  </span><span class="cf-page-number__current">3</span><span class="cf-page-number__separator">
  of </span><span class="cf-page-number__total">12</span>
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A={name:`Short page number`,args:{innerHTML:`<p class="cf-page-number">
  <span class="cf-page-number__current">3</span>
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},j={name:`Tabular page numbers in footers`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack">
    <footer class="cf-running-header-and-footer__footer">
      <p class="cf-running-header-and-footer__start">Internal</p>
      <div class="cf-running-header-and-footer__end">
        <p class="cf-page-number cf-page-number--tabular">
          <span class="cf-page-number__label">Page
          </span><span class="cf-page-number__current">1</span><span class="cf-page-number__separator">
          of </span><span class="cf-page-number__total">12</span>
        </p>
      </div>
    </footer>
    <footer class="cf-running-header-and-footer__footer">
      <p class="cf-running-header-and-footer__start">Internal</p>
      <div class="cf-running-header-and-footer__end">
        <p class="cf-page-number cf-page-number--tabular">
          <span class="cf-page-number__label">Page
          </span><span class="cf-page-number__current">2</span><span class="cf-page-number__separator">
          of </span><span class="cf-page-number__total">12</span>
        </p>
      </div>
    </footer>
    <footer class="cf-running-header-and-footer__footer">
      <p class="cf-running-header-and-footer__start">Internal</p>
      <div class="cf-running-header-and-footer__end">
        <p class="cf-page-number cf-page-number--tabular">
          <span class="cf-page-number__label">Page
          </span><span class="cf-page-number__current">10</span><span class="cf-page-number__separator">
          of </span><span class="cf-page-number__total">12</span>
        </p>
      </div>
    </footer>
    <footer class="cf-running-header-and-footer__footer">
      <p class="cf-running-header-and-footer__start">Internal</p>
      <div class="cf-running-header-and-footer__end">
        <p class="cf-page-number cf-page-number--tabular">
          <span class="cf-page-number__label">Page
          </span><span class="cf-page-number__current">11</span><span class="cf-page-number__separator">
          of </span><span class="cf-page-number__total">12</span>
        </p>
      </div>
    </footer>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},nn=[`Sample1`,`Sample2`,`Sample3`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Page number with total",
  "args": {
    "innerHTML": "<p class=\\"cf-page-number\\">\\n  <span class=\\"cf-page-number__label\\">Page\\n  </span><span class=\\"cf-page-number__current\\">3</span><span class=\\"cf-page-number__separator\\">\\n  of </span><span class=\\"cf-page-number__total\\">12</span>\\n</p>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  "name": "Short page number",
  "args": {
    "innerHTML": "<p class=\\"cf-page-number\\">\\n  <span class=\\"cf-page-number__current\\">3</span>\\n</p>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Tabular page numbers in footers",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-stack\\">\\n    <footer class=\\"cf-running-header-and-footer__footer\\">\\n      <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n      <div class=\\"cf-running-header-and-footer__end\\">\\n        <p class=\\"cf-page-number cf-page-number--tabular\\">\\n          <span class=\\"cf-page-number__label\\">Page\\n          </span><span class=\\"cf-page-number__current\\">1</span><span class=\\"cf-page-number__separator\\">\\n          of </span><span class=\\"cf-page-number__total\\">12</span>\\n        </p>\\n      </div>\\n    </footer>\\n    <footer class=\\"cf-running-header-and-footer__footer\\">\\n      <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n      <div class=\\"cf-running-header-and-footer__end\\">\\n        <p class=\\"cf-page-number cf-page-number--tabular\\">\\n          <span class=\\"cf-page-number__label\\">Page\\n          </span><span class=\\"cf-page-number__current\\">2</span><span class=\\"cf-page-number__separator\\">\\n          of </span><span class=\\"cf-page-number__total\\">12</span>\\n        </p>\\n      </div>\\n    </footer>\\n    <footer class=\\"cf-running-header-and-footer__footer\\">\\n      <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n      <div class=\\"cf-running-header-and-footer__end\\">\\n        <p class=\\"cf-page-number cf-page-number--tabular\\">\\n          <span class=\\"cf-page-number__label\\">Page\\n          </span><span class=\\"cf-page-number__current\\">10</span><span class=\\"cf-page-number__separator\\">\\n          of </span><span class=\\"cf-page-number__total\\">12</span>\\n        </p>\\n      </div>\\n    </footer>\\n    <footer class=\\"cf-running-header-and-footer__footer\\">\\n      <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n      <div class=\\"cf-running-header-and-footer__end\\">\\n        <p class=\\"cf-page-number cf-page-number--tabular\\">\\n          <span class=\\"cf-page-number__label\\">Page\\n          </span><span class=\\"cf-page-number__current\\">11</span><span class=\\"cf-page-number__separator\\">\\n          of </span><span class=\\"cf-page-number__total\\">12</span>\\n        </p>\\n      </div>\\n    </footer>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...j.parameters?.docs?.source}}}})))()}var an=t({Sample1:()=>M,Sample2:()=>N,Sample3:()=>P,__namedExportsOrder:()=>sn,default:()=>on}),on,M,N,P,sn;function cn(){return(cn=e((()=>{n(),on={render:r,title:`Components/Document/Recommendation block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A recommendation block states one action, who does it, by when, and why.

\`.cf-recommendation-block\``}},confection:{guidance:`## When to use

- The next step at the end of a [\`report-section\`](?path=/docs/components-document-report-section--docs), such as "Delete 14 unattached disks in the sandbox projects".
- The fix for a finding in a security findings report.
- A list of numbered recommendations at the end of a report.

## When not to use

- A choice between options that needs an approval: use [\`decision-request\`](?path=/docs/examples-decision-request--docs).
- A fact the reader needs to know: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- A step in a procedure the reader follows once: use an ordered list.
- A task that already has a ticket and needs tracking: link to the ticket in the block. Do not copy its status.

## Content rules

1. The action starts with a verb in the imperative: "Delete", "Rotate", "Approve", "Move". It does not start with "Consider" or "Evaluate".
2. The action names the exact object: the project, the bucket, the role, or the ticket.
3. The action is one sentence of at most 25 words.
4. The reason states a number: a count, a cost, an age, or a deadline.
5. The owner is a team or a role, such as "application team" or "Example Company support team". It is not a person's name.
6. The due date is one date. A phrase such as "as soon as possible" is never a due date.
7. The effect is a figure: "saves $4,100 per month", "closes 3 High findings".
8. The words "should", "might", and "could" do not appear in \`action\`.
9. A report with more than 5 recommendations has a summary table, and the recommendations are in the list variant.

## Accessibility

- 1.3.1 Info and relationships: facts are a description list or a table with labels. The block is not a layout table.
- 1.4.1 Use of color: priority is a word. The brand color only decorates.
- 1.4.3 Contrast (minimum): the action and the facts meet 4.5:1 on the brand tint surface.
- 2.4.4 Link purpose: a \`reference\` link reads "Finding SEC-2026-1042" or "Section 3, Cost by account".
- 4.1.3 Status messages: not applicable, because the block is static content. In email it has no live region.
- ARIA pattern: \`role="note"\` on the single variant in HTML. The block is labelled by its \`action\`.

## Related items

- [\`report-section\`](?path=/docs/components-document-report-section--docs): holds the block as its next step.
- [\`executive-summary\`](?path=/docs/examples-executive-summary--docs): holds the summary table of all recommendations.
- [\`decision-request\`](?path=/docs/examples-decision-request--docs): used when the action needs an approval.
- [\`findings-summary\`](?path=/docs/examples-findings-summary--docs): the findings the actions close.
- [\`callout\`](?path=/docs/components-callouts-callout--docs): the brand variant is the surface of the single variant.`,components:{},events:[]}}},M={name:`One recommendation`,args:{innerHTML:`<div class="cf-container">
  <article class="cf-recommendation-block cf-recommendation-block--single">
    <p class="cf-recommendation-block__eyebrow">Recommendation 1, do first</p>
    <p class="cf-recommendation-block__action">
      Remove public access from the object storage bucket parks-portal-exports.
    </p>
    <p class="cf-recommendation-block__reason">
      The bucket holds 2,300 files and any internet user can read them. The
      finding is 21 days old, which is 14 days past the 7-day target for
      Critical findings.
    </p>
    <dl class="cf-recommendation-block__facts">
      <div class="cf-recommendation-block__fact">
        <dt class="cf-recommendation-block__label">Owner</dt>
        <dd class="cf-recommendation-block__value">
          Parks department application team
        </dd>
      </div>
      <div class="cf-recommendation-block__fact">
        <dt class="cf-recommendation-block__label">Due</dt>
        <dd class="cf-recommendation-block__value">November 6, 2026</dd>
      </div>
      <div class="cf-recommendation-block__fact">
        <dt class="cf-recommendation-block__label">Effect</dt>
        <dd class="cf-recommendation-block__value">
          Closes 1 of 3 Critical findings
        </dd>
      </div>
    </dl>
    <p class="cf-recommendation-block__reference">
      Finding SEC-2026-1042, Section 4
    </p>
  </article>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},N={name:`List of recommendations`,args:{innerHTML:`<div class="cf-container">
  <ol class="cf-recommendation-block__list">
    <li>
      <article class="cf-recommendation-block cf-recommendation-block--list">
        <p class="cf-recommendation-block__eyebrow">
          Recommendation 2, do first
        </p>
        <p class="cf-recommendation-block__action">
          Restrict remote desktop access on the firewall rules of the project
          water-billing-prod to the office network ranges.
        </p>
        <p class="cf-recommendation-block__reason">
          Any internet address can open a remote desktop session to 3 virtual
          machines. The finding is 5 days old and the 7-day target ends on
          November 2, 2026.
        </p>
        <dl class="cf-recommendation-block__facts">
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Owner</dt>
            <dd class="cf-recommendation-block__value">
              Water utility application team
            </dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Due</dt>
            <dd class="cf-recommendation-block__value">November 2, 2026</dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Effect</dt>
            <dd class="cf-recommendation-block__value">
              Closes 1 of 3 Critical findings
            </dd>
          </div>
        </dl>
        <p class="cf-recommendation-block__reference">
          Finding SEC-2026-1088, Section 4
        </p>
      </article>
    </li>
    <li>
      <article class="cf-recommendation-block cf-recommendation-block--list">
        <p class="cf-recommendation-block__eyebrow">
          Recommendation 3, do next
        </p>
        <p class="cf-recommendation-block__action">
          Rotate the 6 service account keys older than 90 days in the project
          transit-trip-planner-prod.
        </p>
        <p class="cf-recommendation-block__reason">
          The oldest key is 214 days old. Keys older than 90 days cause 6 of the
          14 High findings.
        </p>
        <dl class="cf-recommendation-block__facts">
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Owner</dt>
            <dd class="cf-recommendation-block__value">
              Transit agency application team
            </dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Due</dt>
            <dd class="cf-recommendation-block__value">December 4, 2026</dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Effect</dt>
            <dd class="cf-recommendation-block__value">
              Closes 6 High findings
            </dd>
          </div>
        </dl>
        <p class="cf-recommendation-block__reference">
          Finding SEC-2026-0931, Section 4
        </p>
      </article>
    </li>
    <li>
      <article class="cf-recommendation-block cf-recommendation-block--list">
        <p class="cf-recommendation-block__eyebrow">Recommendation 4, plan</p>
        <p class="cf-recommendation-block__action">
          Enable data access audit logs in the 12 projects that do not export
          them to the organization log sink.
        </p>
        <p class="cf-recommendation-block__reason">
          Without these logs the security operations team cannot reconstruct who
          read data in 12 of 212 projects.
        </p>
        <dl class="cf-recommendation-block__facts">
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Owner</dt>
            <dd class="cf-recommendation-block__value">
              Records office platform team
            </dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Due</dt>
            <dd class="cf-recommendation-block__value">January 15, 2027</dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Effect</dt>
            <dd class="cf-recommendation-block__value">
              Closes 4 High findings
            </dd>
          </div>
        </dl>
        <p class="cf-recommendation-block__reference">
          Finding SEC-2026-0987, Section 4
        </p>
      </article>
    </li>
  </ol>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},P={name:`Recommendations in a table`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-table__wrapper">
    <table class="cf-table cf-table--compact">
      <caption class="cf-table__caption">Recommendations, by priority</caption>
      <thead class="cf-table__head">
        <tr class="cf-table__row">
          <th scope="col" class="cf-table__header-cell cf-numeric-cell">
            Number
          </th>
          <th scope="col" class="cf-table__header-cell">Action</th>
          <th scope="col" class="cf-table__header-cell">Owner</th>
          <th scope="col" class="cf-table__header-cell">Due</th>
        </tr>
      </thead>
      <tbody class="cf-table__body">
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            1
          </th>
          <td class="cf-table__cell">
            Remove public access from the object storage bucket
            parks-portal-exports
          </td>
          <td class="cf-table__cell">Parks department application team</td>
          <td class="cf-table__cell">November 6, 2026</td>
        </tr>
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            2
          </th>
          <td class="cf-table__cell">
            Restrict remote desktop access on the firewall rules of the project
            water-billing-prod to the office network ranges
          </td>
          <td class="cf-table__cell">Water utility application team</td>
          <td class="cf-table__cell">November 2, 2026</td>
        </tr>
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            3
          </th>
          <td class="cf-table__cell">
            Rotate the 6 service account keys older than 90 days in the project
            transit-trip-planner-prod
          </td>
          <td class="cf-table__cell">Transit agency application team</td>
          <td class="cf-table__cell">December 4, 2026</td>
        </tr>
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            4
          </th>
          <td class="cf-table__cell">
            Enable data access audit logs in the 12 projects that do not export
            them to the organization log sink
          </td>
          <td class="cf-table__cell">Records office platform team</td>
          <td class="cf-table__cell">January 15, 2027</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},sn=[`Sample1`,`Sample2`,`Sample3`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "One recommendation",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <article class=\\"cf-recommendation-block cf-recommendation-block--single\\">\\n    <p class=\\"cf-recommendation-block__eyebrow\\">Recommendation 1, do first</p>\\n    <p class=\\"cf-recommendation-block__action\\">\\n      Remove public access from the object storage bucket parks-portal-exports.\\n    </p>\\n    <p class=\\"cf-recommendation-block__reason\\">\\n      The bucket holds 2,300 files and any internet user can read them. The\\n      finding is 21 days old, which is 14 days past the 7-day target for\\n      Critical findings.\\n    </p>\\n    <dl class=\\"cf-recommendation-block__facts\\">\\n      <div class=\\"cf-recommendation-block__fact\\">\\n        <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n        <dd class=\\"cf-recommendation-block__value\\">\\n          Parks department application team\\n        </dd>\\n      </div>\\n      <div class=\\"cf-recommendation-block__fact\\">\\n        <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n        <dd class=\\"cf-recommendation-block__value\\">November 6, 2026</dd>\\n      </div>\\n      <div class=\\"cf-recommendation-block__fact\\">\\n        <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n        <dd class=\\"cf-recommendation-block__value\\">\\n          Closes 1 of 3 Critical findings\\n        </dd>\\n      </div>\\n    </dl>\\n    <p class=\\"cf-recommendation-block__reference\\">\\n      Finding SEC-2026-1042, Section 4\\n    </p>\\n  </article>\\n</div>"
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
  "name": "List of recommendations",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <ol class=\\"cf-recommendation-block__list\\">\\n    <li>\\n      <article class=\\"cf-recommendation-block cf-recommendation-block--list\\">\\n        <p class=\\"cf-recommendation-block__eyebrow\\">\\n          Recommendation 2, do first\\n        </p>\\n        <p class=\\"cf-recommendation-block__action\\">\\n          Restrict remote desktop access on the firewall rules of the project\\n          water-billing-prod to the office network ranges.\\n        </p>\\n        <p class=\\"cf-recommendation-block__reason\\">\\n          Any internet address can open a remote desktop session to 3 virtual\\n          machines. The finding is 5 days old and the 7-day target ends on\\n          November 2, 2026.\\n        </p>\\n        <dl class=\\"cf-recommendation-block__facts\\">\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Water utility application team\\n            </dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">November 2, 2026</dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Closes 1 of 3 Critical findings\\n            </dd>\\n          </div>\\n        </dl>\\n        <p class=\\"cf-recommendation-block__reference\\">\\n          Finding SEC-2026-1088, Section 4\\n        </p>\\n      </article>\\n    </li>\\n    <li>\\n      <article class=\\"cf-recommendation-block cf-recommendation-block--list\\">\\n        <p class=\\"cf-recommendation-block__eyebrow\\">\\n          Recommendation 3, do next\\n        </p>\\n        <p class=\\"cf-recommendation-block__action\\">\\n          Rotate the 6 service account keys older than 90 days in the project\\n          transit-trip-planner-prod.\\n        </p>\\n        <p class=\\"cf-recommendation-block__reason\\">\\n          The oldest key is 214 days old. Keys older than 90 days cause 6 of the\\n          14 High findings.\\n        </p>\\n        <dl class=\\"cf-recommendation-block__facts\\">\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Transit agency application team\\n            </dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">December 4, 2026</dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Closes 6 High findings\\n            </dd>\\n          </div>\\n        </dl>\\n        <p class=\\"cf-recommendation-block__reference\\">\\n          Finding SEC-2026-0931, Section 4\\n        </p>\\n      </article>\\n    </li>\\n    <li>\\n      <article class=\\"cf-recommendation-block cf-recommendation-block--list\\">\\n        <p class=\\"cf-recommendation-block__eyebrow\\">Recommendation 4, plan</p>\\n        <p class=\\"cf-recommendation-block__action\\">\\n          Enable data access audit logs in the 12 projects that do not export\\n          them to the organization log sink.\\n        </p>\\n        <p class=\\"cf-recommendation-block__reason\\">\\n          Without these logs the security operations team cannot reconstruct who\\n          read data in 12 of 212 projects.\\n        </p>\\n        <dl class=\\"cf-recommendation-block__facts\\">\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Records office platform team\\n            </dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">January 15, 2027</dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Closes 4 High findings\\n            </dd>\\n          </div>\\n        </dl>\\n        <p class=\\"cf-recommendation-block__reference\\">\\n          Finding SEC-2026-0987, Section 4\\n        </p>\\n      </article>\\n    </li>\\n  </ol>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Recommendations in a table",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-table__wrapper\\">\\n    <table class=\\"cf-table cf-table--compact\\">\\n      <caption class=\\"cf-table__caption\\">Recommendations, by priority</caption>\\n      <thead class=\\"cf-table__head\\">\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n            Number\\n          </th>\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Action</th>\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Owner</th>\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Due</th>\\n        </tr>\\n      </thead>\\n      <tbody class=\\"cf-table__body\\">\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            1\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Remove public access from the object storage bucket\\n            parks-portal-exports\\n          </td>\\n          <td class=\\"cf-table__cell\\">Parks department application team</td>\\n          <td class=\\"cf-table__cell\\">November 6, 2026</td>\\n        </tr>\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            2\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Restrict remote desktop access on the firewall rules of the project\\n            water-billing-prod to the office network ranges\\n          </td>\\n          <td class=\\"cf-table__cell\\">Water utility application team</td>\\n          <td class=\\"cf-table__cell\\">November 2, 2026</td>\\n        </tr>\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            3\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Rotate the 6 service account keys older than 90 days in the project\\n            transit-trip-planner-prod\\n          </td>\\n          <td class=\\"cf-table__cell\\">Transit agency application team</td>\\n          <td class=\\"cf-table__cell\\">December 4, 2026</td>\\n        </tr>\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            4\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Enable data access audit logs in the 12 projects that do not export\\n            them to the organization log sink\\n          </td>\\n          <td class=\\"cf-table__cell\\">Records office platform team</td>\\n          <td class=\\"cf-table__cell\\">January 15, 2027</td>\\n        </tr>\\n      </tbody>\\n    </table>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...P.parameters?.docs?.source}}}})))()}var ln=t({Sample1:()=>F,Sample2:()=>I,Sample3:()=>L,__namedExportsOrder:()=>dn,default:()=>un}),un,F,I,L,dn;function er(){return(er=e((()=>{n(),un={render:r,title:`Components/Document/Report section`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A report section states one topic with a heading, a one-sentence conclusion, the evidence for it, and the next step.

\`.cf-report-section\``}},confection:{guidance:`## When to use

- Every numbered part of a report, such as "3 Cost by account" in the quarterly service cost report to account CTOs.
- Every part of a findings report that covers one topic, such as "2 Storage exposure" in a security findings report.
- A section of a memo or policy document that holds evidence, such as a table, a figure, or a list of figures.

## When not to use

- The one-page summary at the front of a report: use [\`executive-summary\`](?path=/docs/examples-executive-summary--docs).
- A count of findings by severity: use [\`findings-summary\`](?path=/docs/examples-findings-summary--docs).
- One action with an owner and a due date: use [\`recommendation-block\`](?path=/docs/components-document-recommendation-block--docs).
- A question that needs an approval: use [\`decision-request\`](?path=/docs/examples-decision-request--docs).
- Supporting data placed after the body: use [\`appendix-section\`](?path=/docs/components-document-appendix-section--docs).

## Content rules

1. The heading names the finding when there is one: "Cloud spend rose 8 percent in the third quarter of 2026". It names the topic when there is no finding: "Spend by account".
2. The conclusion is one sentence, at most 30 words, with the number that matters: "Account service spend was $1,284,600, which is $34,600 under the approved budget of $1,319,200."
3. The conclusion does not repeat the heading.
4. Each paragraph holds one topic. A paragraph is at most 5 lines at 468 pt width.
5. Name the period and the unit in every number: "Q3 2026", "USD", "projects".
6. The source line states the system, the dataset or report, and the date: "Source: Cloud Billing export, dataset billing_export, read 2026-10-02."
7. Write dates in prose as "October 2, 2026" and in tables and source lines as 2026-10-02.
8. A section has at most 1 \`table\` and 1 figure per subsection. Put further tables in an [\`appendix-section\`](?path=/docs/components-document-appendix-section--docs).
9. The next step names an owner and a date through a [\`recommendation-block\`](?path=/docs/components-document-recommendation-block--docs). "Monitor the situation" is not a next step.
10. A section with nothing to report keeps its heading and states the fact in one sentence. It does not show a table with no rows.

## Accessibility

- 1.3.1 Info and relationships: the heading uses the heading style of the medium, in order, with no skipped level.
- 1.4.1 Use of color: the conclusion and the evidence carry meaning in text. Color only adds to them.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on white paper in color and in grayscale.
- 1.1.1 Non-text content: every figure has alt text that states its main finding, and a \`table\` with the same values follows it.
- 2.4.6 Headings and labels: the heading describes the section.
- ARIA pattern: None. In HTML email the section is a heading followed by content cells.

## Related items

- [\`executive-summary\`](?path=/docs/examples-executive-summary--docs), [\`findings-summary\`](?path=/docs/examples-findings-summary--docs), [\`recommendation-block\`](?path=/docs/components-document-recommendation-block--docs), [\`decision-request\`](?path=/docs/examples-decision-request--docs), [\`appendix-section\`](?path=/docs/components-document-appendix-section--docs): other parts of a report.
- [\`document-page\`](?path=/docs/components-document-document-page--docs): the sheet that holds the section.
- [\`table\`](?path=/docs/components-data-display-table--docs), [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs), [\`callout\`](?path=/docs/components-callouts-callout--docs), [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs): the evidence.`,components:{},events:[]}}},F={name:`Section with text evidence`,args:{innerHTML:`<section
  class="cf-report-section cf-report-section--opening"
  aria-labelledby="rs-text"
>
  <p class="cf-report-section__eyebrow">Section 3</p>
  <h1 class="cf-report-section__heading" id="rs-text">
    Shared network costs follow each department's traffic
  </h1>
  <p class="cf-report-section__conclusion">
    The shared networking project cost $76,900 in the third quarter of 2026, and
    each department paid the share of traffic it sent.
  </p>
  <div class="cf-report-section__evidence">
    <p class="cf-paragraph">
      The office runs one networking project for all departments. It holds the
      VPN to on-premises networks and the peering for every department workload.
      Appendix B shows how the monthly cost is split.
    </p>
    <ul class="cf-unordered-list">
      <li class="cf-unordered-list__item">
        The Parks department sent 41 percent of the traffic and paid $31,500.
      </li>
      <li class="cf-unordered-list__item">
        The Transit agency sent 27 percent and paid $20,800.
      </li>
      <li class="cf-unordered-list__item">
        The Library district and the Water utility sent 32 percent and paid
        $24,600.
      </li>
    </ul>
  </div>
  <div class="cf-report-section__next-step">
    <p class="cf-paragraph">No action is required.</p>
  </div>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},I={name:`Section with a table and key figures`,args:{innerHTML:`<section
  class="cf-report-section cf-report-section--opening"
  aria-labelledby="rs-data"
>
  <p class="cf-report-section__eyebrow">Section 2</p>
  <h1 class="cf-report-section__heading" id="rs-data">
    Cloud spend rose 8.0 percent in the third quarter of 2026
  </h1>
  <p class="cf-report-section__conclusion">
    Platform spend was $1,284,600, which is $34,600 under the approved budget of
    $1,319,200.
  </p>
  <div class="cf-report-section__evidence">
    <section class="cf-document-page__figures" aria-label="Key figures">
      <p class="cf-document-page__figures-period">
        Third quarter of 2026, compared with the second quarter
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
            <p class="cf-stat-block__label">Projects</p>
            <p class="cf-stat-block__value">212</p>
            <p class="cf-stat-block__footer">
              <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
              of </span>19</span><span class="cf-stat-block__context">since Q2
              2026</span>
            </p>
          </div>
        </li>
      </ul>
    </section>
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
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Parks department
            </th>
            <td class="cf-table__cell cf-numeric-cell">412,300</td>
            <td class="cf-table__cell cf-numeric-cell">up 6.1 percent</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Transit agency
            </th>
            <td class="cf-table__cell cf-numeric-cell">318,900</td>
            <td class="cf-table__cell cf-numeric-cell">up 5.9 percent</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Library district
            </th>
            <td class="cf-table__cell cf-numeric-cell">287,100</td>
            <td class="cf-table__cell cf-numeric-cell">up 9.4 percent</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <p class="cf-report-section__source">
    Source: Billing export, dataset billing_export, read 2026-10-02.
  </p>
  <div class="cf-report-section__next-step">
    <p class="cf-paragraph">No action is required.</p>
  </div>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},L={name:`Section with a chart`,args:{innerHTML:`<section
  class="cf-report-section cf-report-section--opening"
  aria-labelledby="rs-chart"
>
  <p class="cf-report-section__eyebrow">Section 2</p>
  <h1 class="cf-report-section__heading" id="rs-chart">
    Monthly spend rose each month of the third quarter
  </h1>
  <p class="cf-report-section__conclusion">
    Monthly platform spend rose 8.0 percent from $412,800 in July to $445,700 in
    September 2026.
  </p>
  <div class="cf-report-section__evidence">
    <figure class="cf-figure-and-caption">
      <div class="cf-figure-and-caption__media">
        <svg
          viewBox="0 0 600 200"
          role="img"
          aria-label="Monthly platform spend rose from $412,800 in July 2026 to $445,700 in September 2026. The table below lists the values."
        >
          <line
            x1="56"
            x2="584"
            y1="160"
            y2="160"
            style="stroke: var(--cf-color-border-subtle)"
          ></line>
          <line
            x1="56"
            x2="584"
            y1="100"
            y2="100"
            style="stroke: var(--cf-color-border-subtle)"
          ></line>
          <line
            x1="56"
            x2="584"
            y1="40"
            y2="40"
            style="stroke: var(--cf-color-border-subtle)"
          ></line>
          <rect
            x="96"
            y="36.16000000000001"
            width="104"
            height="123.83999999999999"
            rx="3"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <text
            x="148"
            y="28.16000000000001"
            text-anchor="middle"
            font-size="13"
            font-weight="600"
            style="fill: var(--cf-color-text-primary)"
          >
            412,800
          </text>
          <text
            x="148"
            y="182"
            text-anchor="middle"
            font-size="12"
            style="fill: var(--cf-color-text-secondary)"
          >
            July
          </text>
          <rect
            x="264"
            y="32.170000000000016"
            width="104"
            height="127.82999999999998"
            rx="3"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <text
            x="316"
            y="24.170000000000016"
            text-anchor="middle"
            font-size="13"
            font-weight="600"
            style="fill: var(--cf-color-text-primary)"
          >
            426,100
          </text>
          <text
            x="316"
            y="182"
            text-anchor="middle"
            font-size="12"
            style="fill: var(--cf-color-text-secondary)"
          >
            August
          </text>
          <rect
            x="432"
            y="26.29000000000002"
            width="104"
            height="133.70999999999998"
            rx="3"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <text
            x="484"
            y="18.29000000000002"
            text-anchor="middle"
            font-size="13"
            font-weight="600"
            style="fill: var(--cf-color-text-primary)"
          >
            445,700
          </text>
          <text
            x="484"
            y="182"
            text-anchor="middle"
            font-size="12"
            style="fill: var(--cf-color-text-secondary)"
          >
            September
          </text>
        </svg>
      </div>
      <figcaption class="cf-figure-and-caption__caption cf-caption-text">
        <strong class="cf-figure-and-caption__label">Figure 1.</strong> Monthly
        platform spend in dollars, July to September 2026.
      </figcaption>
    </figure>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Spend by month, third quarter of 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Month</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Spend (USD)
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              July 2026
            </th>
            <td class="cf-table__cell cf-numeric-cell">412,800</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              August 2026
            </th>
            <td class="cf-table__cell cf-numeric-cell">426,100</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              September 2026
            </th>
            <td class="cf-table__cell cf-numeric-cell">445,700</td>
          </tr>
        </tbody>
        <tfoot class="cf-table__foot">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Total, third quarter
            </th>
            <td class="cf-table__cell cf-numeric-cell">1,284,600</td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
  <p class="cf-report-section__source">
    Source: Billing export, dataset billing_export, read 2026-10-02.
  </p>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dn=[`Sample1`,`Sample2`,`Sample3`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Section with text evidence",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-report-section cf-report-section--opening\\"\\n  aria-labelledby=\\"rs-text\\"\\n>\\n  <p class=\\"cf-report-section__eyebrow\\">Section 3</p>\\n  <h1 class=\\"cf-report-section__heading\\" id=\\"rs-text\\">\\n    Shared network costs follow each department's traffic\\n  </h1>\\n  <p class=\\"cf-report-section__conclusion\\">\\n    The shared networking project cost $76,900 in the third quarter of 2026, and\\n    each department paid the share of traffic it sent.\\n  </p>\\n  <div class=\\"cf-report-section__evidence\\">\\n    <p class=\\"cf-paragraph\\">\\n      The office runs one networking project for all departments. It holds the\\n      VPN to on-premises networks and the peering for every department workload.\\n      Appendix B shows how the monthly cost is split.\\n    </p>\\n    <ul class=\\"cf-unordered-list\\">\\n      <li class=\\"cf-unordered-list__item\\">\\n        The Parks department sent 41 percent of the traffic and paid $31,500.\\n      </li>\\n      <li class=\\"cf-unordered-list__item\\">\\n        The Transit agency sent 27 percent and paid $20,800.\\n      </li>\\n      <li class=\\"cf-unordered-list__item\\">\\n        The Library district and the Water utility sent 32 percent and paid\\n        $24,600.\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-report-section__next-step\\">\\n    <p class=\\"cf-paragraph\\">No action is required.</p>\\n  </div>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Section with a table and key figures",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-report-section cf-report-section--opening\\"\\n  aria-labelledby=\\"rs-data\\"\\n>\\n  <p class=\\"cf-report-section__eyebrow\\">Section 2</p>\\n  <h1 class=\\"cf-report-section__heading\\" id=\\"rs-data\\">\\n    Cloud spend rose 8.0 percent in the third quarter of 2026\\n  </h1>\\n  <p class=\\"cf-report-section__conclusion\\">\\n    Platform spend was $1,284,600, which is $34,600 under the approved budget of\\n    $1,319,200.\\n  </p>\\n  <div class=\\"cf-report-section__evidence\\">\\n    <section class=\\"cf-document-page__figures\\" aria-label=\\"Key figures\\">\\n      <p class=\\"cf-document-page__figures-period\\">\\n        Third quarter of 2026, compared with the second quarter\\n      </p>\\n      <ul class=\\"cf-document-page__figure-list\\" role=\\"list\\">\\n        <li class=\\"cf-document-page__figure\\">\\n          <div class=\\"cf-stat-block\\">\\n            <p class=\\"cf-stat-block__label\\">Total spend</p>\\n            <p class=\\"cf-stat-block__value\\">$1.28M</p>\\n            <p class=\\"cf-stat-block__footer\\">\\n              <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n              of </span>8.0\\n              percent</span><span class=\\"cf-stat-block__context\\">since Q2\\n              2026</span>\\n            </p>\\n          </div>\\n        </li>\\n        <li class=\\"cf-document-page__figure\\">\\n          <div class=\\"cf-stat-block\\">\\n            <p class=\\"cf-stat-block__label\\">Under budget</p>\\n            <p class=\\"cf-stat-block__value\\">$34.6K</p>\\n            <p class=\\"cf-stat-block__footer\\">\\n              <span class=\\"cf-stat-block__delta cf-stat-block__delta--none\\"><span class=\\"cf-visually-hidden-text\\"></span>Of\\n              $1.32M</span><span class=\\"cf-stat-block__context\\">approved</span>\\n            </p>\\n          </div>\\n        </li>\\n        <li class=\\"cf-document-page__figure\\">\\n          <div class=\\"cf-stat-block\\">\\n            <p class=\\"cf-stat-block__label\\">Projects</p>\\n            <p class=\\"cf-stat-block__value\\">212</p>\\n            <p class=\\"cf-stat-block__footer\\">\\n              <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n              of </span>19</span><span class=\\"cf-stat-block__context\\">since Q2\\n              2026</span>\\n            </p>\\n          </div>\\n        </li>\\n      </ul>\\n    </section>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Spend by department, third quarter of 2026\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Department</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Q3 2026 (USD)\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Change\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Parks department\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">412,300</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 6.1 percent</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Transit agency\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">318,900</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 5.9 percent</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Library district\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">287,100</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">up 9.4 percent</td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n  </div>\\n  <p class=\\"cf-report-section__source\\">\\n    Source: Billing export, dataset billing_export, read 2026-10-02.\\n  </p>\\n  <div class=\\"cf-report-section__next-step\\">\\n    <p class=\\"cf-paragraph\\">No action is required.</p>\\n  </div>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Section with a chart",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-report-section cf-report-section--opening\\"\\n  aria-labelledby=\\"rs-chart\\"\\n>\\n  <p class=\\"cf-report-section__eyebrow\\">Section 2</p>\\n  <h1 class=\\"cf-report-section__heading\\" id=\\"rs-chart\\">\\n    Monthly spend rose each month of the third quarter\\n  </h1>\\n  <p class=\\"cf-report-section__conclusion\\">\\n    Monthly platform spend rose 8.0 percent from $412,800 in July to $445,700 in\\n    September 2026.\\n  </p>\\n  <div class=\\"cf-report-section__evidence\\">\\n    <figure class=\\"cf-figure-and-caption\\">\\n      <div class=\\"cf-figure-and-caption__media\\">\\n        <svg\\n          viewBox=\\"0 0 600 200\\"\\n          role=\\"img\\"\\n          aria-label=\\"Monthly platform spend rose from $412,800 in July 2026 to $445,700 in September 2026. The table below lists the values.\\"\\n        >\\n          <line\\n            x1=\\"56\\"\\n            x2=\\"584\\"\\n            y1=\\"160\\"\\n            y2=\\"160\\"\\n            style=\\"stroke: var(--cf-color-border-subtle)\\"\\n          ></line>\\n          <line\\n            x1=\\"56\\"\\n            x2=\\"584\\"\\n            y1=\\"100\\"\\n            y2=\\"100\\"\\n            style=\\"stroke: var(--cf-color-border-subtle)\\"\\n          ></line>\\n          <line\\n            x1=\\"56\\"\\n            x2=\\"584\\"\\n            y1=\\"40\\"\\n            y2=\\"40\\"\\n            style=\\"stroke: var(--cf-color-border-subtle)\\"\\n          ></line>\\n          <rect\\n            x=\\"96\\"\\n            y=\\"36.16000000000001\\"\\n            width=\\"104\\"\\n            height=\\"123.83999999999999\\"\\n            rx=\\"3\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <text\\n            x=\\"148\\"\\n            y=\\"28.16000000000001\\"\\n            text-anchor=\\"middle\\"\\n            font-size=\\"13\\"\\n            font-weight=\\"600\\"\\n            style=\\"fill: var(--cf-color-text-primary)\\"\\n          >\\n            412,800\\n          </text>\\n          <text\\n            x=\\"148\\"\\n            y=\\"182\\"\\n            text-anchor=\\"middle\\"\\n            font-size=\\"12\\"\\n            style=\\"fill: var(--cf-color-text-secondary)\\"\\n          >\\n            July\\n          </text>\\n          <rect\\n            x=\\"264\\"\\n            y=\\"32.170000000000016\\"\\n            width=\\"104\\"\\n            height=\\"127.82999999999998\\"\\n            rx=\\"3\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <text\\n            x=\\"316\\"\\n            y=\\"24.170000000000016\\"\\n            text-anchor=\\"middle\\"\\n            font-size=\\"13\\"\\n            font-weight=\\"600\\"\\n            style=\\"fill: var(--cf-color-text-primary)\\"\\n          >\\n            426,100\\n          </text>\\n          <text\\n            x=\\"316\\"\\n            y=\\"182\\"\\n            text-anchor=\\"middle\\"\\n            font-size=\\"12\\"\\n            style=\\"fill: var(--cf-color-text-secondary)\\"\\n          >\\n            August\\n          </text>\\n          <rect\\n            x=\\"432\\"\\n            y=\\"26.29000000000002\\"\\n            width=\\"104\\"\\n            height=\\"133.70999999999998\\"\\n            rx=\\"3\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <text\\n            x=\\"484\\"\\n            y=\\"18.29000000000002\\"\\n            text-anchor=\\"middle\\"\\n            font-size=\\"13\\"\\n            font-weight=\\"600\\"\\n            style=\\"fill: var(--cf-color-text-primary)\\"\\n          >\\n            445,700\\n          </text>\\n          <text\\n            x=\\"484\\"\\n            y=\\"182\\"\\n            text-anchor=\\"middle\\"\\n            font-size=\\"12\\"\\n            style=\\"fill: var(--cf-color-text-secondary)\\"\\n          >\\n            September\\n          </text>\\n        </svg>\\n      </div>\\n      <figcaption class=\\"cf-figure-and-caption__caption cf-caption-text\\">\\n        <strong class=\\"cf-figure-and-caption__label\\">Figure 1.</strong> Monthly\\n        platform spend in dollars, July to September 2026.\\n      </figcaption>\\n    </figure>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Spend by month, third quarter of 2026\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Month</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Spend (USD)\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              July 2026\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">412,800</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              August 2026\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">426,100</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              September 2026\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">445,700</td>\\n          </tr>\\n        </tbody>\\n        <tfoot class=\\"cf-table__foot\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Total, third quarter\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">1,284,600</td>\\n          </tr>\\n        </tfoot>\\n      </table>\\n    </div>\\n  </div>\\n  <p class=\\"cf-report-section__source\\">\\n    Source: Billing export, dataset billing_export, read 2026-10-02.\\n  </p>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...L.parameters?.docs?.source}}}})))()}var tr=t({Sample1:()=>R,Sample2:()=>z,Sample3:()=>B,__namedExportsOrder:()=>rr,default:()=>nr}),nr,R,z,B,rr;function ir(){return(ir=e((()=>{n(),nr={render:r,title:`Components/Document/Running header and footer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A running header and footer is the thin row at the top and the thin row at the bottom of a printed page that repeat the document title, the section, the classification, and the page number.

\`.cf-running-header-and-footer\``}},confection:{guidance:`## When to use

- Every page of a report or policy document after the cover.
- Every page of a PDF that readers print or file.

## When not to use

- The cover or first page title area: use [\`document-title-block\`](?path=/docs/examples-document-title-block--docs).
- The top and bottom of a web page: use [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs) and [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs).
- Slides: the slide master supplies the slide number and the footer.

## Content rules

1. The header has the document title at the start and the current section name at the end. Both are short: the title as written on the cover, the section name at most 6 words.
2. The footer has the classification at the start, such as "Internal", and the page number at the end.
3. The cover page has no running header or footer.
4. A row holds one line of text. Text that is longer is shortened by the author, not wrapped.

## Accessibility

- 1.3.1 Info and relationships: in HTML, the header row is a \`header\` element and the footer row is a \`footer\` element inside the page. They are not page landmarks.
- 1.4.3 Contrast (minimum): [\`color.text.secondary\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.4 Resize text: the rows wrap at 200 percent text and do not overflow.
- ARIA pattern: none.

## Related items

- [\`page-number\`](?path=/docs/components-document-page-number--docs): the page number in the footer.
- [\`document-title-block\`](?path=/docs/examples-document-title-block--docs): the cover, which has no running rows.
- [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs), [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs): the web equivalents.`,components:{},events:[]}}},R={name:`Page in a letter frame`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <p class="cf-running-header-and-footer__start">
      Cloud landing zone assessment
    </p>
    <p class="cf-running-header-and-footer__end">Network settings</p>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-stack">
      <h2 class="cf-section-heading">Network settings</h2>
      <p class="cf-paragraph cf-body-text">
        Every department workload connects to the shared networking project
        through peering. The platform team reviews each peering request and
        confirms that the address range does not overlap an existing range.
      </p>
      <p class="cf-paragraph cf-body-text">
        On-premises connectivity runs over the VPN in the networking project.
        Firewall rules default to deny, and each department owns the rules
        inside its own project.
      </p>
      <p class="cf-paragraph cf-body-text">
        Logs from every project flow to the organization log sink. The security
        operations team reads the sink and alerts on changes to firewall rules,
        peering, and routes.
      </p>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <p class="cf-running-header-and-footer__start">Internal</p>
    <p class="cf-running-header-and-footer__end">
      <span class="cf-page-number cf-page-number--tabular">
        <span class="cf-page-number__label">Page
        </span><span class="cf-page-number__current">3</span><span class="cf-page-number__separator">
        of </span><span class="cf-page-number__total">12</span>
      </span>
    </p>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},z={name:`Page in the flow`,args:{innerHTML:`<div class="cf-running-header-and-footer">
  <header class="cf-running-header-and-footer__header">
    <p class="cf-running-header-and-footer__start">
      Cloud landing zone assessment
    </p>
    <p class="cf-running-header-and-footer__end">Network settings</p>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-stack">
      <h2 class="cf-section-heading">Network settings</h2>
      <p class="cf-paragraph cf-body-text">
        Every department workload connects to the shared networking project
        through peering. The platform team reviews each peering request and
        confirms that the address range does not overlap an existing range.
      </p>
      <p class="cf-paragraph cf-body-text">
        On-premises connectivity runs over the VPN in the networking project.
        Firewall rules default to deny, and each department owns the rules
        inside its own project.
      </p>
      <p class="cf-paragraph cf-body-text">
        Logs from every project flow to the organization log sink. The security
        operations team reads the sink and alerts on changes to firewall rules,
        peering, and routes.
      </p>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <p class="cf-running-header-and-footer__start">Internal</p>
    <p class="cf-running-header-and-footer__end">
      <span class="cf-page-number cf-page-number--tabular">
        <span class="cf-page-number__label">Page
        </span><span class="cf-page-number__current">3</span><span class="cf-page-number__separator">
        of </span><span class="cf-page-number__total">12</span>
      </span>
    </p>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},B={name:`Two pages side by side`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-grid cf-grid--cols-2">
    <div>
      <div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
        <header class="cf-running-header-and-footer__header">
          <p class="cf-running-header-and-footer__start">
            Portal migration review
          </p>
          <p class="cf-running-header-and-footer__end">Results</p>
        </header>
        <div class="cf-running-header-and-footer__body">
          <div class="cf-stack">
            <h2 class="cf-section-heading">Results</h2>
            <p class="cf-paragraph cf-body-text">
              Every department workload connects to the shared networking
              project through peering. The platform team reviews each peering
              request and confirms that the address range does not overlap an
              existing range.
            </p>
            <p class="cf-paragraph cf-body-text">
              On-premises connectivity runs over the VPN in the networking
              project. Firewall rules default to deny, and each department owns
              the rules inside its own project.
            </p>
            <p class="cf-paragraph cf-body-text">
              Logs from every project flow to the organization log sink. The
              security operations team reads the sink and alerts on changes to
              firewall rules, peering, and routes.
            </p>
          </div>
        </div>
        <footer class="cf-running-header-and-footer__footer">
          <p class="cf-running-header-and-footer__start">Confidential</p>
          <p class="cf-running-header-and-footer__end">
            <span class="cf-page-number cf-page-number--tabular">
              <span class="cf-page-number__label">Page
              </span><span class="cf-page-number__current">4</span><span class="cf-page-number__separator">
              of </span><span class="cf-page-number__total">9</span>
            </span>
          </p>
        </footer>
      </div>
    </div>
    <div>
      <div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
        <header class="cf-running-header-and-footer__header">
          <p class="cf-running-header-and-footer__start">
            Portal migration review
          </p>
          <p class="cf-running-header-and-footer__end">Next steps</p>
        </header>
        <div class="cf-running-header-and-footer__body">
          <div class="cf-stack">
            <h2 class="cf-section-heading">Next steps</h2>
            <p class="cf-paragraph cf-body-text">
              Every department workload connects to the shared networking
              project through peering. The platform team reviews each peering
              request and confirms that the address range does not overlap an
              existing range.
            </p>
            <p class="cf-paragraph cf-body-text">
              On-premises connectivity runs over the VPN in the networking
              project. Firewall rules default to deny, and each department owns
              the rules inside its own project.
            </p>
            <p class="cf-paragraph cf-body-text">
              Logs from every project flow to the organization log sink. The
              security operations team reads the sink and alerts on changes to
              firewall rules, peering, and routes.
            </p>
          </div>
        </div>
        <footer class="cf-running-header-and-footer__footer">
          <p class="cf-running-header-and-footer__start">Confidential</p>
          <p class="cf-running-header-and-footer__end">
            <span class="cf-page-number cf-page-number--tabular">
              <span class="cf-page-number__label">Page
              </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
              of </span><span class="cf-page-number__total">9</span>
            </span>
          </p>
        </footer>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rr=[`Sample1`,`Sample2`,`Sample3`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Page in a letter frame",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <p class=\\"cf-running-header-and-footer__start\\">\\n      Cloud landing zone assessment\\n    </p>\\n    <p class=\\"cf-running-header-and-footer__end\\">Network settings</p>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Network settings</h2>\\n      <p class=\\"cf-paragraph cf-body-text\\">\\n        Every department workload connects to the shared networking project\\n        through peering. The platform team reviews each peering request and\\n        confirms that the address range does not overlap an existing range.\\n      </p>\\n      <p class=\\"cf-paragraph cf-body-text\\">\\n        On-premises connectivity runs over the VPN in the networking project.\\n        Firewall rules default to deny, and each department owns the rules\\n        inside its own project.\\n      </p>\\n      <p class=\\"cf-paragraph cf-body-text\\">\\n        Logs from every project flow to the organization log sink. The security\\n        operations team reads the sink and alerts on changes to firewall rules,\\n        peering, and routes.\\n      </p>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n    <p class=\\"cf-running-header-and-footer__end\\">\\n      <span class=\\"cf-page-number cf-page-number--tabular\\">\\n        <span class=\\"cf-page-number__label\\">Page\\n        </span><span class=\\"cf-page-number__current\\">3</span><span class=\\"cf-page-number__separator\\">\\n        of </span><span class=\\"cf-page-number__total\\">12</span>\\n      </span>\\n    </p>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "Page in the flow",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <p class=\\"cf-running-header-and-footer__start\\">\\n      Cloud landing zone assessment\\n    </p>\\n    <p class=\\"cf-running-header-and-footer__end\\">Network settings</p>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Network settings</h2>\\n      <p class=\\"cf-paragraph cf-body-text\\">\\n        Every department workload connects to the shared networking project\\n        through peering. The platform team reviews each peering request and\\n        confirms that the address range does not overlap an existing range.\\n      </p>\\n      <p class=\\"cf-paragraph cf-body-text\\">\\n        On-premises connectivity runs over the VPN in the networking project.\\n        Firewall rules default to deny, and each department owns the rules\\n        inside its own project.\\n      </p>\\n      <p class=\\"cf-paragraph cf-body-text\\">\\n        Logs from every project flow to the organization log sink. The security\\n        operations team reads the sink and alerts on changes to firewall rules,\\n        peering, and routes.\\n      </p>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n    <p class=\\"cf-running-header-and-footer__end\\">\\n      <span class=\\"cf-page-number cf-page-number--tabular\\">\\n        <span class=\\"cf-page-number__label\\">Page\\n        </span><span class=\\"cf-page-number__current\\">3</span><span class=\\"cf-page-number__separator\\">\\n        of </span><span class=\\"cf-page-number__total\\">12</span>\\n      </span>\\n    </p>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "Two pages side by side",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-grid cf-grid--cols-2\\">\\n    <div>\\n      <div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n        <header class=\\"cf-running-header-and-footer__header\\">\\n          <p class=\\"cf-running-header-and-footer__start\\">\\n            Portal migration review\\n          </p>\\n          <p class=\\"cf-running-header-and-footer__end\\">Results</p>\\n        </header>\\n        <div class=\\"cf-running-header-and-footer__body\\">\\n          <div class=\\"cf-stack\\">\\n            <h2 class=\\"cf-section-heading\\">Results</h2>\\n            <p class=\\"cf-paragraph cf-body-text\\">\\n              Every department workload connects to the shared networking\\n              project through peering. The platform team reviews each peering\\n              request and confirms that the address range does not overlap an\\n              existing range.\\n            </p>\\n            <p class=\\"cf-paragraph cf-body-text\\">\\n              On-premises connectivity runs over the VPN in the networking\\n              project. Firewall rules default to deny, and each department owns\\n              the rules inside its own project.\\n            </p>\\n            <p class=\\"cf-paragraph cf-body-text\\">\\n              Logs from every project flow to the organization log sink. The\\n              security operations team reads the sink and alerts on changes to\\n              firewall rules, peering, and routes.\\n            </p>\\n          </div>\\n        </div>\\n        <footer class=\\"cf-running-header-and-footer__footer\\">\\n          <p class=\\"cf-running-header-and-footer__start\\">Confidential</p>\\n          <p class=\\"cf-running-header-and-footer__end\\">\\n            <span class=\\"cf-page-number cf-page-number--tabular\\">\\n              <span class=\\"cf-page-number__label\\">Page\\n              </span><span class=\\"cf-page-number__current\\">4</span><span class=\\"cf-page-number__separator\\">\\n              of </span><span class=\\"cf-page-number__total\\">9</span>\\n            </span>\\n          </p>\\n        </footer>\\n      </div>\\n    </div>\\n    <div>\\n      <div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n        <header class=\\"cf-running-header-and-footer__header\\">\\n          <p class=\\"cf-running-header-and-footer__start\\">\\n            Portal migration review\\n          </p>\\n          <p class=\\"cf-running-header-and-footer__end\\">Next steps</p>\\n        </header>\\n        <div class=\\"cf-running-header-and-footer__body\\">\\n          <div class=\\"cf-stack\\">\\n            <h2 class=\\"cf-section-heading\\">Next steps</h2>\\n            <p class=\\"cf-paragraph cf-body-text\\">\\n              Every department workload connects to the shared networking\\n              project through peering. The platform team reviews each peering\\n              request and confirms that the address range does not overlap an\\n              existing range.\\n            </p>\\n            <p class=\\"cf-paragraph cf-body-text\\">\\n              On-premises connectivity runs over the VPN in the networking\\n              project. Firewall rules default to deny, and each department owns\\n              the rules inside its own project.\\n            </p>\\n            <p class=\\"cf-paragraph cf-body-text\\">\\n              Logs from every project flow to the organization log sink. The\\n              security operations team reads the sink and alerts on changes to\\n              firewall rules, peering, and routes.\\n            </p>\\n          </div>\\n        </div>\\n        <footer class=\\"cf-running-header-and-footer__footer\\">\\n          <p class=\\"cf-running-header-and-footer__start\\">Confidential</p>\\n          <p class=\\"cf-running-header-and-footer__end\\">\\n            <span class=\\"cf-page-number cf-page-number--tabular\\">\\n              <span class=\\"cf-page-number__label\\">Page\\n              </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n              of </span><span class=\\"cf-page-number__total\\">9</span>\\n            </span>\\n          </p>\\n        </footer>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...B.parameters?.docs?.source}}}})))()}var ar=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>sr,default:()=>or}),or,V,H,U,sr;function cr(){return(cr=e((()=>{n(),or={render:r,title:`Components/Document/Section number`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A section number is the number that stands before a heading or a clause so that other text can cite it.

\`.cf-section-number\``}},confection:{guidance:`## When to use

- Number the sections of a report, a guide, or a policy document, such as "3" and "3.1".
- Number the clauses of a policy so that a reader can cite "clause 4.2".

## When not to use

- The steps of a procedure: use [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs).
- The page of a document: use [\`page-number\`](?path=/docs/components-document-page-number--docs).
- Numbers for the slides of a deck: use [\`slide-number\`](?path=/docs/components-slides-slide-number--docs).
- A heading in a document that nobody cites: leave the number out.

## Content rules

1. Number level 1 as "3", level 2 as "3.1", and level 3 as "3.1.1". Use at most 3 levels.
2. Write no final period after the number.
3. Let the medium generate the numbers from the outline. Do not type them in a word processor.
4. A cross-reference names the number: "see clause 4.2".
5. The Executive summary and the appendices keep no section number. An appendix uses a letter, such as "Appendix A".

## Accessibility

- 1.3.1 Info and relationships: in HTML the number is text inside the heading, so a screen reader reads "3.1 Spend by project". In a word processor the number is part of the list numbering and the heading style.
- 1.4.3 Contrast (minimum): [\`color.text.brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.1 Use of color: the number is text. The brand color only supports it.
- ARIA pattern: none.

## Related items

- [\`heading\`](?path=/docs/components-content-heading--docs): the text style of the heading that holds the number.
- [\`table-of-contents\`](?path=/docs/components-document-table-of-contents--docs): lists each number with its title.
- [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs): numbers steps, not sections.
- [\`policy-document\`](?path=/docs/examples-policy-document--docs): an example that numbers its clauses with an [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs).`,components:{},events:[]}}},V={name:`Section number in a heading`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Requirements</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <h2 class="cf-heading">
      <span class="cf-section-number">4.2</span> Required labels
    </h2>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},H={name:`Aligned section numbers`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Contents</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-stack cf-stack--tight">
      <h3 class="cf-heading cf-heading--title-lg">
        <span class="cf-section-number cf-section-number--aligned">1</span>
        Purpose
      </h3>
      <h3 class="cf-heading cf-heading--title-lg">
        <span class="cf-section-number cf-section-number--aligned">2</span>
        Scope
      </h3>
      <h3 class="cf-heading cf-heading--title-lg">
        <span class="cf-section-number cf-section-number--aligned">3</span>
        Definitions
      </h3>
      <h3 class="cf-heading cf-heading--title-lg">
        <span class="cf-section-number cf-section-number--aligned">4</span>
        Requirements
      </h3>
      <h3 class="cf-heading cf-heading--title-lg">
        <span class="cf-section-number cf-section-number--aligned">10</span>
        Revision history
      </h3>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},U={name:`Section numbers in a document`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Requirements</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <div class="cf-stack">
      <h2 class="cf-heading">
        <span class="cf-section-number">4</span> Requirements
      </h2>
      <h3 class="cf-heading cf-heading--headline-sm">
        <span class="cf-section-number">4.1</span> Labels
      </h3>
      <p class="cf-paragraph">
        Every project must have the labels department, workload, environment,
        cost-center, and owner-group (see clause
        <span class="cf-section-number">4.2</span> for the values).
      </p>
      <h3 class="cf-heading cf-heading--headline-sm">
        <span class="cf-section-number">4.2</span> Label values
      </h3>
      <p class="cf-paragraph">
        The platform team must publish the allowed values of each label.
      </p>
    </div>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},sr=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Section number in a heading",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Requirements</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <h2 class=\\"cf-heading\\">\\n      <span class=\\"cf-section-number\\">4.2</span> Required labels\\n    </h2>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Aligned section numbers",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Contents</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <h3 class=\\"cf-heading cf-heading--title-lg\\">\\n        <span class=\\"cf-section-number cf-section-number--aligned\\">1</span>\\n        Purpose\\n      </h3>\\n      <h3 class=\\"cf-heading cf-heading--title-lg\\">\\n        <span class=\\"cf-section-number cf-section-number--aligned\\">2</span>\\n        Scope\\n      </h3>\\n      <h3 class=\\"cf-heading cf-heading--title-lg\\">\\n        <span class=\\"cf-section-number cf-section-number--aligned\\">3</span>\\n        Definitions\\n      </h3>\\n      <h3 class=\\"cf-heading cf-heading--title-lg\\">\\n        <span class=\\"cf-section-number cf-section-number--aligned\\">4</span>\\n        Requirements\\n      </h3>\\n      <h3 class=\\"cf-heading cf-heading--title-lg\\">\\n        <span class=\\"cf-section-number cf-section-number--aligned\\">10</span>\\n        Revision history\\n      </h3>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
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
  "name": "Section numbers in a document",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Requirements</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-stack\\">\\n      <h2 class=\\"cf-heading\\">\\n        <span class=\\"cf-section-number\\">4</span> Requirements\\n      </h2>\\n      <h3 class=\\"cf-heading cf-heading--headline-sm\\">\\n        <span class=\\"cf-section-number\\">4.1</span> Labels\\n      </h3>\\n      <p class=\\"cf-paragraph\\">\\n        Every project must have the labels department, workload, environment,\\n        cost-center, and owner-group (see clause\\n        <span class=\\"cf-section-number\\">4.2</span> for the values).\\n      </p>\\n      <h3 class=\\"cf-heading cf-heading--headline-sm\\">\\n        <span class=\\"cf-section-number\\">4.2</span> Label values\\n      </h3>\\n      <p class=\\"cf-paragraph\\">\\n        The platform team must publish the allowed values of each label.\\n      </p>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var lr=t({Sample1:()=>W,Sample2:()=>G,Sample3:()=>K,__namedExportsOrder:()=>dr,default:()=>ur}),ur,W,G,K,dr;function ei(){return(ei=e((()=>{n(),ur={render:r,title:`Components/Document/Signature block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A signature block holds the closing, the space for a signature, and the typed name, title, and organization of each signer.

\`.cf-signature-block\``}},confection:{guidance:`## When to use

- End a letter with the closing, the signature space, and the sender name, title, and team.
- End a plan or a standard with the approval lines of the people who approve it.

## When not to use

- Approving in an application: use a button and a confirmation dialog.
- The owner and approver facts at the top of a policy: use [\`document-control-block\`](?path=/docs/components-document-document-control-block--docs).
- A list of authors in a byline: write them as text.

## Content rules

1. The closing of a letter is "Sincerely,".
2. Leave 54 pt (0.75 in) for the signature.
3. Type the name, the title, and the team, each on its own line.
4. A page break never leaves the closing, the signature space, or the name alone on a page.
5. An approval block lists at most 4 signers. Each names a role and a person.
6. Write no title such as "Signed:" in the space.

## Accessibility

- 1.3.2 Meaningful sequence: closing, then name, title, team, then date.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes. The signature line meets 3:1.
- 2.1.1 Keyboard: in a PDF the signature space is a form field that takes keyboard focus and has a name such as "Signature of Priya Raman".
- ARIA pattern: none.

## Related items

- [\`address-block\`](?path=/docs/components-document-address-block--docs): the recipient above the letter body.
- [\`page-break-rule\`](?path=/docs/components-document-page-break-rule--docs): keeps the block on one page.
- [\`document-control-block\`](?path=/docs/components-document-document-control-block--docs): the owner and approver facts.
- [\`letter-document\`](?path=/docs/examples-letter-document--docs): the layout that places the block.`,components:{},events:[]}}},W={name:`Letter signature`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter">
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
      <p class="cf-paragraph">Dear Ms. Raman:</p>
      <p class="cf-paragraph">
        The Records office approved your request for the project
        parks-portal-prod on November 2, 2026.
      </p>
      <div class="cf-signature-block">
        <p class="cf-signature-block__closing">Sincerely,</p>
        <div class="cf-signature-block__signers">
          <div class="cf-signature-block__signer">
            <div class="cf-signature-block__space" aria-hidden="true"></div>
            <p class="cf-signature-block__name">Maria Torres</p>
            <p class="cf-signature-block__title">Chief Technology Officer</p>
            <p class="cf-signature-block__office">Records office</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},G={name:`Approval with four signers`,args:{innerHTML:`<div class="cf-signature-block cf-signature-block--approval">
  <div class="cf-signature-block__signers">
    <div class="cf-signature-block__signer">
      <div class="cf-signature-block__space" aria-hidden="true"></div>
      <p class="cf-signature-block__name">Maria Torres</p>
      <p class="cf-signature-block__title">Chief Technology Officer</p>
      <p class="cf-signature-block__office">Records office</p>
      <p class="cf-signature-block__date">Date</p>
    </div>
    <div class="cf-signature-block__signer">
      <div class="cf-signature-block__space" aria-hidden="true"></div>
      <p class="cf-signature-block__name">James Whitfield</p>
      <p class="cf-signature-block__title">
        Chief Information Security Officer
      </p>
      <p class="cf-signature-block__office">Records office</p>
      <p class="cf-signature-block__date">Date</p>
    </div>
    <div class="cf-signature-block__signer">
      <div class="cf-signature-block__space" aria-hidden="true"></div>
      <p class="cf-signature-block__name">Priya Raman</p>
      <p class="cf-signature-block__title">Director</p>
      <p class="cf-signature-block__office">Parks department</p>
      <p class="cf-signature-block__date">Date</p>
    </div>
    <div class="cf-signature-block__signer">
      <div class="cf-signature-block__space" aria-hidden="true"></div>
      <p class="cf-signature-block__name">Daniel Ortiz</p>
      <p class="cf-signature-block__title">Executive Director</p>
      <p class="cf-signature-block__office">Library district</p>
      <p class="cf-signature-block__date">Date</p>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},K={name:`Approval with two signers`,args:{innerHTML:`<div class="cf-signature-block cf-signature-block--approval">
  <div class="cf-signature-block__signers">
    <div class="cf-signature-block__signer">
      <div class="cf-signature-block__space" aria-hidden="true"></div>
      <p class="cf-signature-block__name">Maria Torres</p>
      <p class="cf-signature-block__title">Chief Technology Officer</p>
      <p class="cf-signature-block__office">Records office</p>
      <p class="cf-signature-block__date">Date</p>
    </div>
    <div class="cf-signature-block__signer">
      <div class="cf-signature-block__space" aria-hidden="true"></div>
      <p class="cf-signature-block__name">James Whitfield</p>
      <p class="cf-signature-block__title">
        Chief Information Security Officer
      </p>
      <p class="cf-signature-block__office">Records office</p>
      <p class="cf-signature-block__date">Date</p>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dr=[`Sample1`,`Sample2`,`Sample3`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Letter signature",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <address class=\\"cf-address-block cf-address-block--compact\\">\\n          <p class=\\"cf-address-block__name\\">Records office</p>\\n          <p class=\\"cf-address-block__line\\">100 Example Avenue</p>\\n          <p class=\\"cf-address-block__line\\">Exampleville, CO 80000</p>\\n          <p class=\\"cf-address-block__line\\">records.example</p>\\n        </address>\\n      </header>\\n      <p class=\\"cf-paragraph\\">Dear Ms. Raman:</p>\\n      <p class=\\"cf-paragraph\\">\\n        The Records office approved your request for the project\\n        parks-portal-prod on November 2, 2026.\\n      </p>\\n      <div class=\\"cf-signature-block\\">\\n        <p class=\\"cf-signature-block__closing\\">Sincerely,</p>\\n        <div class=\\"cf-signature-block__signers\\">\\n          <div class=\\"cf-signature-block__signer\\">\\n            <div class=\\"cf-signature-block__space\\" aria-hidden=\\"true\\"></div>\\n            <p class=\\"cf-signature-block__name\\">Maria Torres</p>\\n            <p class=\\"cf-signature-block__title\\">Chief Technology Officer</p>\\n            <p class=\\"cf-signature-block__office\\">Records office</p>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Approval with four signers",
  "args": {
    "innerHTML": "<div class=\\"cf-signature-block cf-signature-block--approval\\">\\n  <div class=\\"cf-signature-block__signers\\">\\n    <div class=\\"cf-signature-block__signer\\">\\n      <div class=\\"cf-signature-block__space\\" aria-hidden=\\"true\\"></div>\\n      <p class=\\"cf-signature-block__name\\">Maria Torres</p>\\n      <p class=\\"cf-signature-block__title\\">Chief Technology Officer</p>\\n      <p class=\\"cf-signature-block__office\\">Records office</p>\\n      <p class=\\"cf-signature-block__date\\">Date</p>\\n    </div>\\n    <div class=\\"cf-signature-block__signer\\">\\n      <div class=\\"cf-signature-block__space\\" aria-hidden=\\"true\\"></div>\\n      <p class=\\"cf-signature-block__name\\">James Whitfield</p>\\n      <p class=\\"cf-signature-block__title\\">\\n        Chief Information Security Officer\\n      </p>\\n      <p class=\\"cf-signature-block__office\\">Records office</p>\\n      <p class=\\"cf-signature-block__date\\">Date</p>\\n    </div>\\n    <div class=\\"cf-signature-block__signer\\">\\n      <div class=\\"cf-signature-block__space\\" aria-hidden=\\"true\\"></div>\\n      <p class=\\"cf-signature-block__name\\">Priya Raman</p>\\n      <p class=\\"cf-signature-block__title\\">Director</p>\\n      <p class=\\"cf-signature-block__office\\">Parks department</p>\\n      <p class=\\"cf-signature-block__date\\">Date</p>\\n    </div>\\n    <div class=\\"cf-signature-block__signer\\">\\n      <div class=\\"cf-signature-block__space\\" aria-hidden=\\"true\\"></div>\\n      <p class=\\"cf-signature-block__name\\">Daniel Ortiz</p>\\n      <p class=\\"cf-signature-block__title\\">Executive Director</p>\\n      <p class=\\"cf-signature-block__office\\">Library district</p>\\n      <p class=\\"cf-signature-block__date\\">Date</p>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Approval with two signers",
  "args": {
    "innerHTML": "<div class=\\"cf-signature-block cf-signature-block--approval\\">\\n  <div class=\\"cf-signature-block__signers\\">\\n    <div class=\\"cf-signature-block__signer\\">\\n      <div class=\\"cf-signature-block__space\\" aria-hidden=\\"true\\"></div>\\n      <p class=\\"cf-signature-block__name\\">Maria Torres</p>\\n      <p class=\\"cf-signature-block__title\\">Chief Technology Officer</p>\\n      <p class=\\"cf-signature-block__office\\">Records office</p>\\n      <p class=\\"cf-signature-block__date\\">Date</p>\\n    </div>\\n    <div class=\\"cf-signature-block__signer\\">\\n      <div class=\\"cf-signature-block__space\\" aria-hidden=\\"true\\"></div>\\n      <p class=\\"cf-signature-block__name\\">James Whitfield</p>\\n      <p class=\\"cf-signature-block__title\\">\\n        Chief Information Security Officer\\n      </p>\\n      <p class=\\"cf-signature-block__office\\">Records office</p>\\n      <p class=\\"cf-signature-block__date\\">Date</p>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...K.parameters?.docs?.source}}}})))()}var ti=t({Sample1:()=>q,Sample2:()=>J,Sample3:()=>Y,__namedExportsOrder:()=>X,default:()=>ni}),ni,q,J,Y,X;function ri(){return(ri=e((()=>{n(),ni={render:r,title:`Components/Document/Table of contents`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A table of contents lists the headings of a document with the page on which each one starts.

\`.cf-table-of-contents\``}},confection:{guidance:`## When to use

- Open a report of more than 12 pages or a policy document of more than 6 pages.
- List the sections, the appendices, and the list of figures of a guide that readers print or file as a PDF.
- Link to the headings of a long HTML report, where each entry is a link.

## When not to use

- Navigation inside a web application or a site: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs) or [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs).
- The steps of a form: use [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs).
- A document of 3 pages or fewer: leave the table out.
- A short list of links to related pages: use [\`unordered-list\`](?path=/docs/components-content-unordered-list--docs).

## Content rules

1. The heading is the word "Contents". It has no number and no final period.
2. List the executive summary first, without a number. List the numbered sections next, in order. List the appendices last.
3. A level 1 entry shows its number, a space, and the title: "3 Cost by account". A level 2 entry shows "3.1 Spend by project".
4. An entry repeats the heading text exactly as it is written in the document.
5. The list has at most 2 levels and at most 30 entries on one page.
6. Page numbers are the printed page numbers. The cover is page 1 and carries no number.
7. Check that each page number matches the page where the heading appears before the document is issued.

## Accessibility

- 1.3.1 Info and relationships: the block is a \`nav\` element named by its heading with \`aria-labelledby\`. The entries are an ordered list.
- 1.4.3 Contrast (minimum): [\`color.text.primary\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes. The leader is decoration and carries \`aria-hidden="true"\`.
- 2.4.5 Multiple ways: the table of contents is one way to find a section, next to the bookmarks of the PDF.
- 2.5.8 Target size (minimum): each entry link is 24 px tall.
- 1.4.4 Resize text: long titles wrap at 200 percent text and do not overflow.
- ARIA pattern: none.

## Related items

- [\`section-number\`](?path=/docs/components-document-section-number--docs): the number in each title.
- [\`page-number\`](?path=/docs/components-document-page-number--docs): the page number as printed in the footer.
- [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs): the page furniture on the contents page.
- [\`document-page\`](?path=/docs/components-document-document-page--docs): the sheet that holds the block on its own page.`,components:{},events:[]}}},q={name:`Contents with two levels`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Contents</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <nav class="cf-table-of-contents" aria-labelledby="toc-heading-a">
      <h2 class="cf-table-of-contents__heading" id="toc-heading-a">Contents</h2>
      <ol class="cf-table-of-contents__list">
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">Executive
            summary</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">3</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">1 Spend by
            department</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">4</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-2">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">1.1 Parks
            department</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">4</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-2">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">1.2 Transit
            agency</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">6</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">2 Spend by
            service</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">8</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-2">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">2.1 Data warehouse and
            pipelines</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">9</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">3 Forecast for
            2027</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">12</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">Appendix A: Project
            list</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">15</span>
          </a>
        </li>
      </ol>
    </nav>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},J={name:`Contents with one level`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Contents</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <nav class="cf-table-of-contents" aria-labelledby="toc-heading-b">
      <h2 class="cf-table-of-contents__heading" id="toc-heading-b">Contents</h2>
      <ol class="cf-table-of-contents__list">
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">Executive
            summary</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">3</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">1 Spend by
            department</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">4</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">2 Spend by
            service</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">8</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">3 Forecast for
            2027</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">12</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">Appendix A: Project
            list</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">15</span>
          </a>
        </li>
      </ol>
    </nav>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y={name:`Contents of a short policy`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Contents</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <nav class="cf-table-of-contents" aria-labelledby="toc-heading-c">
      <h2 class="cf-table-of-contents__heading" id="toc-heading-c">Contents</h2>
      <ol class="cf-table-of-contents__list">
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">1
            Purpose</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">2</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">2
            Scope</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">2</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">3
            Definitions</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">3</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-2">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">3.1 Project
            ID</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">3</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">4
            Requirements</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">4</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">5
            Exceptions</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">5</span>
          </a>
        </li>
        <li class="cf-table-of-contents__entry cf-table-of-contents__entry--level-1">
          <a class="cf-table-of-contents__link" href="#section">
            <span class="cf-table-of-contents__title">6 Revision
            history</span><span class="cf-table-of-contents__leader" aria-hidden="true"></span><span class="cf-table-of-contents__page">6</span>
          </a>
        </li>
      </ol>
    </nav>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page
    </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator">
    of </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},X=[`Sample1`,`Sample2`,`Sample3`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Contents with two levels",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Contents</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <nav class=\\"cf-table-of-contents\\" aria-labelledby=\\"toc-heading-a\\">\\n      <h2 class=\\"cf-table-of-contents__heading\\" id=\\"toc-heading-a\\">Contents</h2>\\n      <ol class=\\"cf-table-of-contents__list\\">\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">Executive\\n            summary</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">3</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">1 Spend by\\n            department</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">4</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-2\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">1.1 Parks\\n            department</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">4</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-2\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">1.2 Transit\\n            agency</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">6</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">2 Spend by\\n            service</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">8</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-2\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">2.1 Data warehouse and\\n            pipelines</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">9</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">3 Forecast for\\n            2027</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">12</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">Appendix A: Project\\n            list</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">15</span>\\n          </a>\\n        </li>\\n      </ol>\\n    </nav>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Contents with one level",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Contents</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <nav class=\\"cf-table-of-contents\\" aria-labelledby=\\"toc-heading-b\\">\\n      <h2 class=\\"cf-table-of-contents__heading\\" id=\\"toc-heading-b\\">Contents</h2>\\n      <ol class=\\"cf-table-of-contents__list\\">\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">Executive\\n            summary</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">3</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">1 Spend by\\n            department</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">4</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">2 Spend by\\n            service</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">8</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">3 Forecast for\\n            2027</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">12</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">Appendix A: Project\\n            list</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">15</span>\\n          </a>\\n        </li>\\n      </ol>\\n    </nav>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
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
  "name": "Contents of a short policy",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Contents</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <nav class=\\"cf-table-of-contents\\" aria-labelledby=\\"toc-heading-c\\">\\n      <h2 class=\\"cf-table-of-contents__heading\\" id=\\"toc-heading-c\\">Contents</h2>\\n      <ol class=\\"cf-table-of-contents__list\\">\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">1\\n            Purpose</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">2</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">2\\n            Scope</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">2</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">3\\n            Definitions</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">3</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-2\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">3.1 Project\\n            ID</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">3</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">4\\n            Requirements</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">4</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">5\\n            Exceptions</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">5</span>\\n          </a>\\n        </li>\\n        <li class=\\"cf-table-of-contents__entry cf-table-of-contents__entry--level-1\\">\\n          <a class=\\"cf-table-of-contents__link\\" href=\\"#section\\">\\n            <span class=\\"cf-table-of-contents__title\\">6 Revision\\n            history</span><span class=\\"cf-table-of-contents__leader\\" aria-hidden=\\"true\\"></span><span class=\\"cf-table-of-contents__page\\">6</span>\\n          </a>\\n        </li>\\n      </ol>\\n    </nav>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Y.parameters?.docs?.source}}}})))()}var ii=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>oi,default:()=>ai}),ai,Z,Q,$,oi;function si(){return(si=e((()=>{n(),ai={render:r,title:`Components/Document/Two-column document`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A two-column document is a US Letter document whose body text runs in 2 columns under a single-column masthead.`}},confection:{guidance:`## When to use

- A newsletter or bulletin of 2 to 4 pages, such as the monthly Example Company Service Update for account IT staff.
- A document of many short items that a reader scans, such as a list of service changes.
- A handout where short articles have their own headings.

## When not to use

- A report with long sections, tables, or figures: use [\`report-section\`](?path=/docs/components-document-report-section--docs) on [\`document-page\`](?path=/docs/components-document-document-page--docs) sheets, which have a line length that suits long text.
- One page of key facts: use [\`one-pager\`](?path=/docs/examples-one-pager--docs).
- Text that is mostly tables: use [\`appendix-section\`](?path=/docs/components-document-appendix-section--docs).
- A document that is read mostly in Google Docs pageless mode, where columns do not apply.

## Content rules

1. The publication name is the same on every issue: "Example Company Service Update". The issue line reads "November 2026 | Issue 11".
2. An article heading states the news in at most 10 words: "Example Company Services portal opens November 16".
3. An article is at most 180 words. A longer article becomes a [\`report-section\`](?path=/docs/components-document-report-section--docs) and the newsletter links to it.
4. The first sentence of an article states the news and the date.
5. A newsletter has 3 to 8 articles. The articles are in descending order of importance.
6. A column line holds about 46 characters, which is the low end of the content measure. The layout accepts this measure and does not reduce the type size to widen it.
7. Body text is left-aligned with a ragged right edge. It is not justified and not hyphenated.
8. A figure in 1 column is 243 pt wide. A figure that spans both columns is 504 pt wide. Every figure has a caption and alt text.
9. A table of more than 3 columns spans both columns.
10. Do not use a pull quote or a drop cap.

## Accessibility

- 1.3.1 Info and relationships: the masthead title is the level 1 heading, article headings are level 2, and subheadings are level 3.
- 1.3.2 Meaningful sequence: the tagged reading order matches the visual order: masthead, first column, second column.
- 1.4.3 Contrast (minimum): all text meets 4.5:1. The 9.75 pt caption is the smallest text.
- 1.4.4 Resize text: the PDF uses real text. Word and Google Docs reflow within the columns.
- 1.4.12 Text spacing: the columns leave room for added spacing in Word and Google Docs.
- 2.4.2 Page titled: the document title property equals the publication name and issue.
- 3.1.1 Language of page: the document language is \`en-US\`.
- ARIA pattern: None.

## Related items

- [\`report-section\`](?path=/docs/components-document-report-section--docs): for long sections.
- [\`one-pager\`](?path=/docs/examples-one-pager--docs): for one page of facts.
- [\`divider\`](?path=/docs/components-content-divider--docs), [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs), [\`page-number\`](?path=/docs/components-document-page-number--docs): the parts.
- [\`callout\`](?path=/docs/components-callouts-callout--docs), [\`table\`](?path=/docs/components-data-display-table--docs), [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs): spanning blocks.`,components:{},events:[]}}},Z={name:`Newsletter first page`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--narrow-margins"
    aria-label="Platform Update, page 1 of 2"
  >
    <div class="cf-document-page__body cf-two-column-document__body cf-two-column-document__body--first">
      <div class="cf-two-column-document__logo">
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
      </div>
      <header class="cf-two-column-document__masthead">
        <h1 class="cf-two-column-document__name">Platform Update</h1>
        <p class="cf-two-column-document__issue-row">
          <span class="cf-two-column-document__issue">November 2026 | Issue
          11</span><span class="cf-two-column-document__classification">Public</span>
        </p>
      </header>
      <div class="cf-two-column-document__columns">
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading cf-two-column-document__heading--lead">
            Project portal opens November 16
          </h2>
          <p class="cf-two-column-document__lead">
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
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading">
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
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading">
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
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading">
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
            <span class="cf-page-number__label">Page
            </span><span class="cf-page-number__current">1</span><span class="cf-page-number__separator">
            of </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Q={name:`First page with a column rule`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--narrow-margins"
    aria-label="Platform Update, page 1 of 2"
  >
    <div class="cf-document-page__body cf-two-column-document__body cf-two-column-document__body--first">
      <div class="cf-two-column-document__logo">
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
      </div>
      <header class="cf-two-column-document__masthead">
        <h1 class="cf-two-column-document__name">Platform Update</h1>
        <p class="cf-two-column-document__issue-row">
          <span class="cf-two-column-document__issue">November 2026 | Issue
          11</span><span class="cf-two-column-document__classification">Public</span>
        </p>
      </header>
      <div class="cf-two-column-document__columns cf-two-column-document__columns--rule">
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading cf-two-column-document__heading--lead">
            Project portal opens November 16
          </h2>
          <p class="cf-two-column-document__lead">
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
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading">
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
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading">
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
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading">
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
            <span class="cf-page-number__label">Page
            </span><span class="cf-page-number__current">1</span><span class="cf-page-number__separator">
            of </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},$={name:`Second page with a spanning table`,args:{innerHTML:`<div class="cf-document-page__canvas">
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
    <div class="cf-document-page__body cf-two-column-document__body">
      <div class="cf-two-column-document__columns">
        <div class="cf-two-column-document__spanning">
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
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading">
            Office hours for department IT directors
          </h2>
          <p>
            The platform team holds an open session on November 9, 2026 at 10:00
            UTC. Bring questions about the portal, project IDs, or the cost
            view.
          </p>
        </article>
        <article class="cf-two-column-document__article">
          <h2 class="cf-two-column-document__heading">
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
            <span class="cf-page-number__label">Page
            </span><span class="cf-page-number__current">2</span><span class="cf-page-number__separator">
            of </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},oi=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Newsletter first page",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--narrow-margins\\"\\n    aria-label=\\"Platform Update, page 1 of 2\\"\\n  >\\n    <div class=\\"cf-document-page__body cf-two-column-document__body cf-two-column-document__body--first\\">\\n      <div class=\\"cf-two-column-document__logo\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n      </div>\\n      <header class=\\"cf-two-column-document__masthead\\">\\n        <h1 class=\\"cf-two-column-document__name\\">Platform Update</h1>\\n        <p class=\\"cf-two-column-document__issue-row\\">\\n          <span class=\\"cf-two-column-document__issue\\">November 2026 | Issue\\n          11</span><span class=\\"cf-two-column-document__classification\\">Public</span>\\n        </p>\\n      </header>\\n      <div class=\\"cf-two-column-document__columns\\">\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading cf-two-column-document__heading--lead\\">\\n            Project portal opens November 16\\n          </h2>\\n          <p class=\\"cf-two-column-document__lead\\">\\n            Requests move from email to the portal, and every department gets a\\n            monthly cost view.\\n          </p>\\n          <p>\\n            The project portal opens to all departments on November 16, 2026.\\n            Staff request projects, track approvals, and see monthly cost in one\\n            place.\\n          </p>\\n          <p>\\n            Each department names 2 portal administrators by November 13, 2026.\\n            Administrators add the project owners who may submit requests.\\n          </p>\\n        </article>\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading\\">\\n            Project IDs follow a new naming standard\\n          </h2>\\n          <p>\\n            Standard PLAT-STD-009 takes effect on November 16, 2026. Every new\\n            project ID has the form department-workload-environment, such as\\n            parks-portal-prod.\\n          </p>\\n          <p>\\n            Existing projects keep their IDs. The portal rejects a request whose\\n            ID does not follow the standard.\\n          </p>\\n        </article>\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading\\">\\n            Virtual machine discount ends November 30\\n          </h2>\\n          <p>\\n            The current committed use discount price ends on November 30, 2026.\\n            The office asks the Chief Technology Officer for a decision by\\n            November 20.\\n          </p>\\n          <p>\\n            A 12-month commitment of $18,500 per month saves about $61,000 over\\n            the year.\\n          </p>\\n        </article>\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading\\">\\n            Critical findings fell to 3\\n          </h2>\\n          <p>\\n            Open Critical security findings fell from 5 to 3 in October 2026.\\n            One of the 3 is past its 7-day fix target.\\n          </p>\\n        </article>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Public</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span class=\\"cf-page-number__label\\">Page\\n            </span><span class=\\"cf-page-number__current\\">1</span><span class=\\"cf-page-number__separator\\">\\n            of </span><span class=\\"cf-page-number__total\\">2</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "First page with a column rule",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--narrow-margins\\"\\n    aria-label=\\"Platform Update, page 1 of 2\\"\\n  >\\n    <div class=\\"cf-document-page__body cf-two-column-document__body cf-two-column-document__body--first\\">\\n      <div class=\\"cf-two-column-document__logo\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n      </div>\\n      <header class=\\"cf-two-column-document__masthead\\">\\n        <h1 class=\\"cf-two-column-document__name\\">Platform Update</h1>\\n        <p class=\\"cf-two-column-document__issue-row\\">\\n          <span class=\\"cf-two-column-document__issue\\">November 2026 | Issue\\n          11</span><span class=\\"cf-two-column-document__classification\\">Public</span>\\n        </p>\\n      </header>\\n      <div class=\\"cf-two-column-document__columns cf-two-column-document__columns--rule\\">\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading cf-two-column-document__heading--lead\\">\\n            Project portal opens November 16\\n          </h2>\\n          <p class=\\"cf-two-column-document__lead\\">\\n            Requests move from email to the portal, and every department gets a\\n            monthly cost view.\\n          </p>\\n          <p>\\n            The project portal opens to all departments on November 16, 2026.\\n            Staff request projects, track approvals, and see monthly cost in one\\n            place.\\n          </p>\\n          <p>\\n            Each department names 2 portal administrators by November 13, 2026.\\n            Administrators add the project owners who may submit requests.\\n          </p>\\n        </article>\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading\\">\\n            Project IDs follow a new naming standard\\n          </h2>\\n          <p>\\n            Standard PLAT-STD-009 takes effect on November 16, 2026. Every new\\n            project ID has the form department-workload-environment, such as\\n            parks-portal-prod.\\n          </p>\\n          <p>\\n            Existing projects keep their IDs. The portal rejects a request whose\\n            ID does not follow the standard.\\n          </p>\\n        </article>\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading\\">\\n            Virtual machine discount ends November 30\\n          </h2>\\n          <p>\\n            The current committed use discount price ends on November 30, 2026.\\n            The office asks the Chief Technology Officer for a decision by\\n            November 20.\\n          </p>\\n          <p>\\n            A 12-month commitment of $18,500 per month saves about $61,000 over\\n            the year.\\n          </p>\\n        </article>\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading\\">\\n            Critical findings fell to 3\\n          </h2>\\n          <p>\\n            Open Critical security findings fell from 5 to 3 in October 2026.\\n            One of the 3 is past its 7-day fix target.\\n          </p>\\n        </article>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Public</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span class=\\"cf-page-number__label\\">Page\\n            </span><span class=\\"cf-page-number__current\\">1</span><span class=\\"cf-page-number__separator\\">\\n            of </span><span class=\\"cf-page-number__total\\">2</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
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
  "name": "Second page with a spanning table",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--narrow-margins\\"\\n    aria-label=\\"Platform Update, page 2 of 2\\"\\n  >\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Platform Update</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          November 2026 | Issue 11\\n        </p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body cf-two-column-document__body\\">\\n      <div class=\\"cf-two-column-document__columns\\">\\n        <div class=\\"cf-two-column-document__spanning\\">\\n          <div class=\\"cf-table__wrapper\\">\\n            <table class=\\"cf-table cf-table--compact\\">\\n              <caption class=\\"cf-table__caption\\">\\n                Spend by department, third quarter of 2026\\n              </caption>\\n              <thead class=\\"cf-table__head\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Department</th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n                    Q3 2026 (USD)\\n                  </th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n                    Change\\n                  </th>\\n                </tr>\\n              </thead>\\n              <tbody class=\\"cf-table__body\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Parks department\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">412,300</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">up 6.1 percent</td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Transit agency\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">318,900</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">up 5.9 percent</td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Library district\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">287,100</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">up 9.4 percent</td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Water utility\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">189,400</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">\\n                    up 32.5 percent\\n                  </td>\\n                </tr>\\n              </tbody>\\n            </table>\\n          </div>\\n        </div>\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading\\">\\n            Office hours for department IT directors\\n          </h2>\\n          <p>\\n            The platform team holds an open session on November 9, 2026 at 10:00\\n            UTC. Bring questions about the portal, project IDs, or the cost\\n            view.\\n          </p>\\n        </article>\\n        <article class=\\"cf-two-column-document__article\\">\\n          <h2 class=\\"cf-two-column-document__heading\\">\\n            Audit logs are on in 200 of 212 projects\\n          </h2>\\n          <p>\\n            The 12 projects that do not export data access audit logs to the\\n            organization log sink are in 3 departments. The platform team\\n            contacts each owner by November 20, 2026.\\n          </p>\\n        </article>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Public</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          <span class=\\"cf-page-number cf-page-number--tabular\\">\\n            <span class=\\"cf-page-number__label\\">Page\\n            </span><span class=\\"cf-page-number__current\\">2</span><span class=\\"cf-page-number__separator\\">\\n            of </span><span class=\\"cf-page-number__total\\">2</span>\\n          </span>\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}export{ee as address_block_stories_exports,re as appendix_section_stories_exports,se as citation_reference_stories_exports,de as cover_page_stories_exports,nt as document_control_block_stories_exports,ot as document_page_stories_exports,ne as init_address_block_stories,oe as init_appendix_section_stories,ue as init_citation_reference_stories,tt as init_cover_page_stories,at as init_document_control_block_stories,lt as init_document_page_stories,D as init_page_break_rule_stories,rn as init_page_number_stories,cn as init_recommendation_block_stories,er as init_report_section_stories,ir as init_running_header_and_footer_stories,cr as init_section_number_stories,ei as init_signature_block_stories,ri as init_table_of_contents_stories,si as init_two_column_document_stories,ut as page_break_rule_stories_exports,tn as page_number_stories_exports,an as recommendation_block_stories_exports,ln as report_section_stories_exports,tr as running_header_and_footer_stories_exports,ar as section_number_stories_exports,lr as signature_block_stories_exports,ti as table_of_contents_stories_exports,ii as two_column_document_stories_exports};