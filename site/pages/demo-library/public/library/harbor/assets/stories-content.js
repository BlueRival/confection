import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>ne,default:()=>te}),te,i,a,o,ne;function re(){return(re=e((()=>{n(),te={render:r,id:`components-content-address-block`,title:`Components/Content/Address block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An address block shows a name and a mailing address as short lines of text.

\`.cf-address-block\``}},confection:{title:`Address block`,guidance:`## When to use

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
</address>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ne=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}}})))()}var ie=t({Sample1:()=>s,Sample2:()=>c,Sample3:()=>l,__namedExportsOrder:()=>oe,default:()=>ae}),ae,s,c,l,oe;function se(){return(se=e((()=>{n(),ae={render:r,id:`components-content-block-quote`,title:`Components/Content/Block quote: cf-block-quote`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The role, organization, or date of the source, after the name. Needs a name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name of the source of the quote. Without it no source line is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sourceLabel:{control:`text`,name:`sourceLabel`,description:`Where and when it was said or published, at the end of the source line. Needs a name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-block-quote slot ":{name:`default`,description:"The quoted passage, exactly as the source wrote it. Use one `p` element for each paragraph.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A block quote sets a passage from another source apart from the text around it. The quote is the content between the tags. The name, the detail, and the source label are attributes. A quote with no `name` has no attribution.\n\n`<cf-block-quote>`"}},confection:{title:`Block quote`,guidance:`## When to use

- Quote a person, such as an account director describing a project, in the words the person used.
- Quote a passage from a contract, a policy, or a report.

## When not to use

- The excerpt repeats text already in the page and is set large to draw the eye: use [\`pull-quote\`](?path=/docs/components-content-pull-quote--docs).
- The text is the company's own aside to the reader: use [\`inset-text\`](?path=/docs/components-content-inset-text--docs).
- The text is a single phrase inside a sentence: use quotation marks in the sentence.

## Content rules

1. Quote the words exactly. Mark any omission with an ellipsis and any addition in square brackets.
2. Do not add quotation marks around the text. The border marks it as a quote.
3. Name the source: a role and an organization, such as "Director of Application Services, Harbor Supply Company".
4. Add the date or the place of the statement when it is not clear from the page.
5. Keep each quote under 80 words. Link to the full source for longer passages.

## Accessibility

- 1.3.1 Info and relationships: the element draws a \`blockquote\` in a \`figure\` with a \`figcaption\`, so assistive technology announces a quotation and its caption.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on [\`color.background.canvas\`](?path=/story/tokens-colors--all) and [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.10 Reflow: lines wrap at 320 CSS pixels.
- ARIA pattern: none.

## Related items

- [\`pull-quote\`](?path=/docs/components-content-pull-quote--docs): a short excerpt set large.
- [\`inset-text\`](?path=/docs/components-content-inset-text--docs): an aside from the author.
- [\`paragraph\`](?path=/docs/components-content-paragraph--docs): the text style of the page around the quote.`,components:{"cf-block-quote":{attributes:{detail:`detail`,name:`name`,sourceLabel:`source-label`},defaults:{detail:``,name:``,sourceLabel:``}}},events:[]}}},s={name:`With name and role`,args:{detail:`Operations lead, Records team`,name:`Dana Whitfield`,sourceLabel:``,innerHTML:`<p>
  The move took one weekend and no customer noticed. We had planned for a week
  of problems, with people on call day and night. What helped most was the trial
  run two weeks before, because it showed us the three jobs that nobody had
  written down.
</p>`},parameters:{confection:{tag:`cf-block-quote`}}},c={name:`With a source label`,args:{detail:`Quarterly review`,name:`Records team`,sourceLabel:`October 2026`,innerHTML:`<p>Every project now has an owner.</p>
<p>Every owner has a budget.</p>`},parameters:{confection:{tag:`cf-block-quote`}}},l={name:`Without attribution`,args:{detail:``,name:``,sourceLabel:``,innerHTML:`<p>Batch processing now finishes 40 percent faster than on the old cluster.</p>`},parameters:{confection:{tag:`cf-block-quote`}}},oe=[`Sample1`,`Sample2`,`Sample3`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "With name and role",
  "args": {
    "detail": "Operations lead, Records team",
    "name": "Dana Whitfield",
    "sourceLabel": "",
    "innerHTML": "<p>\\n  The move took one weekend and no customer noticed. We had planned for a week\\n  of problems, with people on call day and night. What helped most was the trial\\n  run two weeks before, because it showed us the three jobs that nobody had\\n  written down.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-block-quote"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "With a source label",
  "args": {
    "detail": "Quarterly review",
    "name": "Records team",
    "sourceLabel": "October 2026",
    "innerHTML": "<p>Every project now has an owner.</p>\\n<p>Every owner has a budget.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-block-quote"
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  "name": "Without attribution",
  "args": {
    "detail": "",
    "name": "",
    "sourceLabel": "",
    "innerHTML": "<p>Batch processing now finishes 40 percent faster than on the old cluster.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-block-quote"
    }
  }
}`,...l.parameters?.docs?.source}}}})))()}var ce=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>ue,default:()=>le}),le,u,d,f,ue;function de(){return(de=e((()=>{n(),le={render:r,id:`components-content-citation-reference`,title:`Components/Content/Citation reference`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A citation reference marks a source in running text and lists the full source in a numbered list of sources.

\`.cf-citation-reference\``}},confection:{title:`Citation reference`,guidance:`## When to use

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
- [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs): the numbered list that the entries follow.`,components:{},events:[]}}},u={name:`Source list with links back`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},d={name:`Short source list`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},f={name:`Markers in text with sources`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ue=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}})))()}var et=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>nt,default:()=>tt}),tt,p,m,h,nt;function rt(){return(rt=e((()=>{n(),tt={render:r,id:`components-content-code-block`,title:`Components/Content/Code block: cf-code-block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},bare:{control:`boolean`,name:`bare`,description:`Draws the block without a header and a frame. The copy button then lies over the top corner of the code.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},fileName:{control:`text`,name:`fileName`,description:`The name of the file the code is in.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},language:{control:`text`,name:`language`,description:`The name of the language, such as HTML or Shell. It does not color the code.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},maxLines:{control:`number`,name:`maxLines`,description:`The number of lines shown at first. Longer code shows that many lines and a button that shows all. Without it, every line shows.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},noCopy:{control:`boolean`,name:`noCopy`,description:`Leaves out the copy button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},syntax:{control:`text`,name:`syntax`,description:`The kind of code, which decides the colors of the text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-code-block slot ":{name:`default`,description:`The code, as plain text. The element draws it, so markup between the tags is not shown.`,control:!1,table:{category:`Slots`}},"cf-code-block method copy":{name:`copy`,description:`Writes the code to the clipboard and announces the result. The copy button shows the result for two seconds.`,control:!1,table:{category:`Methods`,type:{summary:`copy() => Promise<void>`}}}},parameters:{docs:{description:{component:`A code block shows code or a command as text that scrolls inside itself, with a header that names the file and the language and a button that copies the code. The code is the text between the tags. The file name, the language (the word shown), and the syntax (what colors the code) are attributes. With no syntax the code has no color.

\`<cf-code-block>\``}},confection:{title:`Code block`,guidance:`## When to use

- Show a command that a reader runs in a terminal, such as a \`gcloud\` command.
- Show a configuration or a Terraform snippet that a reader copies into a file.
- Show a sample of JSON or a log line.
- Show a file of a project, with its name in the header. Show one file in one block: never two kinds of code in one block, and a command in its own block, apart from the file it changes.

- Show a short command inside a card, a dialog or a step, where a header and a frame are too much: use \`bare\`. The copy button lies over the top corner, and a long line scrolls out from under it.

## When not to use

- The code is a short term inside a sentence: use [\`inline-code\`](?path=/docs/components-content-inline-code--docs).
- The content is tabular: use [\`table\`](?path=/docs/components-data-display-table--docs).
- The content is a diagram: use a figure.

## Content rules

1. Show one task per block. Do not mix commands and their output. Put output in a separate block.
2. Do not include a shell prompt character, so a copied command runs as is.
3. Use placeholders in plain text that name the value, such as \`PROJECT_ID\`, and explain them in the text before the block.
4. Do not use real credentials, keys, or tokens.
5. Write the language label as the language is written: "Shell", "Terraform", "JSON", "HTML", "TypeScript".
6. Show one file in a block, and name it with the file name. Never mix two kinds of code in one block, such as a page and its script, or a file and the command that runs it.

## Accessibility

- 2.1.1 Keyboard: the scroll region takes focus, and the copy button and \`toggle\` are native buttons.
- 4.1.2 Name, role, value: \`toggle\` carries \`aria-expanded\` and \`aria-controls\`, which names the scroll region.
- 4.1.3 Status messages: "Copied" and "Could not copy" are announced through [\`live-region-announcer\`](?path=/docs/components-feedback-live-region-announcer--docs).
- 1.4.3 Contrast (minimum): code text and every color of a piece meet 4.5:1 on [\`color.background.surface-sunken\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.10 Reflow: the block scrolls inside itself, so the page does not scroll in 2 directions. This is the allowed exception for code.
- 2.5.8 Target size (minimum): the copy button is at least 24 by 24 px ([\`size.target.min\`](?path=/story/tokens-sizes--all)).
- ARIA pattern: none for the block. The button follows [\`button\`](?path=/docs/components-actions-button--docs).

## Related items

- [\`inline-code\`](?path=/docs/components-content-inline-code--docs): code inside a sentence.
- [\`plain-text\`](?path=/docs/components-content-plain-text--docs): a log, a message, or other text that is no code and keeps its line breaks.
- [\`button\`](?path=/docs/components-actions-button--docs): the copy button, and the way to copy one value outside a block of code.
- [\`icon\`](?path=/docs/components-media-icon--docs): the copy icon.`,components:{"cf-code-block":{attributes:{bare:`bare`,fileName:`file-name`,language:`language`,maxLines:`max-lines`,noCopy:`no-copy`,syntax:`syntax`},defaults:{bare:!1,fileName:``,language:``,maxLines:0,noCopy:!1,syntax:``}}},events:[]}}},p={name:`Shell command`,args:{bare:!1,fileName:``,language:`Shell`,maxLines:0,noCopy:!1,syntax:`shell`,innerHTML:`cloud config set project storefront-prod`},parameters:{confection:{tag:`cf-code-block`}}},m={name:`File with a name`,args:{bare:!1,fileName:`settings.json`,language:`JSON`,maxLines:0,noCopy:!1,syntax:`json`,innerHTML:`["central-1", "east-1", "europe-west1"]`},parameters:{confection:{tag:`cf-code-block`}}},h={name:`Bare, with the copy button over the corner`,args:{bare:!0,fileName:``,language:``,maxLines:0,noCopy:!1,syntax:`shell`,innerHTML:`automation login --project storefront-prod --region central-1 --profile platform-team --output json
automation plan -out=plan.tfplan
automation apply plan.tfplan`},parameters:{confection:{tag:`cf-code-block`}}},nt=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Shell command",
  "args": {
    "bare": false,
    "fileName": "",
    "language": "Shell",
    "maxLines": 0,
    "noCopy": false,
    "syntax": "shell",
    "innerHTML": "cloud config set project storefront-prod"
  },
  "parameters": {
    "confection": {
      "tag": "cf-code-block"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "File with a name",
  "args": {
    "bare": false,
    "fileName": "settings.json",
    "language": "JSON",
    "maxLines": 0,
    "noCopy": false,
    "syntax": "json",
    "innerHTML": "[\\"central-1\\", \\"east-1\\", \\"europe-west1\\"]"
  },
  "parameters": {
    "confection": {
      "tag": "cf-code-block"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Bare, with the copy button over the corner",
  "args": {
    "bare": true,
    "fileName": "",
    "language": "",
    "maxLines": 0,
    "noCopy": false,
    "syntax": "shell",
    "innerHTML": "automation login --project storefront-prod --region central-1 --profile platform-team --output json\\nautomation plan -out=plan.tfplan\\nautomation apply plan.tfplan"
  },
  "parameters": {
    "confection": {
      "tag": "cf-code-block"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var it=t({Sample1:()=>g,Sample2:()=>_,Sample3:()=>v,__namedExportsOrder:()=>ot,default:()=>at}),at,g,_,v,ot;function st(){return(st=e((()=>{n(),at={render:r,id:`components-content-divider`,title:`Components/Content/Divider`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A divider is a line between two things: across the page or upright, plain or in the brand colors.

\`.cf-divider\``}},confection:{title:`Divider`,guidance:'## When to use\n\n- Separate two topics that sit in the same section and have no heading between them.\n- Separate items beside each other in a row, such as figures or links, with the vertical line.\n- Mark the top edge of a page header, a document cover, a slide or an email with the brand line.\n\n## When not to use\n\n- The start of a new section: use [`section-heading`](?path=/docs/components-text-styles-section-heading--docs) and spacing from [`stack`](?path=/docs/components-layout-primitives-stack--docs).\n- A line between rows of a table or list: use the border of that item.\n- Spacing only: use [`stack`](?path=/docs/components-layout-primitives-stack--docs), [`cluster`](?path=/docs/components-layout-primitives-cluster--docs), or the space scale.\n- A progress bar, a status or a part of a chart in the brand colors: the brand line has no such meaning.\n\n## Content rules\n\n1. A divider holds no text, and no text stands on it.\n2. Add `cf-divider--vertical` for an upright line. It stands in a row, such as a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs), and is as high as the row.\n3. Choose one look: the subtle line, `cf-divider--strong`, or `cf-divider--brand`. The brand line can be thicker with `cf-divider--thick`.\n4. A surface has one brand line, at an edge. It is never a border around a box, and never stands beside the company logo so that the two read as one mark.\n5. The brand line keeps the brand colors in their order.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: a line that separates content is an `hr` element, which assistive technology announces as a separator. An upright one has `aria-orientation="vertical"` too.\n- 1.1.1 Non-text content: a line that is only decoration, such as the brand line at the top of a page, is a `div` with `aria-hidden="true"`.\n- 1.4.1 Use of color: the brand line conveys no information.\n- 1.4.11 Non-text contrast: a divider that conveys a break between topics uses the strong look, whose line meets 3:1 on [`color.background.canvas`](?path=/story/tokens-colors--all) in both modes. The subtle look is decoration, and the content around it keeps its meaning without the line.\n- ARIA pattern: separator, from the `hr` element.\n\n## Related items\n\n- [`stack`](?path=/docs/components-layout-primitives-stack--docs): spaces blocks without a line.\n- [`cluster`](?path=/docs/components-layout-primitives-cluster--docs): the row that a vertical line stands in.\n- [`section-heading`](?path=/docs/components-text-styles-section-heading--docs): opens a new section.\n- [`page-header-block`](?path=/docs/components-page-page-header-block--docs), [`document-title-block`](?path=/docs/examples-document-title-block--docs), [`slide-title`](?path=/docs/components-slides-slide-title--docs): each has the brand line at its top edge.',components:{},events:[]}}},g={name:`Lines across the page: subtle, strong, and with space around it`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
  <p class="cf-body-text">Production moved on October 14, 2026.</p>
  <hr class="cf-divider">
  <p class="cf-body-text">The old cluster retires on December 15, 2026.</p>
  <hr class="cf-divider cf-divider--strong">
  <p class="cf-body-text">Open work.</p>
  <hr class="cf-divider cf-divider--spaced">
  <p class="cf-body-text">Related pages.</p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},_={name:`Upright lines in a row`,args:{innerHTML:`<div class="cf-stack">
  <div class="cf-cluster">
    <span class="cf-body-text">Denver</span>
    <hr class="cf-divider cf-divider--vertical" aria-orientation="vertical">
    <span class="cf-body-text">Phoenix</span>
    <hr class="cf-divider cf-divider--vertical" aria-orientation="vertical">
    <span class="cf-body-text">Dallas</span>
  </div>
  <div class="cf-cluster">
    <p class="cf-body-text">Summary<br>of the month</p>
    <hr
      class="cf-divider cf-divider--vertical cf-divider--strong cf-divider--spaced"
      aria-orientation="vertical"
    >
    <p class="cf-body-text">Open<br>work</p>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},v={name:`In the brand colors: at the top of a card, thick, and upright`,args:{innerHTML:`<div class="cf-stack cf-stack--loose">
  <cf-card heading="Page header or email">
    <div slot="media" class="cf-divider cf-divider--brand" aria-hidden="true"></div>
    <p>
      The line sits at the top edge and is as thick as the heavy lines of the
      brand.
    </p>
  </cf-card>
  <cf-card heading="Document cover or slide">
    <div
      slot="media"
      class="cf-divider cf-divider--brand cf-divider--thick"
      aria-hidden="true"
    ></div>
    <p>The thick line is 8 pixels.</p>
  </cf-card>
  <div class="cf-cluster">
    <div
      class="cf-divider cf-divider--vertical cf-divider--brand"
      aria-hidden="true"
    ></div>
    <p class="cf-body-text">An upright line<br>beside a short text</p>
    <div
      class="cf-divider cf-divider--vertical cf-divider--brand cf-divider--thick"
      aria-hidden="true"
    ></div>
    <p class="cf-body-text">The same line,<br>thick</p>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ot=[`Sample1`,`Sample2`,`Sample3`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Lines across the page: subtle, strong, and with space around it",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--tight\\">\\n  <p class=\\"cf-body-text\\">Production moved on October 14, 2026.</p>\\n  <hr class=\\"cf-divider\\">\\n  <p class=\\"cf-body-text\\">The old cluster retires on December 15, 2026.</p>\\n  <hr class=\\"cf-divider cf-divider--strong\\">\\n  <p class=\\"cf-body-text\\">Open work.</p>\\n  <hr class=\\"cf-divider cf-divider--spaced\\">\\n  <p class=\\"cf-body-text\\">Related pages.</p>\\n</div>"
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
  "name": "Upright lines in a row",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <div class=\\"cf-cluster\\">\\n    <span class=\\"cf-body-text\\">Denver</span>\\n    <hr class=\\"cf-divider cf-divider--vertical\\" aria-orientation=\\"vertical\\">\\n    <span class=\\"cf-body-text\\">Phoenix</span>\\n    <hr class=\\"cf-divider cf-divider--vertical\\" aria-orientation=\\"vertical\\">\\n    <span class=\\"cf-body-text\\">Dallas</span>\\n  </div>\\n  <div class=\\"cf-cluster\\">\\n    <p class=\\"cf-body-text\\">Summary<br>of the month</p>\\n    <hr\\n      class=\\"cf-divider cf-divider--vertical cf-divider--strong cf-divider--spaced\\"\\n      aria-orientation=\\"vertical\\"\\n    >\\n    <p class=\\"cf-body-text\\">Open<br>work</p>\\n  </div>\\n</div>"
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
  "name": "In the brand colors: at the top of a card, thick, and upright",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--loose\\">\\n  <cf-card heading=\\"Page header or email\\">\\n    <div slot=\\"media\\" class=\\"cf-divider cf-divider--brand\\" aria-hidden=\\"true\\"></div>\\n    <p>\\n      The line sits at the top edge and is as thick as the heavy lines of the\\n      brand.\\n    </p>\\n  </cf-card>\\n  <cf-card heading=\\"Document cover or slide\\">\\n    <div\\n      slot=\\"media\\"\\n      class=\\"cf-divider cf-divider--brand cf-divider--thick\\"\\n      aria-hidden=\\"true\\"\\n    ></div>\\n    <p>The thick line is 8 pixels.</p>\\n  </cf-card>\\n  <div class=\\"cf-cluster\\">\\n    <div\\n      class=\\"cf-divider cf-divider--vertical cf-divider--brand\\"\\n      aria-hidden=\\"true\\"\\n    ></div>\\n    <p class=\\"cf-body-text\\">An upright line<br>beside a short text</p>\\n    <div\\n      class=\\"cf-divider cf-divider--vertical cf-divider--brand cf-divider--thick\\"\\n      aria-hidden=\\"true\\"\\n    ></div>\\n    <p class=\\"cf-body-text\\">The same line,<br>thick</p>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}var ct=t({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ut,default:()=>lt}),lt,y,b,x,ut;function dt(){return(dt=e((()=>{n(),lt={render:r,id:`components-content-figure-and-caption`,title:`Components/Content/Figure and caption: cf-figure-and-caption`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`The number of the figure at the start of the caption, such as "Figure 2.".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},source:{control:`text`,name:`source`,description:`Where the data comes from, shown as a line of the caption.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-figure-and-caption slot ":{name:`default`,description:"The picture: an `img` or `svg` element, or a chart.",control:!1,table:{category:`Slots`}},"cf-figure-and-caption slot caption":{name:`caption`,description:`What the figure shows.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A figure and caption pair a chart, image, or diagram with a caption that says what it shows. The picture is the content between the tags. The figure number and the source line are attributes. The caption text is the `caption` slot.\n\n`<cf-figure-and-caption>`"}},confection:{title:`Figure and caption`,guidance:`## When to use

- Show a chart or diagram that the text refers to by number, such as "Figure 2".
- Show an image that needs a description and a source.
- Show a table that other text refers to as a figure.

## When not to use

- A chart that sits in a card with its own title: use [\`card\`](?path=/docs/components-cards-card--docs) with a title and a source in its footer.
- A decorative image: use [\`image\`](?path=/docs/components-media-image--docs) with empty alt text and no caption.
- A table that has its own caption: use [\`table\`](?path=/docs/components-data-display-table--docs) with its \`caption\`.
- A short quotation with an attribution: use [\`block-quote\`](?path=/docs/components-content-block-quote--docs) or [\`pull-quote\`](?path=/docs/components-content-pull-quote--docs).

## Content rules

1. The label is "Figure" and a number, followed by a period: "Figure 2." Numbers run in order through the document.
2. The text states what the figure shows and the date range, and ends with a period: "Monthly cloud spend by account, July to October 2026."
3. The source names the origin and the date: "Source: Cloud Billing export, October 2026."
4. Every image and chart in \`media\` has alt text that states what it shows, or a text alternative nearby. A chart's alt text states its main finding.
5. Text in the body refers to the figure by its number.

## Accessibility

- 1.1.1 Non-text content: the media carries alt text, or an \`aria-label\` for a chart drawn in SVG, and the caption gives a description.
- 1.3.1 Info and relationships: the \`figure\` element ties the media to its \`figcaption\`.
- 1.4.3 Contrast (minimum): caption text meets 4.5:1 in both modes. The source line uses [\`color.text.tertiary\`](?path=/story/tokens-colors--all), which meets 4.5:1.
- 1.4.10 Reflow: media scales to the container. A wide table scrolls inside a region that has a name and can take focus, which WCAG 1.4.10 allows for data tables.
- 2.1.1 Keyboard: a scrolling table region is focusable with Tab.
- ARIA pattern: none. A scrolling region uses \`role="region"\`, \`tabindex="0"\`, and an \`aria-label\`.

## Related items

- [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs): the text style of the caption.
- [\`image\`](?path=/docs/components-media-image--docs): the image on its own.
- [\`table\`](?path=/docs/components-data-display-table--docs): it has a caption of its own.
- [\`chart-with-table-fallback\`](?path=/docs/components-data-visualization-chart-with-table-fallback--docs): a chart with a data table for readers who cannot see the chart.`,components:{"cf-figure-and-caption":{attributes:{label:`label`,source:`source`},defaults:{label:``,source:``}}},events:[]}}},y={name:`Label and source`,args:{label:`Figure 1.`,source:`Source: billing export, October 2026.`,innerHTML:`<svg
  viewBox="0 0 120 60"
  width="240"
  height="120"
  role="img"
  aria-label="Three bars"
>
  <rect x="10" y="30" width="25" height="30" fill="#3366cc" />
  <rect x="45" y="15" width="25" height="45" fill="#3366cc" />
  <rect x="80" y="5" width="25" height="55" fill="#3366cc" />
</svg>
<span slot="caption">Monthly spend grew each month.</span>`},parameters:{confection:{tag:`cf-figure-and-caption`}}},b={name:`Label only`,args:{label:`Figure 2.`,source:``,innerHTML:`<svg
  viewBox="0 0 120 60"
  width="240"
  height="120"
  role="img"
  aria-label="Three bars"
>
  <rect x="10" y="30" width="25" height="30" fill="#3366cc" />
  <rect x="45" y="15" width="25" height="45" fill="#3366cc" />
  <rect x="80" y="5" width="25" height="55" fill="#3366cc" />
</svg>
<span slot="caption">Requests by region.</span>`},parameters:{confection:{tag:`cf-figure-and-caption`}}},x={name:`Caption in the slot only`,args:{label:``,source:``,innerHTML:`<svg
  viewBox="0 0 120 60"
  width="240"
  height="120"
  role="img"
  aria-label="Three bars"
>
  <rect x="10" y="30" width="25" height="30" fill="#3366cc" />
  <rect x="45" y="15" width="25" height="45" fill="#3366cc" />
  <rect x="80" y="5" width="25" height="55" fill="#3366cc" />
</svg>
<span slot="caption">Three bars, rising from left to right.</span>`},parameters:{confection:{tag:`cf-figure-and-caption`}}},ut=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Label and source",
  "args": {
    "label": "Figure 1.",
    "source": "Source: billing export, October 2026.",
    "innerHTML": "<svg\\n  viewBox=\\"0 0 120 60\\"\\n  width=\\"240\\"\\n  height=\\"120\\"\\n  role=\\"img\\"\\n  aria-label=\\"Three bars\\"\\n>\\n  <rect x=\\"10\\" y=\\"30\\" width=\\"25\\" height=\\"30\\" fill=\\"#3366cc\\" />\\n  <rect x=\\"45\\" y=\\"15\\" width=\\"25\\" height=\\"45\\" fill=\\"#3366cc\\" />\\n  <rect x=\\"80\\" y=\\"5\\" width=\\"25\\" height=\\"55\\" fill=\\"#3366cc\\" />\\n</svg>\\n<span slot=\\"caption\\">Monthly spend grew each month.</span>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-figure-and-caption"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Label only",
  "args": {
    "label": "Figure 2.",
    "source": "",
    "innerHTML": "<svg\\n  viewBox=\\"0 0 120 60\\"\\n  width=\\"240\\"\\n  height=\\"120\\"\\n  role=\\"img\\"\\n  aria-label=\\"Three bars\\"\\n>\\n  <rect x=\\"10\\" y=\\"30\\" width=\\"25\\" height=\\"30\\" fill=\\"#3366cc\\" />\\n  <rect x=\\"45\\" y=\\"15\\" width=\\"25\\" height=\\"45\\" fill=\\"#3366cc\\" />\\n  <rect x=\\"80\\" y=\\"5\\" width=\\"25\\" height=\\"55\\" fill=\\"#3366cc\\" />\\n</svg>\\n<span slot=\\"caption\\">Requests by region.</span>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-figure-and-caption"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Caption in the slot only",
  "args": {
    "label": "",
    "source": "",
    "innerHTML": "<svg\\n  viewBox=\\"0 0 120 60\\"\\n  width=\\"240\\"\\n  height=\\"120\\"\\n  role=\\"img\\"\\n  aria-label=\\"Three bars\\"\\n>\\n  <rect x=\\"10\\" y=\\"30\\" width=\\"25\\" height=\\"30\\" fill=\\"#3366cc\\" />\\n  <rect x=\\"45\\" y=\\"15\\" width=\\"25\\" height=\\"45\\" fill=\\"#3366cc\\" />\\n  <rect x=\\"80\\" y=\\"5\\" width=\\"25\\" height=\\"55\\" fill=\\"#3366cc\\" />\\n</svg>\\n<span slot=\\"caption\\">Three bars, rising from left to right.</span>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-figure-and-caption"
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}var en=t({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>nn,default:()=>tn}),tn,S,C,w,nn;function rn(){return(rn=e((()=>{n(),tn={render:r,id:`components-content-footnote`,title:`Components/Content/Footnote: cf-footnote cf-footnote-item cf-footnote-ref`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},"cf-footnote slot ":{name:`default`,description:"The notes: `cf-footnote-item` elements.",control:!1,table:{category:`Slots`}},"cf-footnote-item number":{control:!1,name:`number`,description:`The number of the note. The list of notes sets it.`,table:{category:`Settings of cf-footnote-item`,type:{summary:`number`},defaultValue:{summary:`0`}}},"cf-footnote-item reference":{control:!1,name:`reference`,description:"The `id` of the reference mark in the running text. The backlink returns the reader to it.",table:{category:`Settings of cf-footnote-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-footnote-item slot ":{name:`default`,description:`The text of the note. It may hold links.`,control:!1,table:{category:`Slots of cf-footnote-item`}},"cf-footnote-ref note":{control:!1,name:`note`,description:"The `id` of the note the mark links to.",table:{category:`Settings of cf-footnote-ref`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-footnote-ref slot ":{name:`default`,description:`The number of the footnote.`,control:!1,table:{category:`Slots of cf-footnote-ref`}}},parameters:{docs:{description:{component:"Footnotes list the notes that the reference marks in the running text point to. Each note is a `cf-footnote-item` between the tags, with an `id` that the reference mark points to and a `reference` that is the `id` of its reference mark. The heading is an attribute. The notes are numbered in the order they appear.\n\n`<cf-footnote>` `<cf-footnote-item>` `<cf-footnote-ref>`"}},confection:{title:`Footnote`,guidance:`## When to use

- Define how a figure was measured, such as spend or availability.
- Cite a source for a statement that would slow the sentence down.
- Add a date or an exception that applies to one sentence only.

## When not to use

- The information is needed to understand the sentence: put it in the sentence.
- The note is a single source for a whole chart or table: use [\`source-reference-line\`](?path=/docs/components-callouts-source-reference-line--docs).
- The note is a warning: use [\`callout\`](?path=/docs/components-callouts-callout--docs) with the type \`warning\`.

## Content rules

1. Number the marks in the order they appear on the page, starting at 1.
2. Put the mark after the punctuation of the phrase it explains.
3. Write each note as a full sentence with a final period.
4. The mark has an accessible name, such as "Footnote 1".
5. The backlink has hidden text, such as "Back to reference 1".

## Accessibility

- 1.3.1 Info and relationships: the notes are an ordered list in a section with a heading. The \`heading-level\` setting (1 to 6, default 2) gives the heading the level that fits the page outline. Each item is a list item.
- 2.4.4 Link purpose: the mark and the backlink have text names that state the target.
- 2.5.8 Target size (minimum): the mark is inline in a sentence and the backlink is inline in the note, so both are exempt.
- 1.4.1 Use of color: the target note is shown with a surface and a bar, and the reader also arrives at it by moving focus.
- ARIA pattern: none.

## Related items

- [\`source-reference-line\`](?path=/docs/components-callouts-source-reference-line--docs): one source for a whole block.
- [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs): the text style of the note.
- [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs): the list structure the notes follow.`,components:{"cf-footnote":{attributes:{heading:`heading`,headingLevel:`heading-level`},defaults:{heading:``,headingLevel:2}},"cf-footnote-item":{attributes:{number:`number`,reference:`reference`},defaults:{number:0,reference:``}},"cf-footnote-ref":{attributes:{note:`note`},defaults:{note:``}}},events:[]}}},S={name:`Notes with the default heading level`,args:{heading:`Notes`,headingLevel:2,innerHTML:`<cf-footnote-item>Figures are rounded to the nearest percent.</cf-footnote-item>
<cf-footnote-item>Measured in October 2026.</cf-footnote-item>`},parameters:{confection:{tag:`cf-footnote`}}},C={name:`Notes with a link, level three`,args:{heading:`References`,headingLevel:3,innerHTML:`<cf-footnote-item>See the <a href="#plan">migration plan</a>.</cf-footnote-item>
<cf-footnote-item>Reviewed by the Records team.</cf-footnote-item>
<cf-footnote-item>Budget figures are monthly.</cf-footnote-item>`},parameters:{confection:{tag:`cf-footnote`}}},w={name:`References in a sentence, with the notes they lead to`,args:{innerHTML:`<div class="cf-stack">
  <p>
    Spending fell 12
    percent<cf-footnote-ref id="ref-1" note="note-1">1</cf-footnote-ref> in
    October 2026<cf-footnote-ref id="ref-2" note="note-2">2</cf-footnote-ref>.
  </p>
  <cf-footnote heading="Notes">
    <cf-footnote-item id="note-1" reference="ref-1">Compared with September 2026.</cf-footnote-item>
    <cf-footnote-item id="note-2" reference="ref-2">Budget figures are monthly.</cf-footnote-item>
  </cf-footnote>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},nn=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Notes with the default heading level",
  "args": {
    "heading": "Notes",
    "headingLevel": 2,
    "innerHTML": "<cf-footnote-item>Figures are rounded to the nearest percent.</cf-footnote-item>\\n<cf-footnote-item>Measured in October 2026.</cf-footnote-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-footnote"
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Notes with a link, level three",
  "args": {
    "heading": "References",
    "headingLevel": 3,
    "innerHTML": "<cf-footnote-item>See the <a href=\\"#plan\\">migration plan</a>.</cf-footnote-item>\\n<cf-footnote-item>Reviewed by the Records team.</cf-footnote-item>\\n<cf-footnote-item>Budget figures are monthly.</cf-footnote-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-footnote"
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "References in a sentence, with the notes they lead to",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <p>\\n    Spending fell 12\\n    percent<cf-footnote-ref id=\\"ref-1\\" note=\\"note-1\\">1</cf-footnote-ref> in\\n    October 2026<cf-footnote-ref id=\\"ref-2\\" note=\\"note-2\\">2</cf-footnote-ref>.\\n  </p>\\n  <cf-footnote heading=\\"Notes\\">\\n    <cf-footnote-item id=\\"note-1\\" reference=\\"ref-1\\">Compared with September 2026.</cf-footnote-item>\\n    <cf-footnote-item id=\\"note-2\\" reference=\\"ref-2\\">Budget figures are monthly.</cf-footnote-item>\\n  </cf-footnote>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}var an=t({Sample1:()=>T,Sample2:()=>E,Sample3:()=>D,__namedExportsOrder:()=>sn,default:()=>on}),on,T,E,D,sn;function cn(){return(cn=e((()=>{n(),on={render:r,id:`components-content-heading`,title:`Components/Content/Heading`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A heading is a heading element at a stated level, with an appearance chosen separately from the level.

\`.cf-heading\``}},confection:{title:`Heading`,guidance:"## When to use\n\n- Title a part of a page where the outline needs one level and the design needs a different size, such as a level 2 heading in the size of a title.\n- Title a cover, a hero area, or a slide in one of the display sizes.\n- Title any region of a page in a size that none of [`page-title`](?path=/docs/components-text-styles-page-title--docs), [`section-heading`](?path=/docs/components-text-styles-section-heading--docs), or [`subheading`](?path=/docs/components-text-styles-subheading--docs) provides.\n\n## When not to use\n\n- The title of a page: use [`page-title`](?path=/docs/components-text-styles-page-title--docs).\n- The heading that opens a section: use [`section-heading`](?path=/docs/components-text-styles-section-heading--docs).\n- The title of a subsection or a card: use [`subheading`](?path=/docs/components-text-styles-subheading--docs).\n- Text that looks like a heading but names no part of the outline: use [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), [`lead-paragraph`](?path=/docs/components-text-styles-lead-paragraph--docs), or [`label-text`](?path=/docs/components-text-styles-label-text--docs).\n\n## Content rules\n\n1. The text names the part of the page it opens, in sentence case, with no final period.\n2. The level follows the document outline: 1 level 1 heading per page, then level 2, then level 3, with no skipped levels. Choose the size afterwards, from the appearance the design needs.\n3. A heading is 1 to 10 words. Headings in the same document use the same grammatical form.\n4. Size alone never makes a heading. Text that is not a heading element is not a heading, whatever its size.\n\n## Accessibility\n\n- 1.3.1 Info and relationships and 2.4.6 Headings and labels: the heading is a real heading element from h1 to h6.\n- 1.4.3 Contrast (minimum): [`color.text.primary`](?path=/story/tokens-colors--all) meets 4.5:1 on [`color.background.canvas`](?path=/story/tokens-colors--all) and [`color.background.surface`](?path=/story/tokens-colors--all) in both modes.\n- 1.4.4 Resize text and 1.4.10 Reflow: the heading wraps and does not clip at 320 CSS pixels and 200 percent text.\n- ARIA pattern: none.\n\n## Related items\n\n- [`page-title`](?path=/docs/components-text-styles-page-title--docs), [`section-heading`](?path=/docs/components-text-styles-section-heading--docs), [`subheading`](?path=/docs/components-text-styles-subheading--docs): text styles that fix the level and the size.\n- [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs): the line above a heading.\n- [`card`](?path=/docs/components-cards-card--docs): its title part is a heading at the level that fits the page.",components:{},events:[]}}},T={name:`Display large page title`,args:{innerHTML:`<h1 class="cf-heading cf-heading--display-lg">One platform for every team</h1>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},E={name:`Default headline`,args:{innerHTML:`<h2 class="cf-heading">Open security findings</h2>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},D={name:`Small title, level four`,args:{innerHTML:`<h4 class="cf-heading cf-heading--title-sm">Network connectivity</h4>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},sn=[`Sample1`,`Sample2`,`Sample3`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Display large page title",
  "args": {
    "innerHTML": "<h1 class=\\"cf-heading cf-heading--display-lg\\">One platform for every team</h1>"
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
  "name": "Default headline",
  "args": {
    "innerHTML": "<h2 class=\\"cf-heading\\">Open security findings</h2>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Small title, level four",
  "args": {
    "innerHTML": "<h4 class=\\"cf-heading cf-heading--title-sm\\">Network connectivity</h4>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}var ln=t({Sample1:()=>O,Sample2:()=>k,Sample3:()=>A,__namedExportsOrder:()=>dn,default:()=>un}),un,O,k,A,dn;function er(){return(er=e((()=>{n(),un={render:r,id:`components-content-inline-code`,title:`Components/Content/Inline code`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`Inline code sets a short literal, such as a command, a file name, or a value, in monospace type inside a sentence.

\`.cf-inline-code\``}},confection:{title:`Inline code`,guidance:`## When to use

- Name a command, a flag, or a file, such as \`backend.tf\`.
- Name a project ID, a role, or a resource name exactly as the reader types it.
- Show a value the reader enters in a field.

## When not to use

- The code is more than one line, or the reader copies it: use [\`code-block\`](?path=/docs/components-content-code-block--docs).
- The text is a product name or a term: use plain text.
- The text is emphasis: use strong or italic text.

## Content rules

1. Write the literal exactly as the reader types it, including case.
2. Do not put a final period or comma inside the code.
3. Keep each span under 60 characters. Use [\`code-block\`](?path=/docs/components-content-code-block--docs) for anything longer.
4. Do not put a link inside inline code.

## Accessibility

- 1.4.3 Contrast (minimum): text meets 4.5:1 on [\`color.background.surface-subtle\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.4 Resize text: the size is relative to the surrounding text.
- 1.4.10 Reflow: long values wrap, so nothing scrolls sideways.
- ARIA pattern: none.

## Related items

- [\`code-block\`](?path=/docs/components-content-code-block--docs): multiline code.
- [\`paragraph\`](?path=/docs/components-content-paragraph--docs): styles \`code\` inside a paragraph.
- [\`body-text\`](?path=/docs/components-text-styles-body-text--docs): the text style around the code.`,components:{},events:[]}}},O={name:`Command`,args:{innerHTML:`<p class="cf-paragraph cf-body-text">
  Run <code class="cf-inline-code">cloud config get-value project</code> to
  check which project is active.
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k={name:`File name in a sentence`,args:{innerHTML:`<p class="cf-paragraph cf-body-text">
  Store state in the bucket named in
  <code class="cf-inline-code">backend.tf</code>.
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A={name:`Long value wraps`,args:{innerHTML:`<p class="cf-paragraph cf-body-text">
  <code class="cf-inline-code">
    projects/records-storefront-prod/locations/central-1/services/storefront-batch-processor
  </code>
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dn=[`Sample1`,`Sample2`,`Sample3`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Command",
  "args": {
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  Run <code class=\\"cf-inline-code\\">cloud config get-value project</code> to\\n  check which project is active.\\n</p>"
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
  "name": "File name in a sentence",
  "args": {
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  Store state in the bucket named in\\n  <code class=\\"cf-inline-code\\">backend.tf</code>.\\n</p>"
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
  "name": "Long value wraps",
  "args": {
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  <code class=\\"cf-inline-code\\">\\n    projects/records-storefront-prod/locations/central-1/services/storefront-batch-processor\\n  </code>\\n</p>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...A.parameters?.docs?.source}}}})))()}var tr=t({Sample1:()=>j,Sample2:()=>M,Sample3:()=>N,__namedExportsOrder:()=>rr,default:()=>nr}),nr,j,M,N,rr;function ir(){return(ir=e((()=>{n(),nr={render:r,id:`components-content-inset-text`,title:`Components/Content/Inset text`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`Inset text sets a passage in from the margin with a start border to mark a related aside.

\`.cf-inset-text\``}},confection:{title:`Inset text`,guidance:`## When to use

- Add a detail that applies to the paragraph above, such as an exception.
- Show text that the reader needs to remember but that is not a warning.
- Show an example of wording.

## When not to use

- The text warns of a risk or a deadline: use [\`callout\`](?path=/docs/components-callouts-callout--docs) with the type \`warning\`.
- The text is a quotation: use [\`block-quote\`](?path=/docs/components-content-block-quote--docs).
- The message has a title, an icon, or actions: use [\`callout\`](?path=/docs/components-callouts-callout--docs).

## Content rules

1. Keep the text under 50 words.
2. Start with the fact the reader needs. Do not start with "Note:".
3. Use no more than 1 inset text in a section.
4. Do not put a heading inside inset text.

## Accessibility

- 1.4.1 Use of color: the heavy start border is a shape, and the text carries the meaning.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the page surface in both modes.
- 1.4.11 Non-text contrast: the border meets 3:1 on the page surface.
- ARIA pattern: none. The text is part of the page flow.

## Related items

- [\`callout\`](?path=/docs/components-callouts-callout--docs): a message with an icon and a title.
- [\`block-quote\`](?path=/docs/components-content-block-quote--docs): quoted text with a source.
- [\`paragraph\`](?path=/docs/components-content-paragraph--docs): the paragraphs inside.`,components:{},events:[]}}},j={name:`Default`,args:{innerHTML:`<div class="cf-inset-text">
  <p>Payments are due within 30 days of the invoice date.</p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},M={name:`Brand border`,args:{innerHTML:`<div class="cf-inset-text cf-inset-text--brand">
  <p>Payments are due within 30 days of the invoice date.</p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},N={name:`Two paragraphs`,args:{innerHTML:`<div class="cf-inset-text">
  <p>
    Payments are due within 30 days of the invoice date. The date is in the top
    right corner of the invoice. A payment counts on the day it reaches the
    account, not on the day it is sent.
  </p>
  <p>
    Payments received after that date are charged interest from the first day.
    To agree on a later date, write to the billing team before the 30 days end.
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rr=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Default",
  "args": {
    "innerHTML": "<div class=\\"cf-inset-text\\">\\n  <p>Payments are due within 30 days of the invoice date.</p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Brand border",
  "args": {
    "innerHTML": "<div class=\\"cf-inset-text cf-inset-text--brand\\">\\n  <p>Payments are due within 30 days of the invoice date.</p>\\n</div>"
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
  "name": "Two paragraphs",
  "args": {
    "innerHTML": "<div class=\\"cf-inset-text\\">\\n  <p>\\n    Payments are due within 30 days of the invoice date. The date is in the top\\n    right corner of the invoice. A payment counts on the day it reaches the\\n    account, not on the day it is sent.\\n  </p>\\n  <p>\\n    Payments received after that date are charged interest from the first day.\\n    To agree on a later date, write to the billing team before the 30 days end.\\n  </p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...N.parameters?.docs?.source}}}})))()}var ar=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>sr,default:()=>or}),or,P,F,I,sr;function cr(){return(cr=e((()=>{n(),or={render:r,id:`components-content-key-value-list`,title:`Components/Content/Key-value list: cf-key-value-list cf-key-value-list-row`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},rows:{control:`object`,name:`rows`,description:`The rows to show, as a list.`,table:{category:`Settings`,type:{summary:`KeyValueRow[]`,detail:`export interface KeyValueRow {
  readonly label: string;
  readonly value: string;
}`},defaultValue:{summary:`[]`}}},skeletonActive:{control:`boolean`,name:`skeletonActive`,description:`True while this component shows its skeleton, by its own flag or by one above it. The component sets it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},skeletonRows:{control:`number`,name:`skeletonRows`,description:`The number of rows that the skeleton draws while it is a skeleton. The default is 5.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`5`}}},variant:{control:`select`,options:[`default`,`bordered`,`inline`],name:`variant`,description:`The look of the list: default, bordered, or inline.`,table:{category:`Settings`,type:{summary:`'default' | 'bordered' | 'inline'`},defaultValue:{summary:`"default"`}}},"cf-key-value-list slot ":{name:`default`,description:"The rows: `cf-key-value-list-row` elements.",control:!1,table:{category:`Slots`}},"cf-key-value-list method skeleton":{name:`skeleton`,description:"Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.",control:!1,table:{category:`Methods`,type:{summary:`skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`}}},"cf-key-value-list-row label":{control:!1,name:`label`,description:`The label of the pair. The content of the tag is the value.`,table:{category:`Settings of cf-key-value-list-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-key-value-list-row slot ":{name:`default`,description:`The value. Text, a link, or other inline content.`,control:!1,table:{category:`Slots of cf-key-value-list-row`}}},parameters:{docs:{description:{component:"A key-value list shows pairs of a label and a value, such as the facts about a project. Each pair is a `cf-key-value-list-row` between the tags, with the label as an attribute and the value as its content. A list of plain text pairs can also be set with the `rows` property. The list is a `dl` element, so assistive technology announces the terms and their descriptions.\n\n`<cf-key-value-list>` `<cf-key-value-list-row>`"}},confection:{title:`Key-value list`,guidance:`## When to use

- Show the facts about one subject, such as a project's owner, billing account, and go-live date.
- Show the details of a record next to the page that links to it.
- Show a few short facts in one row, such as the status, owner, and update date under a title.

## When not to use

- A comparison of many subjects across the same fields: use [\`table\`](?path=/docs/components-data-display-table--docs).
- A single number with its label: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- Items with no labels: use [\`unordered-list\`](?path=/docs/components-content-unordered-list--docs).
- Terms and their definitions in a glossary: use the glossary page.

## Content rules

1. The key names the field in sentence case, with no colon: "Billing account".
2. The value states the fact. A missing value reads "Not set".
3. Values hold 1 line of text where possible. A long value wraps and does not truncate.
4. Rows are in descending order of importance, with the most important first.
5. Values with units name the unit: "3.5 hours", "$412K".

## Accessibility

- 1.3.1 Info and relationships: the list is a \`dl\` element with \`dt\` and \`dd\` children, which assistive technology reads as terms and descriptions.
- 1.3.2 Meaningful sequence: the key comes before its value in source order and in the visual order.
- 1.4.3 Contrast (minimum): key and value colors meet 4.5:1 on [\`color.background.canvas\`](?path=/story/tokens-colors--all) and [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.10 Reflow: the 2 columns collapse to 1 at the \`narrow\` range, so nothing scrolls sideways at 320 CSS pixels.
- ARIA pattern: none.

## Related items

- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): one important number with its label.
- [\`table\`](?path=/docs/components-data-display-table--docs): many subjects across the same fields.
- [\`card\`](?path=/docs/components-cards-card--docs): holds a key-value list in its body.`,components:{"cf-key-value-list":{attributes:{skeletonActive:`skeleton-active`,skeletonRows:`skeleton-rows`,variant:`variant`},defaults:{rows:[],skeletonActive:!1,skeletonRows:5,variant:`default`}},"cf-key-value-list-row":{attributes:{label:`label`},defaults:{label:``}}},events:[]}}},P={name:`Default rows`,args:{rows:[],skeletonActive:!1,skeletonRows:5,variant:`default`,innerHTML:`<cf-key-value-list-row label="Owner">Records team</cf-key-value-list-row>
<cf-key-value-list-row label="Environment">Production</cf-key-value-list-row>
<cf-key-value-list-row label="Renewal date">March 1, 2027</cf-key-value-list-row>`},parameters:{confection:{tag:`cf-key-value-list`}}},F={name:`Bordered, rows as a setting`,args:{rows:[{label:`Region`,value:`central-1`},{label:`Instances`,value:`2`}],skeletonActive:!1,skeletonRows:5,variant:`bordered`,innerHTML:``},parameters:{confection:{tag:`cf-key-value-list`}}},I={name:`Inline, with a link`,args:{rows:[],skeletonActive:!1,skeletonRows:5,variant:`inline`,innerHTML:`<cf-key-value-list-row label="Owner">Records team</cf-key-value-list-row>
<cf-key-value-list-row label="Plan">
  <a href="#plan">Migration plan</a>
</cf-key-value-list-row>`},parameters:{confection:{tag:`cf-key-value-list`}}},sr=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Default rows",
  "args": {
    "rows": [],
    "skeletonActive": false,
    "skeletonRows": 5,
    "variant": "default",
    "innerHTML": "<cf-key-value-list-row label=\\"Owner\\">Records team</cf-key-value-list-row>\\n<cf-key-value-list-row label=\\"Environment\\">Production</cf-key-value-list-row>\\n<cf-key-value-list-row label=\\"Renewal date\\">March 1, 2027</cf-key-value-list-row>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-key-value-list"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Bordered, rows as a setting",
  "args": {
    "rows": [
      {
        "label": "Region",
        "value": "central-1"
      },
      {
        "label": "Instances",
        "value": "2"
      }
    ],
    "skeletonActive": false,
    "skeletonRows": 5,
    "variant": "bordered",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-key-value-list"
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Inline, with a link",
  "args": {
    "rows": [],
    "skeletonActive": false,
    "skeletonRows": 5,
    "variant": "inline",
    "innerHTML": "<cf-key-value-list-row label=\\"Owner\\">Records team</cf-key-value-list-row>\\n<cf-key-value-list-row label=\\"Plan\\">\\n  <a href=\\"#plan\\">Migration plan</a>\\n</cf-key-value-list-row>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-key-value-list"
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var lr=t({Sample1:()=>L,Sample2:()=>R,Sample3:()=>z,__namedExportsOrder:()=>dr,default:()=>ur}),ur,L,R,z,dr;function ei(){return(ei=e((()=>{n(),ur={render:r,id:`components-content-keyboard-key`,title:`Components/Content/Keyboard key`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`Keyboard key names a key that the reader presses, drawn as a key cap. It goes on the native kbd element inside a sentence or beside an action.

\`.cf-keyboard-key\``}},confection:{title:`Keyboard key`,guidance:`## When to use

- Name a key that the reader presses: "Press Esc to close".
- Show the keyboard shortcut of an action in help text.

## When not to use

- The text is something the reader types, such as a command or a value: use [\`inline-code\`](?path=/docs/components-content-inline-code--docs).
- The text names a button on the screen. Use bold text, or the words of the button.

## Content rules

1. Use the name that is printed on the key: "Ctrl", "Esc", "Tab".
2. Give each key its own key cap, and put a plus sign between keys that are pressed together.
3. Name the keys of every kind of keyboard the readers have, such as "Ctrl" and "Command".
4. Give a key that is shown as a symbol its name in hidden text, as the arrow keys in the sample.
5. Write a single letter as a capital. Name "Shift" only when the reader must press it.

## Accessibility

- 1.3.1 Info and relationships: the key is a native \`kbd\` element.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 in both modes.
- 1.4.4 Resize text: the size is relative to the text around it.
- 2.1.4 Character key shortcuts: a shortcut that is one letter alone needs a way to turn it off.
- ARIA pattern: none.

## Related items

- [\`inline-code\`](?path=/docs/components-content-inline-code--docs): a command, a file name, or a value.
- [\`command-palette\`](?path=/docs/components-navigation-command-palette--docs): an action that often has a shortcut.`,components:{},events:[]}}},L={name:`One key in a sentence`,args:{innerHTML:`<p class="cf-paragraph cf-body-text">
  Press <kbd class="cf-keyboard-key">Esc</kbd> to close the dialog.
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},R={name:`Keys pressed together`,args:{innerHTML:`<p class="cf-paragraph cf-body-text">
  Press <kbd class="cf-keyboard-key">Ctrl</kbd> +
  <kbd class="cf-keyboard-key">K</kbd> to search every command, from any page.
  On a Mac, press <kbd class="cf-keyboard-key">Command</kbd> +
  <kbd class="cf-keyboard-key">K</kbd>.
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},z={name:`Arrow keys, with their names for a screen reader`,args:{innerHTML:`<p class="cf-paragraph cf-body-text">
  Move through the list with
  <kbd class="cf-keyboard-key"><span aria-hidden="true">&uarr;</span><span class="cf-visually-hidden-text">Up
  arrow</span></kbd> and
  <kbd class="cf-keyboard-key"><span aria-hidden="true">&darr;</span><span class="cf-visually-hidden-text">Down
  arrow</span></kbd>.
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dr=[`Sample1`,`Sample2`,`Sample3`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "One key in a sentence",
  "args": {
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  Press <kbd class=\\"cf-keyboard-key\\">Esc</kbd> to close the dialog.\\n</p>"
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
  "name": "Keys pressed together",
  "args": {
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  Press <kbd class=\\"cf-keyboard-key\\">Ctrl</kbd> +\\n  <kbd class=\\"cf-keyboard-key\\">K</kbd> to search every command, from any page.\\n  On a Mac, press <kbd class=\\"cf-keyboard-key\\">Command</kbd> +\\n  <kbd class=\\"cf-keyboard-key\\">K</kbd>.\\n</p>"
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
  "name": "Arrow keys, with their names for a screen reader",
  "args": {
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  Move through the list with\\n  <kbd class=\\"cf-keyboard-key\\"><span aria-hidden=\\"true\\">&uarr;</span><span class=\\"cf-visually-hidden-text\\">Up\\n  arrow</span></kbd> and\\n  <kbd class=\\"cf-keyboard-key\\"><span aria-hidden=\\"true\\">&darr;</span><span class=\\"cf-visually-hidden-text\\">Down\\n  arrow</span></kbd>.\\n</p>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...z.parameters?.docs?.source}}}})))()}var ti=t({Sample1:()=>B,Sample2:()=>ri,Sample3:()=>V,__namedExportsOrder:()=>ii,default:()=>ni}),ni,B,ri,V,ii;function ai(){return(ai=e((()=>{n(),ni={render:r,id:`components-content-link-list`,title:`Components/Content/Link list: cf-link-list cf-link-list-item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},compact:{control:`boolean`,name:`compact`,description:`Draws the item with less space.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},links:{control:`object`,name:`links`,description:`The links to show, as a list. Plain text links, drawn before the links between the tags.`,table:{category:`Settings`,type:{summary:`LinkListLink[]`,detail:`export interface LinkListLink {
  readonly text: string;
  readonly href: string;
  readonly description?: string;
  readonly external?: boolean;
}`},defaultValue:{summary:`[]`}}},"cf-link-list slot ":{name:`default`,description:"The links: `cf-link-list-item` elements.",control:!1,table:{category:`Slots`}},"cf-link-list-item description":{control:!1,name:`description`,description:`One sentence under the link that says what the page offers.`,table:{category:`Settings of cf-link-list-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-link-list-item external":{control:!1,name:`external`,description:`The address is on another site: the link opens a new tab.`,table:{category:`Settings of cf-link-list-item`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-link-list-item href":{control:!1,name:`href`,description:`The address the link opens.`,table:{category:`Settings of cf-link-list-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-link-list-item slot ":{name:`default`,description:`The link text.`,control:!1,table:{category:`Slots of cf-link-list-item`}}},parameters:{docs:{description:{component:"A link list shows several links to related pages under a heading. Each link is a `cf-link-list-item` between the tags, with the address as `href`, the link text as its content, and an optional `description`. A list of links with plain text can also be set with the `links` property. The list is a `nav` element named by its heading. A link with `external` opens a new tab, shows the external-site icon in place of the arrow, and names that in hidden text, as the link does.\n\n`<cf-link-list>` `<cf-link-list-item>`"}},confection:{title:`Link list`,guidance:'## When to use\n\n- Point to 2 to 6 pages that relate to the current page, at the end of a section or in a side column.\n- List guides, reports, or contacts that belong together.\n\n## When not to use\n\n- The links are the main navigation of the site: use [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs) or [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs).\n- Each link needs an image or a status: use [`card`](?path=/docs/components-cards-card--docs) with `href`.\n- The link is inside a sentence: use [`link`](?path=/docs/components-actions-link--docs).\n\n## Content rules\n\n1. The link text names the destination in 2 to 6 words: "Request a service project".\n2. Do not use "click here" or "read more".\n3. A description is 1 sentence of 15 words or fewer, with a final period.\n4. A link to another domain opens in a new tab, and a link within the company opens in the same tab, as [`link`](?path=/docs/components-actions-link--docs) says.\n5. List 2 to 6 links. Use [`card`](?path=/docs/components-cards-card--docs) with `href` or a page section for more.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the list is a `ul` in a `nav` labelled by its title. The title is a real heading. The `heading-level` setting (1 to 6, default 2) gives it the level that fits the page outline.\n- 2.4.4 Link purpose (in context): each link text names its destination.\n- 1.4.1 Use of color: links are underlined.\n- 2.5.8 Target size (minimum): each link is at least 24 px tall.\n- ARIA pattern: landmark `navigation` with `aria-labelledby`. Use `aside` or `div` when the list is not a navigation aid.\n\n## Related items\n\n- [`link`](?path=/docs/components-actions-link--docs): a link inside a sentence.\n- [`card`](?path=/docs/components-cards-card--docs) with `href`: a link with a card surface.\n- [`unordered-list`](?path=/docs/components-content-unordered-list--docs): a list with no links.\n- [`icon`](?path=/docs/components-media-icon--docs): the arrow icon and the external icon.\n- [`visually-hidden-text`](?path=/docs/components-content-visually-hidden-text--docs): the hidden "(opens in a new tab)" text.',components:{"cf-link-list":{attributes:{compact:`compact`,heading:`heading`,headingLevel:`heading-level`},defaults:{compact:!1,heading:``,headingLevel:2,links:[]}},"cf-link-list-item":{attributes:{description:`description`,external:`external`,href:`href`},defaults:{description:``,external:!1,href:``}}},events:[]}}},B={name:`With descriptions`,args:{compact:!1,heading:`Related pages`,headingLevel:2,links:[],innerHTML:`<cf-link-list-item href="#plan" description="Every step and its owner">Migration plan</cf-link-list-item>
<cf-link-list-item href="#budget" description="How alerts are sent">Budget alerts</cf-link-list-item>`},parameters:{confection:{tag:`cf-link-list`}}},ri={name:`Compact, as a setting`,args:{compact:!0,heading:`Quick links`,headingLevel:3,links:[{text:`Status`,href:`#status`},{text:`Billing`,href:`#billing`}],innerHTML:``},parameters:{confection:{tag:`cf-link-list`}}},V={name:`With an external link`,args:{compact:!1,heading:`Further reading`,headingLevel:2,links:[],innerHTML:`<cf-link-list-item href="#agenda">Review agenda</cf-link-list-item>
<cf-link-list-item href="#provider" external description="Opens another site">Provider documentation</cf-link-list-item>`},parameters:{confection:{tag:`cf-link-list`}}},ii=[`Sample1`,`Sample2`,`Sample3`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "With descriptions",
  "args": {
    "compact": false,
    "heading": "Related pages",
    "headingLevel": 2,
    "links": [],
    "innerHTML": "<cf-link-list-item href=\\"#plan\\" description=\\"Every step and its owner\\">Migration plan</cf-link-list-item>\\n<cf-link-list-item href=\\"#budget\\" description=\\"How alerts are sent\\">Budget alerts</cf-link-list-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-link-list"
    }
  }
}`,...B.parameters?.docs?.source}}},ri.parameters={...ri.parameters,docs:{...ri.parameters?.docs,source:{originalSource:`{
  "name": "Compact, as a setting",
  "args": {
    "compact": true,
    "heading": "Quick links",
    "headingLevel": 3,
    "links": [
      {
        "text": "Status",
        "href": "#status"
      },
      {
        "text": "Billing",
        "href": "#billing"
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-link-list"
    }
  }
}`,...ri.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "With an external link",
  "args": {
    "compact": false,
    "heading": "Further reading",
    "headingLevel": 2,
    "links": [],
    "innerHTML": "<cf-link-list-item href=\\"#agenda\\">Review agenda</cf-link-list-item>\\n<cf-link-list-item href=\\"#provider\\" external description=\\"Opens another site\\">Provider documentation</cf-link-list-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-link-list"
    }
  }
}`,...V.parameters?.docs?.source}}}})))()}var oi=t({Sample1:()=>H,Sample2:()=>U,Sample3:()=>W,__namedExportsOrder:()=>ci,default:()=>si}),si,H,U,W,ci;function li(){return(li=e((()=>{n(),si={render:r,id:`components-content-ordered-list`,title:`Components/Content/Ordered list: cf-ordered-list`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},markers:{control:`text`,name:`markers`,description:"The marker of each level, split by spaces, for this list and the lists inside it, down to the third level: `1`, `a`, `i`, `A` or `I` for an ordered list, as in `1 a i`, and the name of an icon or a character for a bulleted list.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nested:{control:`boolean`,name:`nested`,description:`Marks a list that sits inside another list.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`default`,`plain`,`spaced`],name:`variant`,description:`The look of the list: default, plain, or spaced.`,table:{category:`Settings`,type:{summary:`'default' | 'plain' | 'spaced'`},defaultValue:{summary:`"default"`}}},"cf-ordered-list slot ":{name:`default`,description:"The list items: `li` elements. An item may hold a nested `cf-ordered-list`.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:'An ordered list shows items in a sequence. The items are the `li` elements between the tags. A nested list is another list with `nested`, bulleted or ordered, placed inside an item. In HTML that a browser reads, write the nested list as `<ol class="cf-ordered-list cf-ordered-list--nested">`: the browser ends an item at the first `li` inside any element that is not a list.\n\n`<cf-ordered-list>`'}},confection:{title:`Ordered list`,guidance:`## When to use

- Show steps that a reader performs in order, such as the commands to run to deploy a change.
- Show a ranking, such as the 5 most expensive projects in descending order of cost.
- Show items that other text refers to by number.

## When not to use

- Items with no sequence: use [\`unordered-list\`](?path=/docs/components-content-unordered-list--docs).
- Steps with a title and detail for each: use [\`process-list\`](?path=/docs/components-content-process-list--docs).
- Many numbered rows with several values each: use [\`table\`](?path=/docs/components-data-display-table--docs).

## Content rules

1. A list has 3 or more items. The order is the sequence. Do not reorder items for emphasis.
2. A step starts with a verb in the imperative: "Run \`terraform init\`."
3. Each step states 1 action and names the exact command, file, or button.
4. A list is no more than 3 levels deep. A nested list may be of the other kind: steps inside a bullet, or bullets inside a step.
5. Without \`markers\`, ordered lists inside each other have the numbers 1, a and i. Set \`markers\` when other text refers to an item in another style, such as "section II, item B".

## Accessibility

- 1.3.1 Info and relationships: the list is a real \`ol\` element, and the \`li\` elements between the tags are its items. The numbers come from the browser, so assistive technology announces the position.
- 1.3.2 Meaningful sequence: source order equals the numbered order.
- The plain variant removes the numbers. Some screen readers stop announcing a list with no markers, so the plain variant sets \`role="list"\` on the \`ol\` element.
- 1.4.3 Contrast (minimum): markers use [\`color.text.brand\`](?path=/story/tokens-colors--all), which meets 4.5:1 in both modes.
- ARIA pattern: none.

## Related items

- [\`body-text\`](?path=/docs/components-text-styles-body-text--docs): the text style of the list.
- [\`unordered-list\`](?path=/docs/components-content-unordered-list--docs): the list for items with no sequence.
- [\`process-list\`](?path=/docs/components-content-process-list--docs): numbered steps with a title and detail.`,components:{"cf-ordered-list":{attributes:{markers:`markers`,nested:`nested`,variant:`variant`},defaults:{markers:``,nested:!1,variant:`default`}}},events:[]}}},H={name:`Three levels of numbers`,args:{markers:``,nested:!1,variant:`default`,innerHTML:`<li>
  Prepare the project.
  <ol class="cf-ordered-list cf-ordered-list--nested">
    <li>Choose a name.</li>
    <li>
      Set the budget.
      <ol class="cf-ordered-list cf-ordered-list--nested">
        <li>Ask for last year's costs.</li>
        <li>Add 10 percent.</li>
      </ol>
    </li>
  </ol>
</li>
<li>Invite the owner.</li>`},parameters:{confection:{tag:`cf-ordered-list`}}},U={name:`Three levels with their own markers`,args:{markers:`I A 1`,nested:!1,variant:`default`,innerHTML:`<li>
  Prepare the project.
  <ol class="cf-ordered-list cf-ordered-list--nested">
    <li>Choose a name.</li>
    <li>
      Set the budget.
      <ol class="cf-ordered-list cf-ordered-list--nested">
        <li>Ask for last year's costs.</li>
        <li>Add 10 percent.</li>
      </ol>
    </li>
  </ol>
</li>
<li>Invite the owner.</li>`},parameters:{confection:{tag:`cf-ordered-list`}}},W={name:`Three levels, with bullets in numbers`,args:{markers:`1 arrow-right a`,nested:!1,variant:`default`,innerHTML:`<li>
  Prepare the project.
  <ul class="cf-unordered-list cf-unordered-list--nested">
    <li>Name</li>
    <li>
      Budget
      <ol class="cf-ordered-list cf-ordered-list--nested">
        <li>Ask for last year's costs.</li>
        <li>Add 10 percent.</li>
      </ol>
    </li>
  </ul>
</li>
<li>Invite the owner.</li>`},parameters:{confection:{tag:`cf-ordered-list`}}},ci=[`Sample1`,`Sample2`,`Sample3`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Three levels of numbers",
  "args": {
    "markers": "",
    "nested": false,
    "variant": "default",
    "innerHTML": "<li>\\n  Prepare the project.\\n  <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n    <li>Choose a name.</li>\\n    <li>\\n      Set the budget.\\n      <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n        <li>Ask for last year's costs.</li>\\n        <li>Add 10 percent.</li>\\n      </ol>\\n    </li>\\n  </ol>\\n</li>\\n<li>Invite the owner.</li>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-ordered-list"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Three levels with their own markers",
  "args": {
    "markers": "I A 1",
    "nested": false,
    "variant": "default",
    "innerHTML": "<li>\\n  Prepare the project.\\n  <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n    <li>Choose a name.</li>\\n    <li>\\n      Set the budget.\\n      <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n        <li>Ask for last year's costs.</li>\\n        <li>Add 10 percent.</li>\\n      </ol>\\n    </li>\\n  </ol>\\n</li>\\n<li>Invite the owner.</li>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-ordered-list"
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Three levels, with bullets in numbers",
  "args": {
    "markers": "1 arrow-right a",
    "nested": false,
    "variant": "default",
    "innerHTML": "<li>\\n  Prepare the project.\\n  <ul class=\\"cf-unordered-list cf-unordered-list--nested\\">\\n    <li>Name</li>\\n    <li>\\n      Budget\\n      <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n        <li>Ask for last year's costs.</li>\\n        <li>Add 10 percent.</li>\\n      </ol>\\n    </li>\\n  </ul>\\n</li>\\n<li>Invite the owner.</li>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-ordered-list"
    }
  }
}`,...W.parameters?.docs?.source}}}})))()}var ui=t({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>ea,default:()=>di}),di,G,K,q,ea;function ta(){return(ta=e((()=>{n(),di={render:r,id:`components-content-paragraph`,title:`Components/Content/Paragraph`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A paragraph is a block of running text with spacing between paragraphs and styles for links, code, and strong text inside it.

\`.cf-paragraph\``}},confection:{title:`Paragraph`,guidance:'## When to use\n\n- Write running text on a page, in a report, or in a guide.\n- Include links, inline code, or strong text inside a sentence.\n\n## When not to use\n\n- A list of items: use [`unordered-list`](?path=/docs/components-content-unordered-list--docs) or [`ordered-list`](?path=/docs/components-content-ordered-list--docs).\n- A quotation: use [`block-quote`](?path=/docs/components-content-block-quote--docs).\n- A standalone code sample: use [`code-block`](?path=/docs/components-content-code-block--docs).\n- A one-line label or value: use [`label-text`](?path=/docs/components-text-styles-label-text--docs) or [`key-value-list`](?path=/docs/components-content-key-value-list--docs).\n\n## Content rules\n\n1. A paragraph covers 1 topic in 2 to 5 sentences. Each sentence states 1 idea.\n2. Link text names the destination: "Cloud Billing export documentation". It never reads "click here" or "link".\n3. Inline code holds literal commands, file names, flags, and values: `gcloud billing projects list`.\n4. Strong text marks a phrase the reader must not miss, and appears at most once in a paragraph.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: a paragraph is a `p` element. Strong text is a `strong` element and inline code is a `code` element.\n- 1.4.1 Use of color: links are underlined, so color is not the only cue.\n- 1.4.3 Contrast (minimum): link, visited, and hover colors meet 4.5:1 on [`color.background.canvas`](?path=/story/tokens-colors--all) and [`color.background.surface`](?path=/story/tokens-colors--all) in both modes.\n- 2.4.4 Link purpose (in context): link text states the destination.\n- 2.4.7 Focus visible: links show the focus ring.\n- ARIA pattern: none.\n\n## Related items\n\n- [`body-text`](?path=/docs/components-text-styles-body-text--docs), [`lead-paragraph`](?path=/docs/components-text-styles-lead-paragraph--docs): the text styles a paragraph uses.\n- [`unordered-list`](?path=/docs/components-content-unordered-list--docs), [`ordered-list`](?path=/docs/components-content-ordered-list--docs): lists that sit between paragraphs.\n- [`inline-code`](?path=/docs/components-content-inline-code--docs): the standalone code item that inline code in a paragraph matches.\n- [`stack`](?path=/docs/components-layout-primitives-stack--docs): spaces a paragraph from other blocks. Consecutive paragraphs keep their own spacing and need no stack.',components:{},events:[]}}},G={name:`Plain paragraph`,args:{innerHTML:`<p class="cf-paragraph cf-body-text">
  Each team runs its workloads in a project of its own. The project holds the
  resources, the service accounts, and the budget of the team, so the cost of
  one team never hides in the bill of another. The platform team reviews the
  list of projects every quarter. It closes a project when nobody has used it
  for 90 days and its owner agrees.
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},K={name:`With a link, code and strong text`,args:{innerHTML:`<p class="cf-paragraph cf-body-text">
  <strong>Batch processing now finishes 40 percent faster</strong> than on the
  old cluster. The gain comes from smaller machines that start only when work is
  waiting. To see which jobs ran last night, use <code>gcloud batch jobs
  list</code>. The <a href="#plan">migration plan</a> lists every step, names
  who does it, and says how to go back when a step fails.
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},q={name:`Several paragraphs in a row`,args:{innerHTML:`<div>
  <p class="cf-paragraph cf-body-text">
    The move to the new organization starts in January. Teams move one at a
    time, and each team chooses its own weekend. During the move, the old
    project keeps running, so customers do not notice it.
  </p>
  <p class="cf-paragraph cf-body-text">
    Before the move, each team checks three things: who owns the project, which
    systems call it, and which data it holds. The platform team helps with the
    first two. Only the team itself can answer the third.
  </p>
  <p class="cf-paragraph cf-body-text">
    After the move, the old project stays for 30 days. Nothing writes to it in
    that time. When the team confirms that nothing is missing, the platform team
    deletes it and sends the final cost report.
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ea=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Plain paragraph",
  "args": {
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  Each team runs its workloads in a project of its own. The project holds the\\n  resources, the service accounts, and the budget of the team, so the cost of\\n  one team never hides in the bill of another. The platform team reviews the\\n  list of projects every quarter. It closes a project when nobody has used it\\n  for 90 days and its owner agrees.\\n</p>"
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
  "name": "With a link, code and strong text",
  "args": {
    "innerHTML": "<p class=\\"cf-paragraph cf-body-text\\">\\n  <strong>Batch processing now finishes 40 percent faster</strong> than on the\\n  old cluster. The gain comes from smaller machines that start only when work is\\n  waiting. To see which jobs ran last night, use <code>gcloud batch jobs\\n  list</code>. The <a href=\\"#plan\\">migration plan</a> lists every step, names\\n  who does it, and says how to go back when a step fails.\\n</p>"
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
  "name": "Several paragraphs in a row",
  "args": {
    "innerHTML": "<div>\\n  <p class=\\"cf-paragraph cf-body-text\\">\\n    The move to the new organization starts in January. Teams move one at a\\n    time, and each team chooses its own weekend. During the move, the old\\n    project keeps running, so customers do not notice it.\\n  </p>\\n  <p class=\\"cf-paragraph cf-body-text\\">\\n    Before the move, each team checks three things: who owns the project, which\\n    systems call it, and which data it holds. The platform team helps with the\\n    first two. Only the team itself can answer the third.\\n  </p>\\n  <p class=\\"cf-paragraph cf-body-text\\">\\n    After the move, the old project stays for 30 days. Nothing writes to it in\\n    that time. When the team confirms that nothing is missing, the platform team\\n    deletes it and sends the final cost report.\\n  </p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var na=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>ia,default:()=>ra}),ra,J,Y,X,ia;function aa(){return(aa=e((()=>{n(),ra={render:r,id:`components-content-plain-text`,title:`Components/Content/Plain text: cf-plain-text`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},bordered:{control:`boolean`,name:`bordered`,description:`Draws a border around the text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The name of the text for a screen reader, such as "Log of the last build". Give one to text that can scroll.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},wrap:{control:`boolean`,name:`wrap`,description:`Breaks a line that does not fit, in place of scrolling it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-plain-text slot ":{name:`default`,description:`The text. The element draws it, so markup between the tags is not shown.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"Plain text keeps the spaces and line breaks of the text between its tags, in the plain font of the brand, where every character is equally wide. It takes away the indent that the page gives the text. A line that does not fit scrolls sideways, and a keyboard user can reach the text to scroll it. With `wrap`, a long line goes on in the next one instead.\n\n`<cf-plain-text>`"}},confection:{title:`Plain text`,guidance:`## When to use

- Show text whose spaces and line breaks carry meaning: a log, the output of a command, a table made of characters, a poem.
- Show a message exactly as a person typed it, such as the text of an email or a support request.

## When not to use

- The text is code, or a command to copy: use [\`code-block\`](?path=/docs/components-content-code-block--docs).
- The text is a short term inside a sentence: use [\`inline-code\`](?path=/docs/components-content-inline-code--docs).
- The spaces and line breaks do not matter: use [\`paragraph\`](?path=/docs/components-content-paragraph--docs).
- The rows and columns are data of your own: use [\`table\`](?path=/docs/components-data-display-table--docs), which a screen reader can read by row and column.

## Content rules

1. Set \`wrap\` for text that people wrote, such as a message. Leave it out for columns and logs, which lose their alignment when a line wraps.
2. Give text that can scroll a \`label\` that says what it is: "Log of the last backup".
3. Set \`bordered\` where the text needs a clear start and end, such as a quoted message between paragraphs.

## Accessibility

- 1.4.10 Reflow: the text scrolls inside itself, so the page does not scroll in 2 directions. With \`wrap\` nothing scrolls sideways.
- 2.1.1 Keyboard: text that scrolls takes the focus, so the arrow keys can scroll it. Text that fits is not a stop of the Tab key.
- 2.4.7 Focus visible: the focus ring lies around the text.
- 4.1.2 Name, role, value: \`label\` names the text, which is then a region.
- ARIA pattern: none.

## Related items

- [\`code-block\`](?path=/docs/components-content-code-block--docs): code, with a copy button, a file name and colors.
- [\`inline-code\`](?path=/docs/components-content-inline-code--docs): a literal inside a sentence.
- [\`table\`](?path=/docs/components-data-display-table--docs): data in rows and columns.`,components:{"cf-plain-text":{attributes:{bordered:`bordered`,label:`label`,wrap:`wrap`},defaults:{bordered:!1,label:``,wrap:!1}}},events:[]}}},J={name:`A table made of characters`,args:{bordered:!1,label:`Storage by region`,wrap:!1,innerHTML:`Region Used Free --------- ------ ------ central-1 412 GB 88 GB east-1 96 GB 404
GB west-1 7 GB 493 GB`},parameters:{confection:{tag:`cf-plain-text`}}},Y={name:`A log with a border, in lines that scroll`,args:{bordered:!0,label:`Log of the last backup`,wrap:!1,innerHTML:`02:00:01 start nightly backup of storefront-prod to the storage bucket
backup-central-1, 3 databases, 412 GB 02:14:37 copy orders 211 GB done 02:21:09
copy customers 98 GB done 02:27:52 finish no errors`},parameters:{confection:{tag:`cf-plain-text`}}},X={name:`A message whose long lines wrap`,args:{bordered:!0,label:``,wrap:!0,innerHTML:`Hello Sam, the delivery for order 20418 arrives on Tuesday between 9 and 11.
Please keep the loading dock free, because the truck is 12 meters long and
cannot turn in the yard. - 4 pallets - 1 crate, fragile Thank you`},parameters:{confection:{tag:`cf-plain-text`}}},ia=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "A table made of characters",
  "args": {
    "bordered": false,
    "label": "Storage by region",
    "wrap": false,
    "innerHTML": "Region Used Free --------- ------ ------ central-1 412 GB 88 GB east-1 96 GB 404\\nGB west-1 7 GB 493 GB"
  },
  "parameters": {
    "confection": {
      "tag": "cf-plain-text"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "A log with a border, in lines that scroll",
  "args": {
    "bordered": true,
    "label": "Log of the last backup",
    "wrap": false,
    "innerHTML": "02:00:01 start nightly backup of storefront-prod to the storage bucket\\nbackup-central-1, 3 databases, 412 GB 02:14:37 copy orders 211 GB done 02:21:09\\ncopy customers 98 GB done 02:27:52 finish no errors"
  },
  "parameters": {
    "confection": {
      "tag": "cf-plain-text"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "A message whose long lines wrap",
  "args": {
    "bordered": true,
    "label": "",
    "wrap": true,
    "innerHTML": "Hello Sam, the delivery for order 20418 arrives on Tuesday between 9 and 11.\\nPlease keep the loading dock free, because the truck is 12 meters long and\\ncannot turn in the yard. - 4 pallets - 1 crate, fragile Thank you"
  },
  "parameters": {
    "confection": {
      "tag": "cf-plain-text"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var oa=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ca,default:()=>sa}),sa,Z,Q,$,ca;function la(){return(la=e((()=>{n(),sa={render:r,id:`components-content-process-list`,title:`Components/Content/Process list: cf-process-list cf-process-list-step`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},compact:{control:`boolean`,name:`compact`,description:`Draws the item with less space.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},current:{control:`number`,name:`current`,description:`The number of the current step, counted from 1. 0 marks none.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},steps:{control:`object`,name:`steps`,description:`The steps to show, as a list. Steps with plain text detail, drawn before the steps between the tags.`,table:{category:`Settings`,type:{summary:`ProcessListStep[]`,detail:`export interface ProcessListStep {
  readonly heading: string;
  readonly detail?: string;
}`},defaultValue:{summary:`[]`}}},"cf-process-list slot ":{name:`default`,description:"The steps: `cf-process-list-step` elements.",control:!1,table:{category:`Slots`}},"cf-process-list-step heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-process-list-step`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-process-list-step slot ":{name:`default`,description:`The detail of the step: what to do and what to expect.`,control:!1,table:{category:`Slots of cf-process-list-step`}}},parameters:{docs:{description:{component:"A process list shows the steps of a procedure in order. Each step is a `cf-process-list-step` between the tags, with its title as the `heading` attribute and its detail as the content. A list of steps with plain text detail can also be set with the `steps` property. The `current` attribute marks one step as the current step.\n\n`<cf-process-list>` `<cf-process-list-step>`"}},confection:{title:`Process list`,guidance:`## When to use

- Explain a task that has 3 to 8 steps that the reader does in order, such as requesting a project.
- Show the stages of a service, with a title and a short detail for each.

## When not to use

- The steps are short sentences with no title or detail: use [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs).
- The reader moves through the steps in a form: use [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs).
- The items have no order: use [\`unordered-list\`](?path=/docs/components-content-unordered-list--docs).

## Content rules

1. Start each title with a verb: "Request a project", "Review the access mapping".
2. State who does the step when it is not the reader: "The team sets up the project".
3. Give a time when it is known: "within 2 business days".
4. Use 3 to 8 steps. Split a longer process into stages.
5. Do not number the titles in the text. The list numbers them.

## Accessibility

- 1.3.1 Info and relationships: the markup is an \`ol\`, and \`role="list"\` keeps the list semantics when the list style is removed. Each title is a real heading. The \`heading-level\` setting (1 to 6, default 3) gives it the level that fits the page outline. The visible number has an empty text alternative, so a screen reader announces the position once.
- 1.4.1 Use of color: the current step is also named by hidden text and \`aria-current="step"\`.
- 1.4.3 Contrast (minimum): the number, title, and detail meet 4.5:1 in both modes.
- 1.4.11 Non-text contrast: the circle border meets 3:1.
- ARIA pattern: none beyond \`aria-current="step"\`.

## Related items

- [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs): plain numbered text.
- [\`heading\`](?path=/docs/components-content-heading--docs): the text style of the title.
- [\`paragraph\`](?path=/docs/components-content-paragraph--docs): the text in \`detail\`.`,components:{"cf-process-list":{attributes:{compact:`compact`,current:`current`,headingLevel:`heading-level`},defaults:{compact:!1,current:0,headingLevel:3,steps:[]}},"cf-process-list-step":{attributes:{heading:`heading`},defaults:{heading:``}}},events:[]}}},Z={name:`Steps with detail`,args:{compact:!1,current:0,headingLevel:3,steps:[],innerHTML:`<cf-process-list-step heading="Request access">Send the form to the Records team.</cf-process-list-step>
<cf-process-list-step heading="Review">The team replies within two days.</cf-process-list-step>
<cf-process-list-step heading="Start work">You receive a project and a budget.</cf-process-list-step>`},parameters:{confection:{tag:`cf-process-list`}}},Q={name:`Current step`,args:{compact:!1,current:2,headingLevel:3,steps:[],innerHTML:`<cf-process-list-step heading="Request access">Send the form to the Records team.</cf-process-list-step>
<cf-process-list-step heading="Review">The team replies within two days.</cf-process-list-step>
<cf-process-list-step heading="Start work">You receive a project and a budget.</cf-process-list-step>`},parameters:{confection:{tag:`cf-process-list`}}},$={name:`Compact, steps as a setting`,args:{compact:!0,current:0,headingLevel:3,steps:[{heading:`Plan`,detail:`Agree the scope.`},{heading:`Apply`},{heading:`Verify`,detail:`Check the results.`}],innerHTML:``},parameters:{confection:{tag:`cf-process-list`}}},ca=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Steps with detail",
  "args": {
    "compact": false,
    "current": 0,
    "headingLevel": 3,
    "steps": [],
    "innerHTML": "<cf-process-list-step heading=\\"Request access\\">Send the form to the Records team.</cf-process-list-step>\\n<cf-process-list-step heading=\\"Review\\">The team replies within two days.</cf-process-list-step>\\n<cf-process-list-step heading=\\"Start work\\">You receive a project and a budget.</cf-process-list-step>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-process-list"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Current step",
  "args": {
    "compact": false,
    "current": 2,
    "headingLevel": 3,
    "steps": [],
    "innerHTML": "<cf-process-list-step heading=\\"Request access\\">Send the form to the Records team.</cf-process-list-step>\\n<cf-process-list-step heading=\\"Review\\">The team replies within two days.</cf-process-list-step>\\n<cf-process-list-step heading=\\"Start work\\">You receive a project and a budget.</cf-process-list-step>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-process-list"
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "Compact, steps as a setting",
  "args": {
    "compact": true,
    "current": 0,
    "headingLevel": 3,
    "steps": [
      {
        "heading": "Plan",
        "detail": "Agree the scope."
      },
      {
        "heading": "Apply"
      },
      {
        "heading": "Verify",
        "detail": "Check the results."
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-process-list"
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}var ua=t({Sample1:()=>eo,Sample2:()=>to,Sample3:()=>no,__namedExportsOrder:()=>ro,default:()=>da}),da,eo,to,no,ro;function io(){return(io=e((()=>{n(),da={render:r,id:`components-content-pull-quote`,title:`Components/Content/Pull quote: cf-pull-quote`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},centered:{control:`boolean`,name:`centered`,description:`Centers the quote.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},detail:{control:`text`,name:`detail`,description:`The role or organization of the person, after the name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`Who said it.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-pull-quote slot ":{name:`default`,description:`The excerpt, 25 words or fewer, which also appears in the page text.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A pull quote repeats a short excerpt of the page text in large type, to draw the eye. The excerpt is the content between the tags. The name and the detail are attributes. The quote repeats text that is already on the page, so assistive technology skips it.

\`<cf-pull-quote>\``}},confection:{title:`Pull quote`,guidance:`## When to use

- Highlight one sentence from a long report or article.
- Break up a long page with one strong statement and its speaker.

## When not to use

- The quote appears nowhere else on the page: use [\`block-quote\`](?path=/docs/components-content-block-quote--docs).
- The statement is the main finding of a report: use [\`callout\`](?path=/docs/components-callouts-callout--docs) with the type \`insight\`.
- The page is short, or the excerpt is longer than 25 words.

## Content rules

1. The excerpt is a sentence from the page, with no change in meaning. It is 25 words or fewer.
2. Do not add quotation marks. The block draws both, in the language of the page.
3. Name the speaker with a role when the excerpt is a spoken statement.
4. Use no more than 1 pull quote for each 800 words of text.
5. Place it between paragraphs, never as the first element of a page.

## Accessibility

- 1.3.1 Info and relationships: the excerpt repeats page text, so the block is hidden from assistive technology with \`aria-hidden="true"\`. The full text is in the page body.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the page surface in both modes. The quotation marks are decoration.
- 1.4.4 Resize text: the type scales with the user's text size.
- ARIA pattern: none. Do not put a link inside a hidden pull quote.

## Related items

- [\`block-quote\`](?path=/docs/components-content-block-quote--docs): a quotation that appears once.
- [\`callout\`](?path=/docs/components-callouts-callout--docs): its type \`insight\` holds the main finding of a report.
- [\`heading\`](?path=/docs/components-content-heading--docs): the text style source of the type.`,components:{"cf-pull-quote":{attributes:{centered:`centered`,detail:`detail`,name:`name`},defaults:{centered:!1,detail:``,name:``}}},events:[]}}},eo={name:`With name and role`,args:{centered:!1,detail:`Operations lead`,name:`Dana Whitfield`,innerHTML:`The move took one weekend and no customer noticed.`},parameters:{confection:{tag:`cf-pull-quote`}}},to={name:`Centered`,args:{centered:!0,detail:``,name:`Records team`,innerHTML:`Every project now has an owner.`},parameters:{confection:{tag:`cf-pull-quote`}}},no={name:`Without attribution`,args:{centered:!1,detail:``,name:``,innerHTML:`Batch processing finishes 40 percent faster.`},parameters:{confection:{tag:`cf-pull-quote`}}},ro=[`Sample1`,`Sample2`,`Sample3`],eo.parameters={...eo.parameters,docs:{...eo.parameters?.docs,source:{originalSource:`{
  "name": "With name and role",
  "args": {
    "centered": false,
    "detail": "Operations lead",
    "name": "Dana Whitfield",
    "innerHTML": "The move took one weekend and no customer noticed."
  },
  "parameters": {
    "confection": {
      "tag": "cf-pull-quote"
    }
  }
}`,...eo.parameters?.docs?.source}}},to.parameters={...to.parameters,docs:{...to.parameters?.docs,source:{originalSource:`{
  "name": "Centered",
  "args": {
    "centered": true,
    "detail": "",
    "name": "Records team",
    "innerHTML": "Every project now has an owner."
  },
  "parameters": {
    "confection": {
      "tag": "cf-pull-quote"
    }
  }
}`,...to.parameters?.docs?.source}}},no.parameters={...no.parameters,docs:{...no.parameters?.docs,source:{originalSource:`{
  "name": "Without attribution",
  "args": {
    "centered": false,
    "detail": "",
    "name": "",
    "innerHTML": "Batch processing finishes 40 percent faster."
  },
  "parameters": {
    "confection": {
      "tag": "cf-pull-quote"
    }
  }
}`,...no.parameters?.docs?.source}}}})))()}var ao=t({Sample1:()=>so,Sample2:()=>co,Sample3:()=>lo,__namedExportsOrder:()=>uo,default:()=>oo}),oo,so,co,lo,uo;function es(){return(es=e((()=>{n(),oo={render:r,id:`components-content-section`,title:`Components/Content/Section: cf-section`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The text of the heading. The table of contents and the links to the section show it too.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6. Without it, it is one below the section around it, and 2 for a section that lies in no other.`,table:{category:`Settings`,type:{summary:`number`}}},numberLabel:{control:`text`,name:`numberLabel`,description:`A word before the number, as in "Appendix A".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},numbering:{control:`select`,options:[`numbers`,`letters`,`roman`,`none`],name:`numbering`,description:`How the section is numbered. Without it, it has numbers, or nothing when the section around it has no number.`,table:{category:`Settings`,type:{summary:`'numbers' | 'letters' | 'roman' | 'none'`}}},ruled:{control:`boolean`,name:`ruled`,description:`Draws a line below the heading.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},start:{control:`number`,name:`start`,description:`The number of this section, for a page that continues another one. The next sections count on from it.`,table:{category:`Settings`,type:{summary:`number`}}},"cf-section slot ":{name:`default`,description:`The content of the section, and the sections in it.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A section is a heading with any content below it. Sections lie in sections, and they number themselves over the whole page: 1, 1.1, 1.2, 2. A section that is added, moved or removed changes the numbers of the others, of the links to them ([`cf-link`](?path=/docs/components-actions-link--docs) with `section-text`) and of the [`cf-table-of-contents`](?path=/docs/components-content-table-of-contents--docs). The heading is a real heading element, one level below the heading of the section around it. A section without an `id` takes one from its heading. Each style of `numbering` counts by itself, so sections with letters after sections with numbers start at A: the appendices of a report.\n\n`<cf-section>`"}},confection:{title:`Section`,guidance:`## When to use

- Divide a long text, such as a report, a policy or a guide, into parts with headings.
- Number those parts, so that other text can cite them: "see section 4.2". The numbers follow by themselves when a section is added, moved or removed.
- Add appendices to a report: sections with \`numbering="letters"\` and \`number-label="Appendix"\`.
- Give a page headings at the right level without counting them. A section in a section has a heading one level lower.

## When not to use

- The steps of a task: use [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs) or [\`process-list\`](?path=/docs/components-content-process-list--docs).
- Numbered clauses that are single sentences: use [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs) with lists in it.
- Parts that the reader opens one at a time: use [\`accordion\`](?path=/docs/components-data-display-accordion--docs).
- One heading with its own size and level: use [\`heading\`](?path=/docs/components-content-heading--docs).
- A group of content with a border: use [\`card\`](?path=/docs/components-cards-card--docs).

## Content rules

1. The heading names the finding when there is one: "Cloud spend rose 8 percent in the third quarter of 2026". It names the topic when there is none: "Spend by account".
2. Use at most 3 levels. Divide the text differently when it needs a fourth.
3. Do not write a number in the heading. The section writes it.
4. Cite a section with a link that shows its number: \`<cf-link href="#label-values" section-text="number">section</cf-link>\`. A number typed by hand is wrong after the next change.
5. Give a section that other text cites its own \`id\`. An \`id\` made from the heading changes when the heading is written differently.
6. Use letters for appendices and numbers for the body. Use \`numbering="none"\` for a part before the first section, such as a summary.
7. Set \`start\` only on the first section of a page that continues another page.
8. Put text in a [\`paragraph\`](?path=/docs/components-content-paragraph--docs) or another element. The content of a section has equal space between its elements.

## Accessibility

- 1.3.1 Info and relationships and 2.4.6 Headings and labels: the heading is a real heading element. Its level follows the sections around it, so no level is skipped. Set \`heading-level\` on the outer section when the page needs another first level.
- 2.4.10 Section headings: each part of the text has a heading that a screen reader can list.
- 1.4.3 Contrast (minimum): the number and the heading meet 4.5:1 on the surfaces of the page in both modes.
- The number is part of the text of the heading, so a screen reader says it.
- The section has no landmark role: a page with many sections would have too many landmarks.
- ARIA pattern: none.

## Related items

- [\`table-of-contents\`](?path=/docs/components-content-table-of-contents--docs): lists the sections of the page with their numbers.
- [\`link\`](?path=/docs/components-actions-link--docs): with \`section-text\` it shows the number or the heading of a section.
- [\`heading\`](?path=/docs/components-content-heading--docs): a heading alone.
- [\`document-page\`](?path=/docs/components-document-document-page--docs): the sheet of paper that sections of a printed document lie on.`,components:{"cf-section":{attributes:{heading:`heading`,headingLevel:`heading-level`,numberLabel:`number-label`,numbering:`numbering`,ruled:`ruled`,start:`start`},defaults:{heading:``,numberLabel:``,ruled:!1}}},events:[]}}},so={name:`Sections at three levels, with a link that shows a number`,args:{heading:`Requirements`,numberLabel:``,ruled:!1,numbering:`numbers`,start:4,innerHTML:`<p class="cf-paragraph">
  These rules apply to every project created on or after November 16, 2026.
</p>
<cf-section heading="Labels">
  <p class="cf-paragraph">
    Every project must have the labels department, workload, environment and
    cost center. The values are in
    <cf-link href="#label-values" section-text="number">section</cf-link>.
  </p>
  <cf-section heading="Projects without a cost center">
    <p class="cf-paragraph">
      A project without a cost center is paid by the department that asked for
      it.
    </p>
  </cf-section>
</cf-section>
<cf-section id="label-values" heading="Label values">
  <p class="cf-paragraph">
    The platform team publishes the values that each label may have.
  </p>
</cf-section>`},parameters:{confection:{tag:`cf-section`}}},co={name:`A report with a summary, a section and two appendices`,args:{innerHTML:`<cf-section heading="Summary" numbering="none">
  <p class="cf-paragraph">
    Spend rose 8.0 percent in the third quarter of 2026.
    <cf-link href="#cost-by-project" section-text="number"></cf-link>
    lists the cost of each project.
  </p>
</cf-section>
<cf-section heading="Spend by department" start="1">
  <p class="cf-paragraph">The Parks department spent the most: $412,300.</p>
</cf-section>
<cf-section
  id="cost-by-project"
  heading="Cost by project"
  numbering="letters"
  number-label="Appendix"
  start="1"
>
  <p class="cf-paragraph">Sorted by cost, highest first.</p>
</cf-section>
<cf-section
  heading="How shared costs are split"
  numbering="letters"
  number-label="Appendix"
>
  <p class="cf-paragraph">Each department pays the share of traffic it sent.</p>
</cf-section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},lo={name:`Roman numerals, with a line below the heading`,args:{innerHTML:`<cf-section
  heading="Shared network costs follow the traffic of each department"
  numbering="roman"
  start="1"
  ruled
>
  <p class="cf-lead-paragraph">
    The shared network cost $76,900 in the third quarter of 2026.
  </p>
  <ul class="cf-unordered-list">
    <li>
      The Parks department sent 41 percent of the traffic and paid $31,500.
    </li>
    <li>The Transit agency sent 27 percent and paid $20,800.</li>
  </ul>
  <p class="cf-caption-text">Source: Billing export, read October 2, 2026.</p>
</cf-section>
<cf-section heading="Forecast for 2027" numbering="roman" ruled>
  <p class="cf-paragraph">
    Traffic grows by 6 percent a year at the present pace.
  </p>
</cf-section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},uo=[`Sample1`,`Sample2`,`Sample3`],so.parameters={...so.parameters,docs:{...so.parameters?.docs,source:{originalSource:`{
  "name": "Sections at three levels, with a link that shows a number",
  "args": {
    "heading": "Requirements",
    "numberLabel": "",
    "ruled": false,
    "numbering": "numbers",
    "start": 4,
    "innerHTML": "<p class=\\"cf-paragraph\\">\\n  These rules apply to every project created on or after November 16, 2026.\\n</p>\\n<cf-section heading=\\"Labels\\">\\n  <p class=\\"cf-paragraph\\">\\n    Every project must have the labels department, workload, environment and\\n    cost center. The values are in\\n    <cf-link href=\\"#label-values\\" section-text=\\"number\\">section</cf-link>.\\n  </p>\\n  <cf-section heading=\\"Projects without a cost center\\">\\n    <p class=\\"cf-paragraph\\">\\n      A project without a cost center is paid by the department that asked for\\n      it.\\n    </p>\\n  </cf-section>\\n</cf-section>\\n<cf-section id=\\"label-values\\" heading=\\"Label values\\">\\n  <p class=\\"cf-paragraph\\">\\n    The platform team publishes the values that each label may have.\\n  </p>\\n</cf-section>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-section"
    }
  }
}`,...so.parameters?.docs?.source}}},co.parameters={...co.parameters,docs:{...co.parameters?.docs,source:{originalSource:`{
  "name": "A report with a summary, a section and two appendices",
  "args": {
    "innerHTML": "<cf-section heading=\\"Summary\\" numbering=\\"none\\">\\n  <p class=\\"cf-paragraph\\">\\n    Spend rose 8.0 percent in the third quarter of 2026.\\n    <cf-link href=\\"#cost-by-project\\" section-text=\\"number\\"></cf-link>\\n    lists the cost of each project.\\n  </p>\\n</cf-section>\\n<cf-section heading=\\"Spend by department\\" start=\\"1\\">\\n  <p class=\\"cf-paragraph\\">The Parks department spent the most: $412,300.</p>\\n</cf-section>\\n<cf-section\\n  id=\\"cost-by-project\\"\\n  heading=\\"Cost by project\\"\\n  numbering=\\"letters\\"\\n  number-label=\\"Appendix\\"\\n  start=\\"1\\"\\n>\\n  <p class=\\"cf-paragraph\\">Sorted by cost, highest first.</p>\\n</cf-section>\\n<cf-section\\n  heading=\\"How shared costs are split\\"\\n  numbering=\\"letters\\"\\n  number-label=\\"Appendix\\"\\n>\\n  <p class=\\"cf-paragraph\\">Each department pays the share of traffic it sent.</p>\\n</cf-section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...co.parameters?.docs?.source}}},lo.parameters={...lo.parameters,docs:{...lo.parameters?.docs,source:{originalSource:`{
  "name": "Roman numerals, with a line below the heading",
  "args": {
    "innerHTML": "<cf-section\\n  heading=\\"Shared network costs follow the traffic of each department\\"\\n  numbering=\\"roman\\"\\n  start=\\"1\\"\\n  ruled\\n>\\n  <p class=\\"cf-lead-paragraph\\">\\n    The shared network cost $76,900 in the third quarter of 2026.\\n  </p>\\n  <ul class=\\"cf-unordered-list\\">\\n    <li>\\n      The Parks department sent 41 percent of the traffic and paid $31,500.\\n    </li>\\n    <li>The Transit agency sent 27 percent and paid $20,800.</li>\\n  </ul>\\n  <p class=\\"cf-caption-text\\">Source: Billing export, read October 2, 2026.</p>\\n</cf-section>\\n<cf-section heading=\\"Forecast for 2027\\" numbering=\\"roman\\" ruled>\\n  <p class=\\"cf-paragraph\\">\\n    Traffic grows by 6 percent a year at the present pace.\\n  </p>\\n</cf-section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...lo.parameters?.docs?.source}}}})))()}var ts=t({Sample1:()=>rs,Sample2:()=>is,Sample3:()=>as,__namedExportsOrder:()=>os,default:()=>ns}),ns,rs,is,as,os;function ss(){return(ss=e((()=>{n(),ns={render:r,id:`components-content-table-of-contents`,title:`Components/Content/Table of contents: cf-table-of-contents`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},depth:{control:`number`,name:`depth`,description:`How many levels of sections it lists.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},for:{control:`text`,name:`for`,description:`The id of the element whose sections it lists. Without it, it lists all sections of the page.`,table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:'The text of the heading. Without it, the text `contents` of the language of the page: "Contents" in English.',table:{category:`Settings`,type:{summary:`string`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},pages:{control:`boolean`,name:`pages`,description:`Shows the number of the sheet of paper on which each section starts.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}}},parameters:{docs:{description:{component:"A table of contents lists the sections of the page ([`cf-section`](?path=/docs/components-content-section--docs)) with their numbers, in their order, and links to them. It follows when a section is added, moved, renamed or removed. With `pages` it shows the sheet of paper ([`document-page`](?path=/docs/components-document-document-page--docs)) on which each section starts; the first sheet of the page is 1.\n\n`<cf-table-of-contents>`"}},confection:{title:`Table of contents`,guidance:'## When to use\n\n- Open a report of more than 12 pages or a policy document of more than 6 pages.\n- List the sections, the appendices, and the list of figures of a guide that readers print or file as a PDF.\n- Give the reader of a long page a list of its sections at the start. Each entry is a link.\n\n## When not to use\n\n- Navigation inside a web application or a site: use [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs) or [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs).\n- The steps of a form: use [`multi-step-form`](?path=/docs/components-page-multi-step-form--docs).\n- A document of 3 pages or fewer: leave the table out.\n- A short list of links to related pages: use [`unordered-list`](?path=/docs/components-content-unordered-list--docs).\n\n## Content rules\n\n1. The entries come from the [`section`](?path=/docs/components-content-section--docs) elements of the page. To change an entry, change the heading of its section.\n2. The heading is the word "Contents", which it has by itself in the language of the page.\n3. List 2 levels. Use `depth="3"` only for a guide that readers search by its smallest parts.\n4. Put the summary first and the appendices last in the document. The list has the same order.\n5. Set `pages` only for a document on [`document-page`](?path=/docs/components-document-document-page--docs) sheets. All the sheets must be in the page, because the number is the position of the sheet. The cover is page 1.\n6. Name the element that holds the sections with `for` when the page has more than one document.\n7. A table on paper whose sections are in another file is written by hand with the classes of this item: `cf-table-of-contents__entry`, `__link`, `__title`, `__leader` and `__page`.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the block is a `nav` element named by its heading with `aria-labelledby`. The entries are an ordered list.\n- 1.4.3 Contrast (minimum): [`color.text.primary`](?path=/story/tokens-colors--all) meets 4.5:1 on [`color.background.surface`](?path=/story/tokens-colors--all) in both modes. The leader is decoration and carries `aria-hidden="true"`.\n- 2.4.5 Multiple ways: the table of contents is one way to find a section, next to the bookmarks of the PDF.\n- 2.5.8 Target size (minimum): each entry link is 24 px tall.\n- 1.4.4 Resize text: long titles wrap at 200 percent text and do not overflow.\n- ARIA pattern: none.\n\n## Related items\n\n- [`section`](?path=/docs/components-content-section--docs): gives the entries, their numbers and their order.\n- [`in-page-navigation`](?path=/docs/components-navigation-in-page-navigation--docs): a list beside the text that marks the section in view.\n- [`page-number`](?path=/docs/components-document-page-number--docs): the page number as printed in the footer.\n- [`document-page`](?path=/docs/components-document-document-page--docs): the sheet that holds the block on its own page.',components:{"cf-table-of-contents":{attributes:{depth:`depth`,for:`for`,heading:`heading`,headingLevel:`heading-level`,pages:`pages`},defaults:{depth:2,headingLevel:2,pages:!1}}},events:[]}}},rs={name:`Contents of a policy, taken from its sections`,args:{innerHTML:`<div id="toc-policy" class="cf-stack">
  <cf-table-of-contents for="toc-policy"></cf-table-of-contents>
  <cf-section heading="Purpose" start="1">
    <p class="cf-paragraph">
      This standard sets the labels that every project must carry.
    </p>
  </cf-section>
  <cf-section heading="Requirements">
    <cf-section heading="Labels">
      <p class="cf-paragraph">
        Every project must have the labels department, workload and environment.
      </p>
    </cf-section>
    <cf-section heading="Label values">
      <p class="cf-paragraph">
        The platform team publishes the values that each label may have.
      </p>
    </cf-section>
  </cf-section>
  <cf-section heading="Revision history">
    <p class="cf-paragraph">Version 1.0 was approved on November 16, 2026.</p>
  </cf-section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},is={name:`Contents of a printed report, with the page of each section`,args:{innerHTML:`<div id="toc-report" class="cf-document-page__canvas cf-stack">
  <section class="cf-document-page" aria-label="Contents, page 1 of 3">
    <div class="cf-document-page__body">
      <cf-table-of-contents for="toc-report" pages></cf-table-of-contents>
    </div>
  </section>
  <section class="cf-document-page" aria-label="Report, page 2 of 3">
    <div class="cf-document-page__body">
      <cf-section heading="Executive summary" numbering="none">
        <p class="cf-paragraph">
          Spend rose 8.0 percent in the third quarter of 2026.
        </p>
      </cf-section>
      <cf-section heading="Spend by department" start="1">
        <cf-section heading="Parks department">
          <p class="cf-paragraph">The Parks department spent $412,300.</p>
        </cf-section>
        <cf-section heading="Transit agency">
          <p class="cf-paragraph">The Transit agency spent $318,900.</p>
        </cf-section>
      </cf-section>
    </div>
  </section>
  <section class="cf-document-page" aria-label="Appendix, page 3 of 3">
    <div class="cf-document-page__body">
      <cf-section
        heading="Cost by project"
        numbering="letters"
        number-label="Appendix"
        start="1"
      >
        <p class="cf-paragraph">Sorted by cost, highest first.</p>
      </cf-section>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},as={name:`Three levels, under another heading`,args:{innerHTML:`<div id="toc-guide" class="cf-stack">
  <cf-table-of-contents for="toc-guide" heading="In this guide" depth="3"></cf-table-of-contents>
  <cf-section heading="Request a project" start="1">
    <cf-section heading="Before you start">
      <cf-section heading="Your cost center">
        <p class="cf-paragraph">
          Ask the budget office for the number of your cost center.
        </p>
      </cf-section>
      <cf-section heading="Your groups">
        <p class="cf-paragraph">
          Name one group of owners and one group of readers.
        </p>
      </cf-section>
    </cf-section>
    <cf-section heading="Send the request">
      <p class="cf-paragraph">
        The platform team answers within 2 business days.
      </p>
    </cf-section>
  </cf-section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},os=[`Sample1`,`Sample2`,`Sample3`],rs.parameters={...rs.parameters,docs:{...rs.parameters?.docs,source:{originalSource:`{
  "name": "Contents of a policy, taken from its sections",
  "args": {
    "innerHTML": "<div id=\\"toc-policy\\" class=\\"cf-stack\\">\\n  <cf-table-of-contents for=\\"toc-policy\\"></cf-table-of-contents>\\n  <cf-section heading=\\"Purpose\\" start=\\"1\\">\\n    <p class=\\"cf-paragraph\\">\\n      This standard sets the labels that every project must carry.\\n    </p>\\n  </cf-section>\\n  <cf-section heading=\\"Requirements\\">\\n    <cf-section heading=\\"Labels\\">\\n      <p class=\\"cf-paragraph\\">\\n        Every project must have the labels department, workload and environment.\\n      </p>\\n    </cf-section>\\n    <cf-section heading=\\"Label values\\">\\n      <p class=\\"cf-paragraph\\">\\n        The platform team publishes the values that each label may have.\\n      </p>\\n    </cf-section>\\n  </cf-section>\\n  <cf-section heading=\\"Revision history\\">\\n    <p class=\\"cf-paragraph\\">Version 1.0 was approved on November 16, 2026.</p>\\n  </cf-section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...rs.parameters?.docs?.source}}},is.parameters={...is.parameters,docs:{...is.parameters?.docs,source:{originalSource:`{
  "name": "Contents of a printed report, with the page of each section",
  "args": {
    "innerHTML": "<div id=\\"toc-report\\" class=\\"cf-document-page__canvas cf-stack\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Contents, page 1 of 3\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <cf-table-of-contents for=\\"toc-report\\" pages></cf-table-of-contents>\\n    </div>\\n  </section>\\n  <section class=\\"cf-document-page\\" aria-label=\\"Report, page 2 of 3\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <cf-section heading=\\"Executive summary\\" numbering=\\"none\\">\\n        <p class=\\"cf-paragraph\\">\\n          Spend rose 8.0 percent in the third quarter of 2026.\\n        </p>\\n      </cf-section>\\n      <cf-section heading=\\"Spend by department\\" start=\\"1\\">\\n        <cf-section heading=\\"Parks department\\">\\n          <p class=\\"cf-paragraph\\">The Parks department spent $412,300.</p>\\n        </cf-section>\\n        <cf-section heading=\\"Transit agency\\">\\n          <p class=\\"cf-paragraph\\">The Transit agency spent $318,900.</p>\\n        </cf-section>\\n      </cf-section>\\n    </div>\\n  </section>\\n  <section class=\\"cf-document-page\\" aria-label=\\"Appendix, page 3 of 3\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <cf-section\\n        heading=\\"Cost by project\\"\\n        numbering=\\"letters\\"\\n        number-label=\\"Appendix\\"\\n        start=\\"1\\"\\n      >\\n        <p class=\\"cf-paragraph\\">Sorted by cost, highest first.</p>\\n      </cf-section>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...is.parameters?.docs?.source}}},as.parameters={...as.parameters,docs:{...as.parameters?.docs,source:{originalSource:`{
  "name": "Three levels, under another heading",
  "args": {
    "innerHTML": "<div id=\\"toc-guide\\" class=\\"cf-stack\\">\\n  <cf-table-of-contents for=\\"toc-guide\\" heading=\\"In this guide\\" depth=\\"3\\"></cf-table-of-contents>\\n  <cf-section heading=\\"Request a project\\" start=\\"1\\">\\n    <cf-section heading=\\"Before you start\\">\\n      <cf-section heading=\\"Your cost center\\">\\n        <p class=\\"cf-paragraph\\">\\n          Ask the budget office for the number of your cost center.\\n        </p>\\n      </cf-section>\\n      <cf-section heading=\\"Your groups\\">\\n        <p class=\\"cf-paragraph\\">\\n          Name one group of owners and one group of readers.\\n        </p>\\n      </cf-section>\\n    </cf-section>\\n    <cf-section heading=\\"Send the request\\">\\n      <p class=\\"cf-paragraph\\">\\n        The platform team answers within 2 business days.\\n      </p>\\n    </cf-section>\\n  </cf-section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...as.parameters?.docs?.source}}}})))()}var cs=t({Sample1:()=>us,Sample2:()=>ds,Sample3:()=>ec,__namedExportsOrder:()=>tc,default:()=>ls}),ls,us,ds,ec,tc;function nc(){return(nc=e((()=>{n(),ls={render:r,id:`components-content-unordered-list`,title:`Components/Content/Unordered list: cf-unordered-list`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},markers:{control:`text`,name:`markers`,description:"The marker of each level, split by spaces, for this list and the lists inside it, down to the third level: the name of an icon or a character for a bulleted list, as in `check - +`, and `1`, `a`, `i`, `A` or `I` for an ordered list.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nested:{control:`boolean`,name:`nested`,description:`Marks a list that sits inside another list.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`default`,`plain`,`spaced`],name:`variant`,description:`The look of the list: default, plain, or spaced.`,table:{category:`Settings`,type:{summary:`'default' | 'plain' | 'spaced'`},defaultValue:{summary:`"default"`}}},"cf-unordered-list slot ":{name:`default`,description:"The list items: `li` elements. An item may hold a nested `cf-unordered-list`.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:'An unordered list shows items that have no sequence. The items are the `li` elements between the tags. A nested list is another list with `nested`, bulleted or ordered, placed inside an item. In HTML that a browser reads, write the nested list as `<ul class="cf-unordered-list cf-unordered-list--nested">`: the browser ends an item at the first `li` inside any element that is not a list.\n\n`<cf-unordered-list>`'}},confection:{title:`Unordered list`,guidance:'## When to use\n\n- List 3 or more parallel items, such as the accounts in a program or the requirements for a service.\n- List short facts that a reader scans, such as the checks a pipeline runs.\n\n## When not to use\n\n- Items that happen in order: use [`ordered-list`](?path=/docs/components-content-ordered-list--docs).\n- Steps with a title and detail for each: use [`process-list`](?path=/docs/components-content-process-list--docs).\n- Links to related pages: use [`link-list`](?path=/docs/components-content-link-list--docs).\n- Pairs of labels and values: use [`key-value-list`](?path=/docs/components-content-key-value-list--docs).\n- Two items or fewer: write a sentence in a [`paragraph`](?path=/docs/components-content-paragraph--docs).\n\n## Content rules\n\n1. A list has 3 or more items. Items are in descending order of importance, with the most important first.\n2. Items are parallel: all noun phrases or all sentences.\n3. An item that is a full sentence ends with a period. An item that is a phrase has no final period.\n4. A list is no more than 3 levels deep. A nested list may be of the other kind: steps inside a bullet, or bullets inside a step.\n5. An introductory sentence ending in a colon sits before the list, in a [`paragraph`](?path=/docs/components-content-paragraph--docs).\n6. Without `markers`, the levels have a square, a circle and a dot. Set `markers` when the marker says something, such as `check` for a list of finished work.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: the list is a real `ul` element, and the `li` elements between the tags are its items, so assistive technology announces the item count.\n- The plain variant removes the markers. Some screen readers stop announcing a list with no markers, so the plain variant sets `role="list"` on the `ul` element.\n- 1.4.3 Contrast (minimum) and 1.4.11 Non-text contrast: markers use [`color.text.brand`](?path=/story/tokens-colors--all), which meets 4.5:1 in both modes.\n- An icon as the marker is decoration and is not read aloud. The items stay a list, with their count.\n- ARIA pattern: none.\n\n## Related items\n\n- [`body-text`](?path=/docs/components-text-styles-body-text--docs): the text style of the list.\n- [`ordered-list`](?path=/docs/components-content-ordered-list--docs): the list for items in sequence.\n- [`process-list`](?path=/docs/components-content-process-list--docs): numbered steps with a title and detail.\n- [`link-list`](?path=/docs/components-content-link-list--docs): a list of links to related pages.',components:{"cf-unordered-list":{attributes:{markers:`markers`,nested:`nested`,variant:`variant`},defaults:{markers:``,nested:!1,variant:`default`}}},events:[]}}},us={name:`Default`,args:{markers:``,nested:!1,variant:`default`,innerHTML:`<li>Production</li>
<li>Staging</li>
<li>Test</li>`},parameters:{confection:{tag:`cf-unordered-list`}}},ds={name:`Three levels, with numbers in bullets`,args:{markers:``,nested:!1,variant:`default`,innerHTML:`<li>
  Before the release
  <ol class="cf-ordered-list cf-ordered-list--nested">
    <li>Freeze the code.</li>
    <li>
      Run the full test.
      <ul class="cf-unordered-list cf-unordered-list--nested">
        <li>On the staging system</li>
        <li>With a copy of real data</li>
      </ul>
    </li>
  </ol>
</li>
<li>
  After the release
  <ol class="cf-ordered-list cf-ordered-list--nested">
    <li>Watch the error rate for one hour.</li>
    <li>Tell the support team.</li>
  </ol>
</li>`},parameters:{confection:{tag:`cf-unordered-list`}}},ec={name:`Three levels with their own markers`,args:{markers:`check A +`,nested:!1,variant:`default`,innerHTML:`<li>
  Before the release
  <ol class="cf-ordered-list cf-ordered-list--nested">
    <li>Freeze the code.</li>
    <li>
      Run the full test.
      <ul class="cf-unordered-list cf-unordered-list--nested">
        <li>On the staging system</li>
        <li>With a copy of real data</li>
      </ul>
    </li>
  </ol>
</li>
<li>
  After the release
  <ol class="cf-ordered-list cf-ordered-list--nested">
    <li>Watch the error rate for one hour.</li>
    <li>Tell the support team.</li>
  </ol>
</li>`},parameters:{confection:{tag:`cf-unordered-list`}}},tc=[`Sample1`,`Sample2`,`Sample3`],us.parameters={...us.parameters,docs:{...us.parameters?.docs,source:{originalSource:`{
  "name": "Default",
  "args": {
    "markers": "",
    "nested": false,
    "variant": "default",
    "innerHTML": "<li>Production</li>\\n<li>Staging</li>\\n<li>Test</li>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-unordered-list"
    }
  }
}`,...us.parameters?.docs?.source}}},ds.parameters={...ds.parameters,docs:{...ds.parameters?.docs,source:{originalSource:`{
  "name": "Three levels, with numbers in bullets",
  "args": {
    "markers": "",
    "nested": false,
    "variant": "default",
    "innerHTML": "<li>\\n  Before the release\\n  <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n    <li>Freeze the code.</li>\\n    <li>\\n      Run the full test.\\n      <ul class=\\"cf-unordered-list cf-unordered-list--nested\\">\\n        <li>On the staging system</li>\\n        <li>With a copy of real data</li>\\n      </ul>\\n    </li>\\n  </ol>\\n</li>\\n<li>\\n  After the release\\n  <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n    <li>Watch the error rate for one hour.</li>\\n    <li>Tell the support team.</li>\\n  </ol>\\n</li>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-unordered-list"
    }
  }
}`,...ds.parameters?.docs?.source}}},ec.parameters={...ec.parameters,docs:{...ec.parameters?.docs,source:{originalSource:`{
  "name": "Three levels with their own markers",
  "args": {
    "markers": "check A +",
    "nested": false,
    "variant": "default",
    "innerHTML": "<li>\\n  Before the release\\n  <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n    <li>Freeze the code.</li>\\n    <li>\\n      Run the full test.\\n      <ul class=\\"cf-unordered-list cf-unordered-list--nested\\">\\n        <li>On the staging system</li>\\n        <li>With a copy of real data</li>\\n      </ul>\\n    </li>\\n  </ol>\\n</li>\\n<li>\\n  After the release\\n  <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n    <li>Watch the error rate for one hour.</li>\\n    <li>Tell the support team.</li>\\n  </ol>\\n</li>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-unordered-list"
    }
  }
}`,...ec.parameters?.docs?.source}}}})))()}var rc=t({Sample1:()=>ac,Sample2:()=>oc,Sample3:()=>sc,__namedExportsOrder:()=>cc,default:()=>ic}),ic,ac,oc,sc,cc;function lc(){return(lc=e((()=>{n(),ic={render:r,id:`components-content-visually-hidden-text`,title:`Components/Content/Visually hidden text`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`Visually hidden text is words that a screen reader says and the screen does not show. Use it where people who see the page get the meaning from its layout or from a mark.

\`.cf-visually-hidden-text\``}},confection:{title:`Visually hidden text`,guidance:`## When to use

- Give the text form of a meaning that the screen shows with a mark, such as "Increase of" before a delta.
- Add context that sighted readers get from the layout, such as "for Harbor Supply Company" after a repeated "View details" link.
- Give an email the line that an inbox shows beside its subject: \`cf-visually-hidden-text--inbox\` on the first element of the body. \`renderEmail\` of \`confection/email\` adds this line by itself, from \`preheader\`.

## When not to use

- Text that everyone needs: show it.
- An accessible name for a control that has a visible label: use the label.
- Text that opens and closes: use [\`details\`](?path=/docs/components-data-display-details--docs). Nothing makes hidden text visible.

## Content rules

1. The hidden text reads as part of the visible sentence around it. Include the spaces it needs.
2. The line for the inbox is a sentence of 40 to 90 characters that adds one fact to the subject. It holds no link and nothing private.

## Accessibility

- 1.1.1 Non-text content and 1.4.1 Use of color: supplies the text form of a visual cue.
- An element with this class that takes the focus itself, such as a skip link, is visible while it has the focus.
- With \`--inbox\` a screen reader says the text in the list of messages only, and not in the open email.
- ARIA pattern: none. Do not use \`aria-hidden\` on this element.

## Related items

- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs), [\`delta-indicator\`](?path=/docs/components-data-display-delta-indicator--docs).
- The example "Emails": whole emails, each with its line for the inbox.`,components:{},events:[]}}},ac={name:`Link that names its project`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
  <p class="cf-paragraph cf-body-text">
    storefront-prod: <a href="#storefront">View
    costs<span class="cf-visually-hidden-text"> of storefront-prod</span></a>
  </p>
  <p class="cf-caption-text">
    A screen reader says: "View costs of storefront-prod, link"
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},oc={name:`Meaning of an arrow`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
  <p class="cf-paragraph cf-body-text">
    Costs this month:
    <span aria-hidden="true">&uarr;</span><span class="cf-visually-hidden-text">up</span>
    12 percent
  </p>
  <p class="cf-caption-text">
    A screen reader says: "Costs this month: up 12 percent"
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},sc={name:`Button that names what it deletes`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
  <div>
    <cf-button variant="secondary">Delete<span class="cf-visually-hidden-text"> storefront-prod</span></cf-button>
  </div>
  <p class="cf-caption-text">
    A screen reader says: "Delete storefront-prod, button"
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cc=[`Sample1`,`Sample2`,`Sample3`],ac.parameters={...ac.parameters,docs:{...ac.parameters?.docs,source:{originalSource:`{
  "name": "Link that names its project",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--tight\\">\\n  <p class=\\"cf-paragraph cf-body-text\\">\\n    storefront-prod: <a href=\\"#storefront\\">View\\n    costs<span class=\\"cf-visually-hidden-text\\"> of storefront-prod</span></a>\\n  </p>\\n  <p class=\\"cf-caption-text\\">\\n    A screen reader says: \\"View costs of storefront-prod, link\\"\\n  </p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ac.parameters?.docs?.source}}},oc.parameters={...oc.parameters,docs:{...oc.parameters?.docs,source:{originalSource:`{
  "name": "Meaning of an arrow",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--tight\\">\\n  <p class=\\"cf-paragraph cf-body-text\\">\\n    Costs this month:\\n    <span aria-hidden=\\"true\\">&uarr;</span><span class=\\"cf-visually-hidden-text\\">up</span>\\n    12 percent\\n  </p>\\n  <p class=\\"cf-caption-text\\">\\n    A screen reader says: \\"Costs this month: up 12 percent\\"\\n  </p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...oc.parameters?.docs?.source}}},sc.parameters={...sc.parameters,docs:{...sc.parameters?.docs,source:{originalSource:`{
  "name": "Button that names what it deletes",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--tight\\">\\n  <div>\\n    <cf-button variant=\\"secondary\\">Delete<span class=\\"cf-visually-hidden-text\\"> storefront-prod</span></cf-button>\\n  </div>\\n  <p class=\\"cf-caption-text\\">\\n    A screen reader says: \\"Delete storefront-prod, button\\"\\n  </p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...sc.parameters?.docs?.source}}}})))()}export{ee as address_block_stories_exports,ie as block_quote_stories_exports,ce as citation_reference_stories_exports,et as code_block_stories_exports,it as divider_stories_exports,ct as figure_and_caption_stories_exports,en as footnote_stories_exports,an as heading_stories_exports,re as init_address_block_stories,se as init_block_quote_stories,de as init_citation_reference_stories,rt as init_code_block_stories,st as init_divider_stories,dt as init_figure_and_caption_stories,rn as init_footnote_stories,cn as init_heading_stories,er as init_inline_code_stories,ir as init_inset_text_stories,cr as init_key_value_list_stories,ei as init_keyboard_key_stories,ai as init_link_list_stories,li as init_ordered_list_stories,ta as init_paragraph_stories,aa as init_plain_text_stories,la as init_process_list_stories,io as init_pull_quote_stories,es as init_section_stories,ss as init_table_of_contents_stories,nc as init_unordered_list_stories,lc as init_visually_hidden_text_stories,ln as inline_code_stories_exports,tr as inset_text_stories_exports,ar as key_value_list_stories_exports,lr as keyboard_key_stories_exports,ti as link_list_stories_exports,oi as ordered_list_stories_exports,ui as paragraph_stories_exports,na as plain_text_stories_exports,oa as process_list_stories_exports,ua as pull_quote_stories_exports,ao as section_stories_exports,ts as table_of_contents_stories_exports,cs as unordered_list_stories_exports,rc as visually_hidden_text_stories_exports};