import{__esmMin as e}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as t,showSample as n}from"./library.js";var r,i,a,o;function s(){return(s=e((()=>{t(),r={render:n,title:`Examples/Letterhead`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The top of the first page of a letter: the logo of the sender on the left, the name and address on the right, and a line under them. It is a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs) with an [`address-block`](?path=/docs/components-document-address-block--docs), and a [`divider`](?path=/docs/components-content-divider--docs). Put your own logo in place of the drawing."}},confection:{guidance:``,components:{},events:[]}}},i={name:`Letterhead`,args:{innerHTML:`<header class="cf-stack">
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
</header>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},a={name:`On the first page of a letter`,args:{innerHTML:`<div class="cf-document-page__canvas">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},o=[`Sample1`,`Sample2`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}}})))()}s();export{i as Sample1,a as Sample2,o as __namedExportsOrder,r as default};