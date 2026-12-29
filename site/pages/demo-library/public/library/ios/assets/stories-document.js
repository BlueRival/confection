import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-document-cover-page`,title:`Components/Document/Cover page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A cover page is the first page of a report, with the document title, the account, the document facts, the logo, and the brand band.`}},confection:{title:`Cover page`,guidance:`## When to use

- The first page of a report, assessment, plan, or study of 3 pages or more, such as the quarterly service cost report to account CTOs.
- The first page of a security findings report that an account director signs or files.
- The first page of a document that is filed, versioned, or sent outside the team.

## When not to use

- A document of 1 or 2 pages: use [\`one-pager\`](?path=/docs/examples-one-pager--docs), [\`memo-document\`](?path=/docs/examples-memo-document--docs), or [\`letter-document\`](?path=/docs/examples-letter-document--docs).
- A numbered policy with an owner: use [\`policy-document\`](?path=/docs/examples-policy-document--docs), which has its own title block.
- The first page of a newsletter: use a masthead over [\`text-columns\`](?path=/docs/components-layout-primitives-text-columns--docs).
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
- [\`document-page\`](?path=/docs/components-document-document-page--docs), [\`table-of-contents\`](?path=/docs/components-content-table-of-contents--docs): the pages after the cover.
- [\`executive-summary\`](?path=/docs/examples-executive-summary--docs): the usual page 2 or page 3.
- [\`site-identifier\`](?path=/docs/components-navigation-site-identifier--docs): the text identifier when no lockup is supplied.`,components:{},events:[]}}},o={name:`Standard cover`,args:{innerHTML:`<div class="cf-document-page__canvas">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s={name:`Brand cover`,args:{innerHTML:`<div class="cf-document-page__canvas">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c={name:`Cover of a public report`,args:{innerHTML:`<div class="cf-document-page__canvas">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-document-document-control-block`,title:`Components/Document/Document control block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A document control block states the identifier, version, status, owner, and dates of a document in a ruled grid of facts.

\`.cf-document-control-block\``}},confection:{title:`Document control block`,guidance:`## When to use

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
- [\`policy-document\`](?path=/docs/examples-policy-document--docs): the layout that places the block.`,components:{},events:[]}}},p={name:`Approved document`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m={name:`Draft document`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},h={name:`Retired document in context`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
      <h2 class="cf-heading cf-heading--headline-sm">1 Purpose</h2>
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Retired document in context",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Policy</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <div class=\\"cf-stack\\">\\n      <p class=\\"cf-eyebrow-label\\">Records office</p>\\n      <h1 class=\\"cf-heading cf-heading--headline-lg\\">\\n        Project labeling standard\\n      </h1>\\n      <div class=\\"cf-document-control-block\\">\\n        <dl class=\\"cf-document-control-block__facts\\">\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Document ID</dt>\\n            <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n              PLAT-STD-007\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Version</dt>\\n            <dd class=\\"cf-document-control-block__value cf-document-control-block__value--figure\\">\\n              1.2\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Status</dt>\\n            <dd class=\\"cf-document-control-block__value cf-document-control-block__value--retired\\">\\n              Retired\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Effective date</dt>\\n            <dd class=\\"cf-document-control-block__value\\">November 16, 2026</dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Owner</dt>\\n            <dd class=\\"cf-document-control-block__value\\">\\n              Records office platform team lead\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Approved by</dt>\\n            <dd class=\\"cf-document-control-block__value\\">\\n              Chief Information Security Officer\\n            </dd>\\n          </div>\\n          <div class=\\"cf-document-control-block__fact\\">\\n            <dt class=\\"cf-document-control-block__label\\">Next review</dt>\\n            <dd class=\\"cf-document-control-block__value\\">None</dd>\\n          </div>\\n        </dl>\\n      </div>\\n      <h2 class=\\"cf-heading cf-heading--headline-sm\\">1 Purpose</h2>\\n      <p class=\\"cf-paragraph\\">\\n        This standard sets the labels that every project must carry so that cost\\n        and ownership can be reported by department.\\n      </p>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\"><span class=\\"cf-page-number\\"><span class=\\"cf-page-number__label\\">Page\\n    </span><span class=\\"cf-page-number__current\\">5</span><span class=\\"cf-page-number__separator\\">\\n    of </span><span class=\\"cf-page-number__total\\">24</span></span></span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,id:`components-document-document-page`,title:`Components/Document/Document page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A document page is the frame of one sheet of paper, with its size, margins, running header slot, body region, and running footer slot.

\`.cf-document-page\``}},confection:{title:`Document page`,guidance:'## When to use\n\n- Every page of a document: the pages of a report, its contents page and its appendices, and the pages of a [`cover-page`](?path=/docs/components-document-cover-page--docs), [`one-pager`](?path=/docs/examples-one-pager--docs), [`letter-document`](?path=/docs/examples-letter-document--docs), [`memo-document`](?path=/docs/examples-memo-document--docs), and [`policy-document`](?path=/docs/examples-policy-document--docs).\n- A page that shows a report component in context, such as an [`executive-summary`](?path=/docs/examples-executive-summary--docs) on a report page.\n- A Tabloid landscape sheet, 17 by 11 inches, for an architecture sheet.\n\n## When not to use\n\n- A web page or a screen: use [`container`](?path=/docs/components-layout-primitives-container--docs) and the page layouts.\n- A slide: use the slide layouts.\n- Text that reflows in Word or Google Docs: those mediums set the page size and margins in the file.\n\n## Content rules\n\n1. A sheet holds one page of one document. Content never continues past the `footer`.\n2. The `header` shows the document title at the start and the section name at the end. The `footer` shows the classification at the start and "Page X of Y" at the end.\n3. A cover page and a one-pager have no `header`.\n4. The `band` holds one [`divider`](?path=/docs/components-content-divider--docs) in the brand look and nothing else.\n5. A `figures` strip shows values short enough for a quarter of the text area, such as "$1.28M" and "212".\n\n## Accessibility\n\n- 1.3.2 Meaningful sequence: the reading order is the `band`, the `header`, the `body`, and the `footer`. The `header`, `footer`, and `band` are artifacts in the tagged PDF.\n- 1.4.3 Contrast (minimum): text is [`color.text.primary`](?path=/story/tokens-colors--all) on [`color.background.surface`](?path=/story/tokens-colors--all) and meets 4.5:1.\n- 1.4.4 Resize text: the sheet grows taller when text wraps and clips nothing.\n- 1.4.11 Non-text contrast: the border of the sheet on screen is decorative. The shadow is decorative.\n- ARIA pattern: none. Each sheet is a [`section`](?path=/docs/components-content-section--docs) with an accessible name such as "Page 2 of 6".\n\n## Related items\n\n- [`running-header-and-footer`](?path=/docs/components-document-running-header-and-footer--docs), [`page-number`](?path=/docs/components-document-page-number--docs): the rows in the `header` and `footer`.\n- [`divider`](?path=/docs/components-content-divider--docs): its brand look is the content of the `band`.\n- [`page-break-rule`](?path=/docs/components-document-page-break-rule--docs): the break rules for blocks inside the `body`.\n- [`cover-page`](?path=/docs/components-document-cover-page--docs), [`one-pager`](?path=/docs/examples-one-pager--docs), [`letter-document`](?path=/docs/examples-letter-document--docs), [`memo-document`](?path=/docs/examples-memo-document--docs), [`policy-document`](?path=/docs/examples-policy-document--docs): the layouts that use the sheet.',components:{},events:[]}}},b={name:`Letter page with header and footer`,args:{innerHTML:`<div class="cf-document-page__canvas">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},x={name:`Narrow margins page`,args:{innerHTML:`<div class="cf-document-page__canvas">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`Tabloid page with a table`,args:{innerHTML:`<div class="cf-document-page__canvas">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,id:`components-document-page-break-rule`,title:`Components/Document/Page break rule`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A page break rule decides where the content of a printed document may and may not break across pages.

\`.cf-page-break-rule\``}},confection:{title:`Page break rule`,guidance:`## When to use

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
- [\`document-page\`](?path=/docs/components-document-document-page--docs): the sheet whose content follows these rules.`,components:{},events:[]}}},D={name:`Block kept together`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`Heading kept with next block`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k={name:`Blocks that start and end a page`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,id:`components-document-page-number`,title:`Components/Document/Page number`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A page number shows the number of the current page, and optionally the total number of pages, in a printed page.

\`.cf-page-number\``}},confection:{title:`Page number`,guidance:`## When to use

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
- [\`document-title-block\`](?path=/docs/examples-document-title-block--docs): the cover page, which carries no number.`,components:{},events:[]}}},P={name:`Page number with total`,args:{innerHTML:`<p class="cf-page-number">
  <span class="cf-page-number__label">Page
  </span><span class="cf-page-number__current">3</span><span class="cf-page-number__separator">
  of </span><span class="cf-page-number__total">12</span>
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},F={name:`Short page number`,args:{innerHTML:`<p class="cf-page-number">
  <span class="cf-page-number__current">3</span>
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},I={name:`Tabular page numbers in footers`,args:{innerHTML:`<div class="cf-container">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,id:`components-document-running-header-and-footer`,title:`Components/Document/Running header and footer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A running header and footer is the thin row at the top and the thin row at the bottom of a printed page that repeat the document title, the section, the classification, and the page number.

\`.cf-running-header-and-footer\``}},confection:{title:`Running header and footer`,guidance:`## When to use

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
- [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs), [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs): the web equivalents.`,components:{},events:[]}}},V={name:`Page in a letter frame`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},H={name:`Page in the flow`,args:{innerHTML:`<div class="cf-running-header-and-footer">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},U={name:`Two pages side by side`,args:{innerHTML:`<div class="cf-container">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}}})))()}var K=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>Z,default:()=>q}),q,J,Y,X,Z;function Q(){return(Q=e((()=>{n(),q={render:r,id:`components-document-signature-block`,title:`Components/Document/Signature block: cf-signature-block cf-signature-block-signer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},closing:{control:`text`,name:`closing`,description:`The closing words of a letter, such as "Sincerely,".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},lines:{control:`boolean`,name:`lines`,description:`Draws a line to sign on, and for a signature by hand a second one for the date.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},signing:{control:`select`,options:[`hand`,`typed`,`online`],name:`signing`,description:`How the people sign: by hand on paper, with their typed name, or by an approval online.`,table:{category:`Settings`,type:{summary:`'hand' | 'typed' | 'online'`},defaultValue:{summary:`"hand"`}}},"cf-signature-block-signer date":{control:!1,name:`date`,description:`The day of the signature, as in "2026-10-30", or the day and the time, as in "2026-10-30T14:05". Without it, a typed or online signature is still open.`,table:{category:`Settings of cf-signature-block-signer`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-signature-block-signer jobTitle":{control:!1,name:`jobTitle`,description:`The job of the person, such as "Chief Technology Officer".`,table:{category:`Settings of cf-signature-block-signer`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-signature-block-signer name":{control:!1,name:`name`,description:`The name of the person.`,table:{category:`Settings of cf-signature-block-signer`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-signature-block-signer organization":{control:!1,name:`organization`,description:`The company, the department or the team.`,table:{category:`Settings of cf-signature-block-signer`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-signature-block-signer slot ":{name:`default`,description:`A picture of the signature, for a block that is signed by hand. Give the picture the text "Signature of" and the name.`,control:!1,table:{category:`Slots of cf-signature-block-signer`}}},parameters:{docs:{description:{component:'A signature block is the place where one or more people sign. Put a `cf-signature-block-signer` in it for each person. The people sign by hand on paper, with their typed name, or by an approval online. The block keeps the closing, the signatures and the names together on one printed page. With `signing="typed"` or `signing="online"`, a signer with a `date` has signed, and one without a date has not yet. The block says so in the language of the page.\n\n`<cf-signature-block>` `<cf-signature-block-signer>`'}},confection:{title:`Signature block`,guidance:`## When to use

- End a letter with the closing, the signature and the name of the sender.
- End a contract, a plan or a standard with the people who sign or approve it: on paper, with a typed name, or online.
- Show who has approved a document online and who has not yet.

## When not to use

- The act of approving in an application: use [\`button\`](?path=/docs/components-actions-button--docs) and [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs), and show the result here.
- The state of each step of an approval: use [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs).
- The owner and approver facts at the top of a policy: use [\`document-control-block\`](?path=/docs/components-document-document-control-block--docs).
- A list of authors: write them as text.

## Content rules

1. Set \`signing\` for the whole block: \`hand\` for paper, \`typed\` for a name written by its owner, \`online\` for an approval in an application.
2. Set \`date\` on a signer only when that person has signed. The application records who signed and when: this block shows it and proves nothing.
3. Use \`lines\` on paper that people sign with a pen, so that the place for the signature and the date is clear. A letter needs none.
4. A letter closes with "Sincerely,". An approval may open with "Approved by".
5. Give each signer a name and a job title. Add the organization when the people come from more than one.
6. List at most 4 signers. Order them by the order in which they sign.
7. Give a picture of a signature the text "Signature of" and the name.

## Accessibility

- 1.3.1 Info and relationships: the signers are a list. Each entry holds the signature, the name, the job, the organization and the date, in this order.
- 1.4.1 Use of color: an approval has an icon and words, not only a color.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes. The line meets 3:1.
- A typed signature repeats the name, so a screen reader hears the name once and then the date.
- ARIA pattern: none.

## Related items

- [\`address-block\`](?path=/docs/components-content-address-block--docs): the recipient above the letter.
- [\`page-break-rule\`](?path=/docs/components-document-page-break-rule--docs): keeps other blocks on one page. This block does it by itself.
- [\`document-control-block\`](?path=/docs/components-document-document-control-block--docs): the owner and approver facts.
- [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs): the steps of an approval.`,components:{"cf-signature-block":{attributes:{closing:`closing`,lines:`lines`,signing:`signing`},defaults:{closing:``,lines:!1,signing:`hand`}},"cf-signature-block-signer":{attributes:{date:`date`,jobTitle:`job-title`,name:`name`,organization:`organization`},defaults:{date:``,jobTitle:``,name:``,organization:``}}},events:[]}}},J={name:`Signed online: two people approved, and one has not yet`,args:{closing:`Approved by`,lines:!0,signing:`online`,innerHTML:`<cf-signature-block-signer
  name="Maria Torres"
  job-title="Chief Technology Officer"
  organization="Records office"
  date="2026-10-30T14:05"
></cf-signature-block-signer>
<cf-signature-block-signer
  name="James Whitfield"
  job-title="Chief Information Security Officer"
  organization="Records office"
  date="2026-11-02T09:30"
></cf-signature-block-signer>
<cf-signature-block-signer
  name="Priya Raman"
  job-title="Director"
  organization="Parks department"
></cf-signature-block-signer>`},parameters:{confection:{tag:`cf-signature-block`}}},Y={name:`Signed by hand: a letter with a picture of the signature, and lines on paper to sign and date`,args:{innerHTML:`<div class="cf-stack cf-stack--loose">
  <cf-signature-block closing="Sincerely,">
    <cf-signature-block-signer
      name="Maria Torres"
      job-title="Chief Technology Officer"
      organization="Records office"
    >
      <svg
        width="150"
        height="48"
        viewBox="0 0 150 48"
        role="img"
        aria-label="Signature of Maria Torres"
      >
        <path
          d="M4 38C14 6 22 4 24 34C32 8 40 6 40 32C46 20 54 20 54 30C60 34 64 20 70 24C74 34 84 30 88 20M84 8C92 4 118 4 128 8M106 6C100 22 98 32 104 40C116 26 132 20 146 28"
          style="fill: none; stroke: var(--cf-color-text-primary); stroke-width: 2; stroke-linecap: round"
        ></path>
      </svg>
    </cf-signature-block-signer>
  </cf-signature-block>
  <hr class="cf-divider">
  <cf-signature-block lines>
    <cf-signature-block-signer
      name="James Whitfield"
      job-title="Chief Information Security Officer"
      organization="Records office"
    ></cf-signature-block-signer>
    <cf-signature-block-signer
      name="Priya Raman"
      job-title="Director"
      organization="Parks department"
    ></cf-signature-block-signer>
  </cf-signature-block>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},X={name:`Signed with a typed name`,args:{innerHTML:`<cf-signature-block signing="typed" lines closing="Agreed by">
  <cf-signature-block-signer
    name="Maria Torres"
    job-title="Chief Technology Officer"
    organization="Records office"
    date="2026-10-30"
  ></cf-signature-block-signer>
  <cf-signature-block-signer
    name="Priya Raman"
    job-title="Director"
    organization="Parks department"
  ></cf-signature-block-signer>
</cf-signature-block>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Z=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Signed online: two people approved, and one has not yet",
  "args": {
    "closing": "Approved by",
    "lines": true,
    "signing": "online",
    "innerHTML": "<cf-signature-block-signer\\n  name=\\"Maria Torres\\"\\n  job-title=\\"Chief Technology Officer\\"\\n  organization=\\"Records office\\"\\n  date=\\"2026-10-30T14:05\\"\\n></cf-signature-block-signer>\\n<cf-signature-block-signer\\n  name=\\"James Whitfield\\"\\n  job-title=\\"Chief Information Security Officer\\"\\n  organization=\\"Records office\\"\\n  date=\\"2026-11-02T09:30\\"\\n></cf-signature-block-signer>\\n<cf-signature-block-signer\\n  name=\\"Priya Raman\\"\\n  job-title=\\"Director\\"\\n  organization=\\"Parks department\\"\\n></cf-signature-block-signer>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-signature-block"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Signed by hand: a letter with a picture of the signature, and lines on paper to sign and date",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--loose\\">\\n  <cf-signature-block closing=\\"Sincerely,\\">\\n    <cf-signature-block-signer\\n      name=\\"Maria Torres\\"\\n      job-title=\\"Chief Technology Officer\\"\\n      organization=\\"Records office\\"\\n    >\\n      <svg\\n        width=\\"150\\"\\n        height=\\"48\\"\\n        viewBox=\\"0 0 150 48\\"\\n        role=\\"img\\"\\n        aria-label=\\"Signature of Maria Torres\\"\\n      >\\n        <path\\n          d=\\"M4 38C14 6 22 4 24 34C32 8 40 6 40 32C46 20 54 20 54 30C60 34 64 20 70 24C74 34 84 30 88 20M84 8C92 4 118 4 128 8M106 6C100 22 98 32 104 40C116 26 132 20 146 28\\"\\n          style=\\"fill: none; stroke: var(--cf-color-text-primary); stroke-width: 2; stroke-linecap: round\\"\\n        ></path>\\n      </svg>\\n    </cf-signature-block-signer>\\n  </cf-signature-block>\\n  <hr class=\\"cf-divider\\">\\n  <cf-signature-block lines>\\n    <cf-signature-block-signer\\n      name=\\"James Whitfield\\"\\n      job-title=\\"Chief Information Security Officer\\"\\n      organization=\\"Records office\\"\\n    ></cf-signature-block-signer>\\n    <cf-signature-block-signer\\n      name=\\"Priya Raman\\"\\n      job-title=\\"Director\\"\\n      organization=\\"Parks department\\"\\n    ></cf-signature-block-signer>\\n  </cf-signature-block>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Signed with a typed name",
  "args": {
    "innerHTML": "<cf-signature-block signing=\\"typed\\" lines closing=\\"Agreed by\\">\\n  <cf-signature-block-signer\\n    name=\\"Maria Torres\\"\\n    job-title=\\"Chief Technology Officer\\"\\n    organization=\\"Records office\\"\\n    date=\\"2026-10-30\\"\\n  ></cf-signature-block-signer>\\n  <cf-signature-block-signer\\n    name=\\"Priya Raman\\"\\n    job-title=\\"Director\\"\\n    organization=\\"Parks department\\"\\n  ></cf-signature-block-signer>\\n</cf-signature-block>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}export{i as cover_page_stories_exports,d as document_control_block_stories_exports,v as document_page_stories_exports,u as init_cover_page_stories,_ as init_document_control_block_stories,w as init_document_page_stories,j as init_page_break_rule_stories,R as init_page_number_stories,G as init_running_header_and_footer_stories,Q as init_signature_block_stories,T as page_break_rule_stories_exports,M as page_number_stories_exports,z as running_header_and_footer_stories_exports,K as signature_block_stories_exports};