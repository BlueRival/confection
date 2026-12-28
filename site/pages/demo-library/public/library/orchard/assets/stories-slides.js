import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>ne,default:()=>te}),te,i,a,o,ne;function re(){return(re=e((()=>{n(),te={render:r,title:`Components/Slides/Agenda item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`An agenda item is a numbered row that names one part of a presentation and the time it takes.

\`.cf-agenda-item\``},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- List the 3 to 6 parts of a presentation on an [\`agenda-slide\`](?path=/docs/components-slides-agenda-slide--docs).
- Repeat the agenda before a section, with the current row marked.

## When not to use

- The steps of a procedure: use [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs).
- The sections of a printed document: use [\`table-of-contents\`](?path=/docs/components-document-table-of-contents--docs).
- A step in a form: use [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs).

## Content rules

1. A slide has 3 to 6 rows.
2. The title is the same text as the section slide title that follows.
3. The duration reads "10 min". The durations add up to the length of the meeting.
4. Number the rows 1 to 6.
5. Only one row is current.

## Accessibility

- 1.3.1 Info and relationships: the rows are an ordered list. The current row has \`aria-current="step"\`.
- 1.4.1 Use of color: the current row has the words "Current section", a bar, and a bold title.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all), and [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all), in both modes.
- ARIA pattern: none.

## Related items

- [\`agenda-slide\`](?path=/docs/components-slides-agenda-slide--docs): the layout that places 3 to 6 rows.
- [\`slide-eyebrow\`](?path=/docs/components-slides-slide-eyebrow--docs): repeats the section name.
- [\`ordered-list\`](?path=/docs/components-content-ordered-list--docs): the list the rows sit in.`,components:{},events:[]}}},i={name:`Plain row`,args:{innerHTML:`<ol class="cf-ordered-list cf-ordered-list--plain">
  <li class="cf-agenda-item">
    <span class="cf-agenda-item__number">1</span>
    <div class="cf-agenda-item__body">
      <span class="cf-agenda-item__title">Where cloud adoption stands</span>
    </div>
    <span class="cf-agenda-item__duration">10 min</span>
  </li>
</ol>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},a={name:`Current section`,args:{innerHTML:`<ol class="cf-ordered-list cf-ordered-list--plain">
  <li class="cf-agenda-item" aria-current="step">
    <span class="cf-agenda-item__number">2</span>
    <div class="cf-agenda-item__body">
      <span class="cf-agenda-item__title">The greenfield landing
      zone</span><span class="cf-agenda-item__current-label">Current
      section</span>
    </div>
    <span class="cf-agenda-item__duration">10 min</span>
  </li>
</ol>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},o={name:`Four rows on a brand strip`,args:{innerHTML:`<div class="cf-page-header-block">
  <div class="cf-page-header-block__bar">
    <div class="cf-container">
      <ol class="cf-ordered-list cf-ordered-list--plain">
        <li class="cf-agenda-item cf-agenda-item--on-brand">
          <span class="cf-agenda-item__number">1</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              Where cloud adoption stands
            </span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
        <li class="cf-agenda-item cf-agenda-item--on-brand">
          <span class="cf-agenda-item__number">2</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              The greenfield landing zone
            </span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
        <li class="cf-agenda-item cf-agenda-item--on-brand">
          <span class="cf-agenda-item__number">3</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              Migration plan for the storefront portal
            </span>
          </div>
          <span class="cf-agenda-item__duration">15 min</span>
        </li>
        <li class="cf-agenda-item cf-agenda-item--on-brand">
          <span class="cf-agenda-item__number">4</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">Decisions needed</span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
      </ol>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ne=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Plain row",
  "args": {
    "innerHTML": "<ol class=\\"cf-ordered-list cf-ordered-list--plain\\">\\n  <li class=\\"cf-agenda-item\\">\\n    <span class=\\"cf-agenda-item__number\\">1</span>\\n    <div class=\\"cf-agenda-item__body\\">\\n      <span class=\\"cf-agenda-item__title\\">Where cloud adoption stands</span>\\n    </div>\\n    <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n  </li>\\n</ol>"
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
  "name": "Current section",
  "args": {
    "innerHTML": "<ol class=\\"cf-ordered-list cf-ordered-list--plain\\">\\n  <li class=\\"cf-agenda-item\\" aria-current=\\"step\\">\\n    <span class=\\"cf-agenda-item__number\\">2</span>\\n    <div class=\\"cf-agenda-item__body\\">\\n      <span class=\\"cf-agenda-item__title\\">The greenfield landing\\n      zone</span><span class=\\"cf-agenda-item__current-label\\">Current\\n      section</span>\\n    </div>\\n    <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n  </li>\\n</ol>"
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
  "name": "Four rows on a brand strip",
  "args": {
    "innerHTML": "<div class=\\"cf-page-header-block\\">\\n  <div class=\\"cf-page-header-block__bar\\">\\n    <div class=\\"cf-container\\">\\n      <ol class=\\"cf-ordered-list cf-ordered-list--plain\\">\\n        <li class=\\"cf-agenda-item cf-agenda-item--on-brand\\">\\n          <span class=\\"cf-agenda-item__number\\">1</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              Where cloud adoption stands\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item cf-agenda-item--on-brand\\">\\n          <span class=\\"cf-agenda-item__number\\">2</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              The greenfield landing zone\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item cf-agenda-item--on-brand\\">\\n          <span class=\\"cf-agenda-item__number\\">3</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              Migration plan for the storefront portal\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">15 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item cf-agenda-item--on-brand\\">\\n          <span class=\\"cf-agenda-item__number\\">4</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">Decisions needed</span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n      </ol>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...o.parameters?.docs?.source}}}})))()}var ie=t({Sample1:()=>s,Sample2:()=>c,Sample3:()=>l,__namedExportsOrder:()=>oe,default:()=>ae}),ae,s,c,l,oe;function se(){return(se=e((()=>{n(),ae={render:r,title:`Components/Slides/Agenda slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The agenda slide lists the 3 to 6 parts of a presentation in order, with the time for each, and states what the meeting must decide.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Follow the title slide in any deck of 8 or more slides.
- Return before each section to show the current position when the deck has 4 or more sections and no section slides.

## When not to use

- A deck of fewer than 8 slides: go from the title slide to the first content slide.
- A list of points inside one topic: use [\`content-slide\`](?path=/docs/components-slides-content-slide--docs).
- A schedule with dates over months: use [\`timeline-slide\`](?path=/docs/components-slides-timeline-slide--docs).

## Content rules

1. Item titles are the same text as the section slide titles that follow.
2. Example items: "Where service adoption stands" 10 min; "The greenfield landing zone" 10 min; "Migration plan for the Harbor Supply Company storefront system" 15 min; "Decisions needed" 10 min.
3. The purpose panel reads "Decision needed: approve the 2027 migration budget of $1,250,000."
4. The title is "Agenda". A title that states the purpose is allowed when the deck asks for a decision.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, rows in order, purpose panel, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: the rows are an ordered list. The current row is also marked with the words "Current section".
- 1.4.1 Use of color: the current row is marked with weight and text.
- ARIA pattern: none.

## Related items

- [\`agenda-item\`](?path=/docs/components-slides-agenda-item--docs): the row part.`,components:{},events:[]}}},s={name:`Full width agenda`,args:{innerHTML:`<section class="cf-slide-frame cf-agenda-slide" aria-labelledby="slide-agenda">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="slide-agenda">Agenda</h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-agenda-slide__layout">
      <ol class="cf-agenda-slide__rows">
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">1</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              Where cloud adoption stands
            </span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">2</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              The greenfield landing zone
            </span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">3</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              Migration plan for the storefront portal
            </span>
          </div>
          <span class="cf-agenda-item__duration">15 min</span>
        </li>
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">4</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">Decisions needed</span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
      </ol>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">2</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c={name:`With purpose panel`,args:{innerHTML:`<section
  class="cf-slide-frame cf-agenda-slide"
  aria-labelledby="slide-agenda-2"
>
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="slide-agenda-2">Agenda</h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-agenda-slide__layout cf-agenda-slide__layout--panel">
      <ol class="cf-agenda-slide__rows">
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">1</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              Where cloud adoption stands
            </span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">2</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              The greenfield landing zone
            </span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">3</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              Migration plan for the storefront portal
            </span>
          </div>
          <span class="cf-agenda-item__duration">15 min</span>
        </li>
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">4</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">Decisions needed</span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
      </ol>
      <aside class="cf-agenda-slide__panel" aria-labelledby="agenda-purpose">
        <h3 class="cf-agenda-slide__panel-heading" id="agenda-purpose">
          Decision needed
        </h3>
        <p class="cf-agenda-slide__panel-text">
          Approve the 2027 migration budget of $1,250,000 at the December 3,
          2026 steering committee.
        </p>
      </aside>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">2</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l={name:`Current position`,args:{innerHTML:`<section
  class="cf-slide-frame cf-agenda-slide"
  aria-labelledby="slide-agenda-3"
>
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="slide-agenda-3">Agenda</h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-agenda-slide__layout">
      <ol class="cf-agenda-slide__rows">
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">1</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              Where cloud adoption stands
            </span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
        <li class="cf-agenda-item" aria-current="step">
          <span class="cf-agenda-item__number">2</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">The greenfield landing
            zone</span><span class="cf-agenda-item__current-label">Current
            section</span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">3</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">
              Migration plan for the storefront portal
            </span>
          </div>
          <span class="cf-agenda-item__duration">15 min</span>
        </li>
        <li class="cf-agenda-item">
          <span class="cf-agenda-item__number">4</span>
          <div class="cf-agenda-item__body">
            <span class="cf-agenda-item__title">Decisions needed</span>
          </div>
          <span class="cf-agenda-item__duration">10 min</span>
        </li>
      </ol>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">13</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},oe=[`Sample1`,`Sample2`,`Sample3`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Full width agenda",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame cf-agenda-slide\\" aria-labelledby=\\"slide-agenda\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-agenda\\">Agenda</h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-agenda-slide__layout\\">\\n      <ol class=\\"cf-agenda-slide__rows\\">\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">1</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              Where cloud adoption stands\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">2</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              The greenfield landing zone\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">3</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              Migration plan for the storefront portal\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">15 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">4</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">Decisions needed</span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n      </ol>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">2</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "With purpose panel",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-agenda-slide\\"\\n  aria-labelledby=\\"slide-agenda-2\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-agenda-2\\">Agenda</h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-agenda-slide__layout cf-agenda-slide__layout--panel\\">\\n      <ol class=\\"cf-agenda-slide__rows\\">\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">1</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              Where cloud adoption stands\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">2</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              The greenfield landing zone\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">3</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              Migration plan for the storefront portal\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">15 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">4</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">Decisions needed</span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n      </ol>\\n      <aside class=\\"cf-agenda-slide__panel\\" aria-labelledby=\\"agenda-purpose\\">\\n        <h3 class=\\"cf-agenda-slide__panel-heading\\" id=\\"agenda-purpose\\">\\n          Decision needed\\n        </h3>\\n        <p class=\\"cf-agenda-slide__panel-text\\">\\n          Approve the 2027 migration budget of $1,250,000 at the December 3,\\n          2026 steering committee.\\n        </p>\\n      </aside>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">2</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Current position",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-agenda-slide\\"\\n  aria-labelledby=\\"slide-agenda-3\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-agenda-3\\">Agenda</h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-agenda-slide__layout\\">\\n      <ol class=\\"cf-agenda-slide__rows\\">\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">1</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              Where cloud adoption stands\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item\\" aria-current=\\"step\\">\\n          <span class=\\"cf-agenda-item__number\\">2</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">The greenfield landing\\n            zone</span><span class=\\"cf-agenda-item__current-label\\">Current\\n            section</span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">3</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">\\n              Migration plan for the storefront portal\\n            </span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">15 min</span>\\n        </li>\\n        <li class=\\"cf-agenda-item\\">\\n          <span class=\\"cf-agenda-item__number\\">4</span>\\n          <div class=\\"cf-agenda-item__body\\">\\n            <span class=\\"cf-agenda-item__title\\">Decisions needed</span>\\n          </div>\\n          <span class=\\"cf-agenda-item__duration\\">10 min</span>\\n        </li>\\n      </ol>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">13</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...l.parameters?.docs?.source}}}})))()}var ce=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>ue,default:()=>le}),le,u,d,f,ue;function de(){return(de=e((()=>{n(),le={render:r,title:`Components/Slides/Appendix slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The appendix slide holds supporting detail, such as a full table or a chart data table, after the closing slide and is reached by a direct jump.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Hold the data table behind a chart on a [\`chart-slide\`](?path=/docs/components-slides-chart-slide--docs).
- Hold a full table, a long list, or a detailed diagram that the main slides summarize.

## When not to use

- Content the audience needs to follow the argument: place it in the main slides.
- The takeaways and next steps: use [\`closing-slide\`](?path=/docs/components-slides-closing-slide--docs).
- Content that needs more than 150 words: place it in a written document and link it.

## Content rules

1. The eyebrow reads "Appendix A". The speaker notes of the main slide that refers to it read "Detail: Appendix A".
2. The title names the content: "Data for the production workloads chart".
3. A data table has the same column names as the chart axes and the same units.
4. The source line cites the system and the date: "Source: Service billing export, October 31, 2026".

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is eyebrow, title, body, source line, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 1.4.1 Use of color: no meaning rests on color alone. Status words and shapes accompany any color.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: a table has a header row marked in the file.
- 2.4.5 Multiple ways: the appendix slides are listed in the speaker notes of the closing slide.
- ARIA pattern: none.

## Related items

- [\`closing-slide\`](?path=/docs/components-slides-closing-slide--docs): the slide before the appendix.
- [\`chart-slide\`](?path=/docs/components-slides-chart-slide--docs), [\`table-slide\`](?path=/docs/components-slides-table-slide--docs): the slides the appendix backs.
- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): the detailed diagram.`,components:{},events:[]}}},u={name:`Table appendix`,args:{innerHTML:`<section
  class="cf-slide-frame cf-appendix-slide"
  aria-labelledby="slide-production-workloads-by-month-march-to-o"
>
  <header class="cf-slide-frame__header">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Appendix A</span>
    </p>
    <h2
      class="cf-slide-frame__title"
      id="slide-production-workloads-by-month-march-to-o"
    >
      Production workloads by month, March to October
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div
      class="cf-table__wrapper"
      tabindex="0"
      role="region"
      aria-label="Production workloads by month, March to October"
    >
      <table
        class="cf-table cf-table--stacked cf-table--compact cf-appendix-slide__table"
        role="table"
      >
        <thead class="cf-table__head" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Month, 2026
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-numeric-cell"
              role="columnheader"
            >
              Workloads in production
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-numeric-cell"
              role="columnheader"
            >
              Added in month
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-numeric-cell"
              role="columnheader"
            >
              Business units
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              March
            </th>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Workloads in production"
              role="cell"
            >
              13
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Added in month"
              role="cell"
            >
              4
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Business units"
              role="cell"
            >
              3
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              April
            </th>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Workloads in production"
              role="cell"
            >
              18
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Added in month"
              role="cell"
            >
              5
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Business units"
              role="cell"
            >
              4
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              May
            </th>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Workloads in production"
              role="cell"
            >
              22
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Added in month"
              role="cell"
            >
              4
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Business units"
              role="cell"
            >
              4
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              June
            </th>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Workloads in production"
              role="cell"
            >
              29
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Added in month"
              role="cell"
            >
              7
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Business units"
              role="cell"
            >
              5
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              July
            </th>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Workloads in production"
              role="cell"
            >
              34
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Added in month"
              role="cell"
            >
              5
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Business units"
              role="cell"
            >
              6
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              August
            </th>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Workloads in production"
              role="cell"
            >
              38
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Added in month"
              role="cell"
            >
              4
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Business units"
              role="cell"
            >
              6
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              September
            </th>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Workloads in production"
              role="cell"
            >
              43
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Added in month"
              role="cell"
            >
              5
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Business units"
              role="cell"
            >
              7
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              October
            </th>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Workloads in production"
              role="cell"
            >
              47
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Added in month"
              role="cell"
            >
              4
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Business units"
              role="cell"
            >
              7
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Cloud billing
      export, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">Appendix A</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},d={name:`Glossary list appendix`,args:{innerHTML:`<section
  class="cf-slide-frame cf-appendix-slide"
  aria-labelledby="slide-terms-used-in-this-briefing"
>
  <header class="cf-slide-frame__header">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Appendix B</span>
    </p>
    <h2 class="cf-slide-frame__title" id="slide-terms-used-in-this-briefing">
      Terms used in this briefing
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <ul class="cf-appendix-slide__list" role="list">
      <li class="cf-appendix-slide__item">
        <span class="cf-appendix-slide__term">Landing zone.</span> The
        organization, folders, shared network, and policies that every workload
        inherits.
      </li>
      <li class="cf-appendix-slide__item">
        <span class="cf-appendix-slide__term">Greenfield.</span> The new cloud
        environment, managed with code.
      </li>
      <li class="cf-appendix-slide__item">
        <span class="cf-appendix-slide__term">Workload.</span> One application
        and its data, in one project for each environment.
      </li>
      <li class="cf-appendix-slide__item">
        <span class="cf-appendix-slide__term">Cutover.</span> The day a workload
        starts serving production traffic from the cloud.
      </li>
      <li class="cf-appendix-slide__item">
        <span class="cf-appendix-slide__term">Shared network.</span> The network
        hub that business unit projects connect to.
      </li>
      <li class="cf-appendix-slide__item">
        <span class="cf-appendix-slide__term">Critical finding.</span> A
        security finding rated critical, which blocks cutover.
      </li>
    </ul>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Platform team
      glossary, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">Appendix B</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},f={name:`Diagram appendix`,args:{innerHTML:`<section
  class="cf-slide-frame cf-appendix-slide"
  aria-labelledby="slide-landing-zone-architecture-in-detail"
>
  <header class="cf-slide-frame__header">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Appendix C</span>
    </p>
    <h2
      class="cf-slide-frame__title"
      id="slide-landing-zone-architecture-in-detail"
    >
      Landing zone architecture in detail
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-appendix-slide__diagram">
      <svg
        class="cf-architecture-diagram-slide__canvas"
        viewBox="0 0 720 270"
        role="img"
        aria-label="Business unit traffic reaches the container service through the VPN gateway and the shared network, and the service reads the database."
      >
        <defs>
          <marker
            id="arr"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M0 0L10 5L0 10z" fill="currentColor" />
          </marker>
        </defs>
        <rect
          x="8"
          y="8"
          width="190"
          height="254"
          rx="8"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-dasharray="6 4"
        />
        <text
          x="20"
          y="30"
          font-size="13"
          font-weight="bold"
          fill="currentColor"
        >
          On-premises network
        </text>
        <rect
          x="226"
          y="8"
          width="486"
          height="254"
          rx="8"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-dasharray="6 4"
        />
        <text
          x="238"
          y="30"
          font-size="13"
          font-weight="bold"
          fill="currentColor"
        >
          Cloud organization
        </text>
        <rect
          x="18"
          y="80"
          width="170"
          height="56"
          rx="6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        />
        <text
          x="103"
          y="106"
          text-anchor="middle"
          font-size="14"
          fill="currentColor"
        >
          Business unit users
        </text>
        <text
          x="103"
          y="124"
          text-anchor="middle"
          font-size="11"
          fill="currentColor"
        >
          Business unit network
        </text>
        <rect
          x="246"
          y="80"
          width="120"
          height="56"
          rx="6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        />
        <text
          x="306"
          y="106"
          text-anchor="middle"
          font-size="14"
          fill="currentColor"
        >
          VPN gateway
        </text>
        <text
          x="306"
          y="124"
          text-anchor="middle"
          font-size="11"
          fill="currentColor"
        >
          Networking
        </text>
        <rect
          x="420"
          y="80"
          width="120"
          height="56"
          rx="6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        />
        <text
          x="480"
          y="106"
          text-anchor="middle"
          font-size="14"
          fill="currentColor"
        >
          Shared network
        </text>
        <text
          x="480"
          y="124"
          text-anchor="middle"
          font-size="11"
          fill="currentColor"
        >
          Networking
        </text>
        <rect
          x="420"
          y="180"
          width="120"
          height="56"
          rx="6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        />
        <text
          x="480"
          y="206"
          text-anchor="middle"
          font-size="14"
          fill="currentColor"
        >
          Container service
        </text>
        <text
          x="480"
          y="224"
          text-anchor="middle"
          font-size="11"
          fill="currentColor"
        >
          Business unit project
        </text>
        <rect
          x="580"
          y="170"
          width="112"
          height="76"
          rx="6"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        />
        <text
          x="636"
          y="206"
          text-anchor="middle"
          font-size="14"
          fill="currentColor"
        >
          Database
        </text>
        <text
          x="636"
          y="224"
          text-anchor="middle"
          font-size="11"
          fill="currentColor"
        >
          Business unit project
        </text>
        <line
          x1="188"
          y1="108"
          x2="246"
          y2="108"
          stroke="currentColor"
          stroke-width="2"
          marker-end="url(#arr)"
        />
        <line
          x1="366"
          y1="108"
          x2="420"
          y2="108"
          stroke="currentColor"
          stroke-width="2"
          marker-end="url(#arr)"
        />
        <line
          x1="480"
          y1="136"
          x2="480"
          y2="180"
          stroke="currentColor"
          stroke-width="2"
          marker-end="url(#arr)"
        />
        <line
          x1="540"
          y1="208"
          x2="580"
          y2="208"
          stroke="currentColor"
          stroke-width="2"
          marker-end="url(#arr)"
        />
      </svg>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Platform team
      architecture sheet, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">Appendix C</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ue=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "Table appendix",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-appendix-slide\\"\\n  aria-labelledby=\\"slide-production-workloads-by-month-march-to-o\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Appendix A</span>\\n    </p>\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-production-workloads-by-month-march-to-o\\"\\n    >\\n      Production workloads by month, March to October\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div\\n      class=\\"cf-table__wrapper\\"\\n      tabindex=\\"0\\"\\n      role=\\"region\\"\\n      aria-label=\\"Production workloads by month, March to October\\"\\n    >\\n      <table\\n        class=\\"cf-table cf-table--stacked cf-table--compact cf-appendix-slide__table\\"\\n        role=\\"table\\"\\n      >\\n        <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Month, 2026\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-numeric-cell\\"\\n              role=\\"columnheader\\"\\n            >\\n              Workloads in production\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-numeric-cell\\"\\n              role=\\"columnheader\\"\\n            >\\n              Added in month\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-numeric-cell\\"\\n              role=\\"columnheader\\"\\n            >\\n              Business units\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              March\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Workloads in production\\"\\n              role=\\"cell\\"\\n            >\\n              13\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Added in month\\"\\n              role=\\"cell\\"\\n            >\\n              4\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Business units\\"\\n              role=\\"cell\\"\\n            >\\n              3\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              April\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Workloads in production\\"\\n              role=\\"cell\\"\\n            >\\n              18\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Added in month\\"\\n              role=\\"cell\\"\\n            >\\n              5\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Business units\\"\\n              role=\\"cell\\"\\n            >\\n              4\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              May\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Workloads in production\\"\\n              role=\\"cell\\"\\n            >\\n              22\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Added in month\\"\\n              role=\\"cell\\"\\n            >\\n              4\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Business units\\"\\n              role=\\"cell\\"\\n            >\\n              4\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              June\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Workloads in production\\"\\n              role=\\"cell\\"\\n            >\\n              29\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Added in month\\"\\n              role=\\"cell\\"\\n            >\\n              7\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Business units\\"\\n              role=\\"cell\\"\\n            >\\n              5\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              July\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Workloads in production\\"\\n              role=\\"cell\\"\\n            >\\n              34\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Added in month\\"\\n              role=\\"cell\\"\\n            >\\n              5\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Business units\\"\\n              role=\\"cell\\"\\n            >\\n              6\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              August\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Workloads in production\\"\\n              role=\\"cell\\"\\n            >\\n              38\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Added in month\\"\\n              role=\\"cell\\"\\n            >\\n              4\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Business units\\"\\n              role=\\"cell\\"\\n            >\\n              6\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              September\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Workloads in production\\"\\n              role=\\"cell\\"\\n            >\\n              43\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Added in month\\"\\n              role=\\"cell\\"\\n            >\\n              5\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Business units\\"\\n              role=\\"cell\\"\\n            >\\n              7\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              October\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Workloads in production\\"\\n              role=\\"cell\\"\\n            >\\n              47\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Added in month\\"\\n              role=\\"cell\\"\\n            >\\n              4\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Business units\\"\\n              role=\\"cell\\"\\n            >\\n              7\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud billing\\n      export, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">Appendix A</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Glossary list appendix",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-appendix-slide\\"\\n  aria-labelledby=\\"slide-terms-used-in-this-briefing\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Appendix B</span>\\n    </p>\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-terms-used-in-this-briefing\\">\\n      Terms used in this briefing\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <ul class=\\"cf-appendix-slide__list\\" role=\\"list\\">\\n      <li class=\\"cf-appendix-slide__item\\">\\n        <span class=\\"cf-appendix-slide__term\\">Landing zone.</span> The\\n        organization, folders, shared network, and policies that every workload\\n        inherits.\\n      </li>\\n      <li class=\\"cf-appendix-slide__item\\">\\n        <span class=\\"cf-appendix-slide__term\\">Greenfield.</span> The new cloud\\n        environment, managed with code.\\n      </li>\\n      <li class=\\"cf-appendix-slide__item\\">\\n        <span class=\\"cf-appendix-slide__term\\">Workload.</span> One application\\n        and its data, in one project for each environment.\\n      </li>\\n      <li class=\\"cf-appendix-slide__item\\">\\n        <span class=\\"cf-appendix-slide__term\\">Cutover.</span> The day a workload\\n        starts serving production traffic from the cloud.\\n      </li>\\n      <li class=\\"cf-appendix-slide__item\\">\\n        <span class=\\"cf-appendix-slide__term\\">Shared network.</span> The network\\n        hub that business unit projects connect to.\\n      </li>\\n      <li class=\\"cf-appendix-slide__item\\">\\n        <span class=\\"cf-appendix-slide__term\\">Critical finding.</span> A\\n        security finding rated critical, which blocks cutover.\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Platform team\\n      glossary, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">Appendix B</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Diagram appendix",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-appendix-slide\\"\\n  aria-labelledby=\\"slide-landing-zone-architecture-in-detail\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Appendix C</span>\\n    </p>\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-landing-zone-architecture-in-detail\\"\\n    >\\n      Landing zone architecture in detail\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-appendix-slide__diagram\\">\\n      <svg\\n        class=\\"cf-architecture-diagram-slide__canvas\\"\\n        viewBox=\\"0 0 720 270\\"\\n        role=\\"img\\"\\n        aria-label=\\"Business unit traffic reaches the container service through the VPN gateway and the shared network, and the service reads the database.\\"\\n      >\\n        <defs>\\n          <marker\\n            id=\\"arr\\"\\n            viewBox=\\"0 0 10 10\\"\\n            refX=\\"9\\"\\n            refY=\\"5\\"\\n            markerWidth=\\"7\\"\\n            markerHeight=\\"7\\"\\n            orient=\\"auto\\"\\n          >\\n            <path d=\\"M0 0L10 5L0 10z\\" fill=\\"currentColor\\" />\\n          </marker>\\n        </defs>\\n        <rect\\n          x=\\"8\\"\\n          y=\\"8\\"\\n          width=\\"190\\"\\n          height=\\"254\\"\\n          rx=\\"8\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"1.5\\"\\n          stroke-dasharray=\\"6 4\\"\\n        />\\n        <text\\n          x=\\"20\\"\\n          y=\\"30\\"\\n          font-size=\\"13\\"\\n          font-weight=\\"bold\\"\\n          fill=\\"currentColor\\"\\n        >\\n          On-premises network\\n        </text>\\n        <rect\\n          x=\\"226\\"\\n          y=\\"8\\"\\n          width=\\"486\\"\\n          height=\\"254\\"\\n          rx=\\"8\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"1.5\\"\\n          stroke-dasharray=\\"6 4\\"\\n        />\\n        <text\\n          x=\\"238\\"\\n          y=\\"30\\"\\n          font-size=\\"13\\"\\n          font-weight=\\"bold\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Cloud organization\\n        </text>\\n        <rect\\n          x=\\"18\\"\\n          y=\\"80\\"\\n          width=\\"170\\"\\n          height=\\"56\\"\\n          rx=\\"6\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n        />\\n        <text\\n          x=\\"103\\"\\n          y=\\"106\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"14\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Business unit users\\n        </text>\\n        <text\\n          x=\\"103\\"\\n          y=\\"124\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"11\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Business unit network\\n        </text>\\n        <rect\\n          x=\\"246\\"\\n          y=\\"80\\"\\n          width=\\"120\\"\\n          height=\\"56\\"\\n          rx=\\"6\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n        />\\n        <text\\n          x=\\"306\\"\\n          y=\\"106\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"14\\"\\n          fill=\\"currentColor\\"\\n        >\\n          VPN gateway\\n        </text>\\n        <text\\n          x=\\"306\\"\\n          y=\\"124\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"11\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Networking\\n        </text>\\n        <rect\\n          x=\\"420\\"\\n          y=\\"80\\"\\n          width=\\"120\\"\\n          height=\\"56\\"\\n          rx=\\"6\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n        />\\n        <text\\n          x=\\"480\\"\\n          y=\\"106\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"14\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Shared network\\n        </text>\\n        <text\\n          x=\\"480\\"\\n          y=\\"124\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"11\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Networking\\n        </text>\\n        <rect\\n          x=\\"420\\"\\n          y=\\"180\\"\\n          width=\\"120\\"\\n          height=\\"56\\"\\n          rx=\\"6\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n        />\\n        <text\\n          x=\\"480\\"\\n          y=\\"206\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"14\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Container service\\n        </text>\\n        <text\\n          x=\\"480\\"\\n          y=\\"224\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"11\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Business unit project\\n        </text>\\n        <rect\\n          x=\\"580\\"\\n          y=\\"170\\"\\n          width=\\"112\\"\\n          height=\\"76\\"\\n          rx=\\"6\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n        />\\n        <text\\n          x=\\"636\\"\\n          y=\\"206\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"14\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Database\\n        </text>\\n        <text\\n          x=\\"636\\"\\n          y=\\"224\\"\\n          text-anchor=\\"middle\\"\\n          font-size=\\"11\\"\\n          fill=\\"currentColor\\"\\n        >\\n          Business unit project\\n        </text>\\n        <line\\n          x1=\\"188\\"\\n          y1=\\"108\\"\\n          x2=\\"246\\"\\n          y2=\\"108\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n          marker-end=\\"url(#arr)\\"\\n        />\\n        <line\\n          x1=\\"366\\"\\n          y1=\\"108\\"\\n          x2=\\"420\\"\\n          y2=\\"108\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n          marker-end=\\"url(#arr)\\"\\n        />\\n        <line\\n          x1=\\"480\\"\\n          y1=\\"136\\"\\n          x2=\\"480\\"\\n          y2=\\"180\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n          marker-end=\\"url(#arr)\\"\\n        />\\n        <line\\n          x1=\\"540\\"\\n          y1=\\"208\\"\\n          x2=\\"580\\"\\n          y2=\\"208\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n          marker-end=\\"url(#arr)\\"\\n        />\\n      </svg>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Platform team\\n      architecture sheet, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">Appendix C</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}var et=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>nt,default:()=>tt}),tt,p,m,h,nt;function rt(){return(rt=e((()=>{n(),tt={render:r,title:`Components/Slides/Architecture diagram slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The architecture diagram slide shows one simplified diagram of at most 9 nodes with numbered steps, a step list, and a legend under a title that states what the diagram proves.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Explain how one flow works, such as how traffic from an account network reaches a workload in the landing zone.
- Show one phase in the [\`phased-plan-sequence\`](?path=/docs/components-slides-phased-plan-sequence--docs).

## When not to use

- The full architecture with more than 9 nodes: use a [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs) and link it from an [\`appendix-slide\`](?path=/docs/components-slides-appendix-slide--docs).
- Layers with no flow between them: use [\`layer-stack-slide\`](?path=/docs/components-slides-layer-stack-slide--docs).
- An organization hierarchy: use [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs) with \`direction="down"\`.

## Content rules

1. The title states what the diagram shows: "Account traffic reaches on-premises systems through the shared VPC".
2. Example nodes: "Account users"; "On-premises network" (external boundary); "HA VPN gateway"; "Shared VPC" in the networking project; "Cloud Run service" and "Cloud SQL database" in the account project.
3. Example steps: 1 "Users connect from the account network."; 2 "The VPN tunnel reaches the networking project."; 3 "The shared VPC routes the request."; 4 "The service reads the Cloud SQL database."
4. The step list uses the same words as the node labels.
5. Alt text gives the main finding in 1 sentence. The full description follows the steps in the speaker notes.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, step list in order, diagram description, legend, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.1.1 Non-text content: the diagram has alt text, and the speaker notes carry a text description in the order of the steps.
- 1.4.1 Use of color: connector kinds differ by dash and label. Node kinds differ by shape and label.
- 1.4.11 Non-text contrast: lines and shapes are 3:1 or more against the slide.
- ARIA pattern: none.

## Related items

- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): the full diagram.
- [\`phased-plan-sequence\`](?path=/docs/components-slides-phased-plan-sequence--docs): the phases as a sequence.`,components:{},events:[]}}},p={name:`Diagram with step list`,args:{innerHTML:`<section
  class="cf-slide-frame cf-architecture-diagram-slide"
  aria-labelledby="slide-business-unit-traffic-reaches-on-premise"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-business-unit-traffic-reaches-on-premise"
    >
      Business unit traffic reaches on-premises systems through the shared
      network
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-architecture-diagram-slide__layout cf-architecture-diagram-slide__layout--steps">
      <div class="cf-architecture-diagram-slide__diagram">
        <svg
          class="cf-architecture-diagram-slide__canvas"
          viewBox="0 0 768 250"
          role="img"
          aria-label="Business unit traffic reaches the container service through the VPN gateway and the shared network, and the service reads the database."
        >
          <defs>
            <marker
              id="ads1-flow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
            </marker>
            <marker
              id="ads1-bidir"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
            </marker>
          </defs>
          <g class="cf-connector">
            <rect
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
              x="8"
              y="8"
              width="206"
              height="234"
            ></rect>
            <text
              style="fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central"
              x="22"
              y="28"
            >
              On-premises network
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
              x="264"
              y="8"
              width="496"
              height="234"
            ></rect>
            <text
              style="fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central"
              x="278"
              y="28"
            >
              Cloud organization
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M200 84 L280 84"
              marker-end="url(#ads1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M392 84 L432 84"
              marker-end="url(#ads1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M498 112 L498 160"
              marker-end="url(#ads1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M564 188 L616 188"
              marker-start="url(#ads1-bidir)"
              marker-end="url(#ads1-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="24"
              y="50"
              width="182"
              height="56"
            ></rect>
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="18"
              y="56"
              width="182"
              height="56"
            ></rect>
            <svg x="32" y="73" width="22" height="22" overflow="visible">
              <svg
                color="var(--cf-color-text-secondary)"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                style="stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)"
                role="presentation"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>
            </svg>
            <text class="cf-connector__label" x="129" y="76.5">
              Business unit users
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="129"
              y="92.5"
            >
              Business unit network
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="280"
              y="56"
              width="112"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="336" y="76.5">
              VPN gateway
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="336"
              y="92.5"
            >
              Networking
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="432"
              y="56"
              width="132"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="498" y="76.5">
              Shared network
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="498"
              y="92.5"
            >
              Networking
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="432"
              y="160"
              width="132"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="498" y="180.5">
              Container service
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="498"
              y="196.5"
            >
              Business unit project
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M616 159 A68 9 0 0 1 752 159 V217 A68 9 0 0 1 616 217 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M616 159 A68 9 0 0 0 752 159"
            ></path>
            <text class="cf-connector__label" x="684" y="185.5">Database</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="684"
              y="201.5"
            >
              Business unit project
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="222.1"
              y="48"
              width="33.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="239" y="58">VPN</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="239" cy="104" r="12"></circle>
            <text class="cf-connector__step-number" x="239" y="104">1</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="412" cy="84" r="12"></circle>
            <text class="cf-connector__step-number" x="412" y="84">2</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="498" cy="136" r="12"></circle>
            <text class="cf-connector__step-number" x="498" y="136">3</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="590" cy="188" r="12"></circle>
            <text class="cf-connector__step-number" x="590" y="188">4</text>
          </g>
        </svg>
        <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
          <div class="cf-diagram-legend__group">
            <p class="cf-diagram-legend__title">Legend</p>
            <ul
              class="cf-diagram-legend__list cf-diagram-legend__list--columns"
              role="list"
              aria-label="Legend"
            >
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
                      x="2"
                      y="2"
                      width="48"
                      height="22"
                    ></rect>
                    <svg x="17" y="4" width="18" height="18" overflow="visible">
                      <svg
                        color="var(--cf-color-text-secondary)"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        style="stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)"
                        role="presentation"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                      </svg>
                    </svg>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Person or group</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
                      x="2"
                      y="4"
                      width="48"
                      height="18"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Service</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <path
                      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
                      d="M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z"
                    ></path>
                    <path
                      style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
                      d="M10 7 A16 5 0 0 0 42 7"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Data store</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <marker
                      id="ads1l-flow"
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
                    </marker>
                  </defs>
                  <g class="cf-connector">
                    <path
                      class="cf-connector__line"
                      d="M2 13 L48 13"
                      marker-end="url(#ads1l-flow)"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Data flow</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <marker
                      id="ads1l-bidir"
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
                    </marker>
                  </defs>
                  <g class="cf-connector">
                    <path
                      class="cf-connector__line"
                      d="M6 13 L46 13"
                      marker-start="url(#ads1l-bidir)"
                      marker-end="url(#ads1l-bidir)"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Two-way flow</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
                      x="2"
                      y="3"
                      width="48"
                      height="20"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Environment</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
                      x="2"
                      y="3"
                      width="48"
                      height="20"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Other zone</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <circle
                      class="cf-connector__step-circle"
                      cx="26"
                      cy="13"
                      r="10"
                    ></circle>
                    <text class="cf-connector__step-number" x="26" y="13">
                      1
                    </text>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Step number</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <ol class="cf-architecture-diagram-slide__steps" aria-label="Steps">
        <li class="cf-architecture-diagram-slide__step">
          Business unit users connect from the business unit network.
        </li>
        <li class="cf-architecture-diagram-slide__step">
          The VPN gateway receives traffic over the encrypted tunnel.
        </li>
        <li class="cf-architecture-diagram-slide__step">
          The shared network routes the request to the container service.
        </li>
        <li class="cf-architecture-diagram-slide__step">
          The container service reads the database.
        </li>
      </ol>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">11</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m={name:`Structure only`,args:{innerHTML:`<section
  class="cf-slide-frame cf-architecture-diagram-slide"
  aria-labelledby="slide-business-unit-workloads-sit-in-projects-"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-business-unit-workloads-sit-in-projects-"
    >
      Business unit workloads sit in projects under the organization
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-architecture-diagram-slide__layout">
      <div class="cf-architecture-diagram-slide__diagram">
        <svg
          class="cf-architecture-diagram-slide__canvas"
          viewBox="0 0 768 250"
          role="img"
          aria-label="Two zones: the on-premises network and the cloud organization."
        >
          <defs>
            <marker
              id="ads2-flow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
            </marker>
            <marker
              id="ads2-bidir"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
            </marker>
          </defs>
          <g class="cf-connector">
            <rect
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
              x="8"
              y="8"
              width="206"
              height="234"
            ></rect>
            <text
              style="fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central"
              x="22"
              y="28"
            >
              On-premises network
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
              x="264"
              y="8"
              width="496"
              height="234"
            ></rect>
            <text
              style="fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central"
              x="278"
              y="28"
            >
              Cloud organization
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M200 84 L280 84"
              marker-end="url(#ads2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M392 84 L432 84"
              marker-end="url(#ads2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M498 112 L498 160"
              marker-end="url(#ads2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M564 188 L616 188"
              marker-start="url(#ads2-bidir)"
              marker-end="url(#ads2-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="24"
              y="50"
              width="182"
              height="56"
            ></rect>
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="18"
              y="56"
              width="182"
              height="56"
            ></rect>
            <svg x="32" y="73" width="22" height="22" overflow="visible">
              <svg
                color="var(--cf-color-text-secondary)"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                style="stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)"
                role="presentation"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>
            </svg>
            <text class="cf-connector__label" x="129" y="76.5">
              Business unit users
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="129"
              y="92.5"
            >
              Business unit network
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="280"
              y="56"
              width="112"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="336" y="76.5">
              VPN gateway
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="336"
              y="92.5"
            >
              Networking
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="432"
              y="56"
              width="132"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="498" y="76.5">
              Shared network
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="498"
              y="92.5"
            >
              Networking
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="432"
              y="160"
              width="132"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="498" y="180.5">
              Container service
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="498"
              y="196.5"
            >
              Business unit project
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M616 159 A68 9 0 0 1 752 159 V217 A68 9 0 0 1 616 217 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M616 159 A68 9 0 0 0 752 159"
            ></path>
            <text class="cf-connector__label" x="684" y="185.5">Database</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="684"
              y="201.5"
            >
              Business unit project
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="222.1"
              y="48"
              width="33.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="239" y="58">VPN</text>
          </g>
        </svg>
        <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
          <div class="cf-diagram-legend__group">
            <p class="cf-diagram-legend__title">Legend</p>
            <ul
              class="cf-diagram-legend__list cf-diagram-legend__list--columns"
              role="list"
              aria-label="Legend"
            >
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
                      x="2"
                      y="2"
                      width="48"
                      height="22"
                    ></rect>
                    <svg x="17" y="4" width="18" height="18" overflow="visible">
                      <svg
                        color="var(--cf-color-text-secondary)"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        style="stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)"
                        role="presentation"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                      </svg>
                    </svg>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Person or group</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
                      x="2"
                      y="4"
                      width="48"
                      height="18"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Service</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <path
                      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
                      d="M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z"
                    ></path>
                    <path
                      style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
                      d="M10 7 A16 5 0 0 0 42 7"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Data store</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <marker
                      id="ads2l-flow"
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
                    </marker>
                  </defs>
                  <g class="cf-connector">
                    <path
                      class="cf-connector__line"
                      d="M2 13 L48 13"
                      marker-end="url(#ads2l-flow)"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Data flow</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <marker
                      id="ads2l-bidir"
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
                    </marker>
                  </defs>
                  <g class="cf-connector">
                    <path
                      class="cf-connector__line"
                      d="M6 13 L46 13"
                      marker-start="url(#ads2l-bidir)"
                      marker-end="url(#ads2l-bidir)"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Two-way flow</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
                      x="2"
                      y="3"
                      width="48"
                      height="20"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Environment</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
                      x="2"
                      y="3"
                      width="48"
                      height="20"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Other zone</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">10</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},h={name:`Diagram with step list, later slide`,args:{innerHTML:`<section
  class="cf-slide-frame cf-architecture-diagram-slide"
  aria-labelledby="slide-the-vpn-is-the-only-path-between-the-bus"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-the-vpn-is-the-only-path-between-the-bus"
    >
      The VPN is the only path between the business unit network and the hub
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-architecture-diagram-slide__layout cf-architecture-diagram-slide__layout--steps">
      <div class="cf-architecture-diagram-slide__diagram">
        <svg
          class="cf-architecture-diagram-slide__canvas"
          viewBox="0 0 768 250"
          role="img"
          aria-label="Business unit traffic reaches the container service through the VPN gateway and the shared network, and the service reads the database."
        >
          <defs>
            <marker
              id="ads3-flow"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
            </marker>
            <marker
              id="ads3-bidir"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
            </marker>
          </defs>
          <g class="cf-connector">
            <rect
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
              x="8"
              y="8"
              width="206"
              height="234"
            ></rect>
            <text
              style="fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central"
              x="22"
              y="28"
            >
              On-premises network
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
              x="264"
              y="8"
              width="496"
              height="234"
            ></rect>
            <text
              style="fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central"
              x="278"
              y="28"
            >
              Cloud organization
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M200 84 L280 84"
              marker-end="url(#ads3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M392 84 L432 84"
              marker-end="url(#ads3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M498 112 L498 160"
              marker-end="url(#ads3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M564 188 L616 188"
              marker-start="url(#ads3-bidir)"
              marker-end="url(#ads3-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="24"
              y="50"
              width="182"
              height="56"
            ></rect>
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="18"
              y="56"
              width="182"
              height="56"
            ></rect>
            <svg x="32" y="73" width="22" height="22" overflow="visible">
              <svg
                color="var(--cf-color-text-secondary)"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                style="stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)"
                role="presentation"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
              </svg>
            </svg>
            <text class="cf-connector__label" x="129" y="76.5">
              Business unit users
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="129"
              y="92.5"
            >
              Business unit network
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="280"
              y="56"
              width="112"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="336" y="76.5">
              VPN gateway
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="336"
              y="92.5"
            >
              Networking
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="432"
              y="56"
              width="132"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="498" y="76.5">
              Shared network
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="498"
              y="92.5"
            >
              Networking
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="432"
              y="160"
              width="132"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="498" y="180.5">
              Container service
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="498"
              y="196.5"
            >
              Business unit project
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M616 159 A68 9 0 0 1 752 159 V217 A68 9 0 0 1 616 217 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M616 159 A68 9 0 0 0 752 159"
            ></path>
            <text class="cf-connector__label" x="684" y="185.5">Database</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="684"
              y="201.5"
            >
              Business unit project
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="222.1"
              y="48"
              width="33.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="239" y="58">VPN</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="239" cy="104" r="12"></circle>
            <text class="cf-connector__step-number" x="239" y="104">1</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="412" cy="84" r="12"></circle>
            <text class="cf-connector__step-number" x="412" y="84">2</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="498" cy="136" r="12"></circle>
            <text class="cf-connector__step-number" x="498" y="136">3</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="590" cy="188" r="12"></circle>
            <text class="cf-connector__step-number" x="590" y="188">4</text>
          </g>
        </svg>
        <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
          <div class="cf-diagram-legend__group">
            <p class="cf-diagram-legend__title">Legend</p>
            <ul
              class="cf-diagram-legend__list cf-diagram-legend__list--columns"
              role="list"
              aria-label="Legend"
            >
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
                      x="2"
                      y="2"
                      width="48"
                      height="22"
                    ></rect>
                    <svg x="17" y="4" width="18" height="18" overflow="visible">
                      <svg
                        color="var(--cf-color-text-secondary)"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        style="stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)"
                        role="presentation"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
                      </svg>
                    </svg>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Person or group</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
                      x="2"
                      y="4"
                      width="48"
                      height="18"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Service</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <path
                      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
                      d="M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z"
                    ></path>
                    <path
                      style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
                      d="M10 7 A16 5 0 0 0 42 7"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Data store</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <marker
                      id="ads3l-flow"
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
                    </marker>
                  </defs>
                  <g class="cf-connector">
                    <path
                      class="cf-connector__line"
                      d="M2 13 L48 13"
                      marker-end="url(#ads3l-flow)"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Data flow</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <marker
                      id="ads3l-bidir"
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto-start-reverse"
                    >
                      <path class="cf-connector__arrowhead" d="M0 0L10 5L0 10z"></path>
                    </marker>
                  </defs>
                  <g class="cf-connector">
                    <path
                      class="cf-connector__line"
                      d="M6 13 L46 13"
                      marker-start="url(#ads3l-bidir)"
                      marker-end="url(#ads3l-bidir)"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Two-way flow</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
                      x="2"
                      y="3"
                      width="48"
                      height="20"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Environment</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <rect
                      style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4"
                      x="2"
                      y="3"
                      width="48"
                      height="20"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Other zone</span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-connector">
                    <circle
                      class="cf-connector__step-circle"
                      cx="26"
                      cy="13"
                      r="10"
                    ></circle>
                    <text class="cf-connector__step-number" x="26" y="13">
                      1
                    </text>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Step number</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <ol class="cf-architecture-diagram-slide__steps" aria-label="Steps">
        <li class="cf-architecture-diagram-slide__step">
          Business unit users connect from the business unit network.
        </li>
        <li class="cf-architecture-diagram-slide__step">
          The VPN gateway receives traffic over the encrypted tunnel.
        </li>
        <li class="cf-architecture-diagram-slide__step">
          The shared network routes the request to the container service.
        </li>
        <li class="cf-architecture-diagram-slide__step">
          The container service reads the database.
        </li>
      </ol>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">12</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},nt=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Diagram with step list",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-architecture-diagram-slide\\"\\n  aria-labelledby=\\"slide-business-unit-traffic-reaches-on-premise\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-business-unit-traffic-reaches-on-premise\\"\\n    >\\n      Business unit traffic reaches on-premises systems through the shared\\n      network\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-architecture-diagram-slide__layout cf-architecture-diagram-slide__layout--steps\\">\\n      <div class=\\"cf-architecture-diagram-slide__diagram\\">\\n        <svg\\n          class=\\"cf-architecture-diagram-slide__canvas\\"\\n          viewBox=\\"0 0 768 250\\"\\n          role=\\"img\\"\\n          aria-label=\\"Business unit traffic reaches the container service through the VPN gateway and the shared network, and the service reads the database.\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"ads1-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"ads1-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"8\\"\\n              y=\\"8\\"\\n              width=\\"206\\"\\n              height=\\"234\\"\\n            ></rect>\\n            <text\\n              style=\\"fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central\\"\\n              x=\\"22\\"\\n              y=\\"28\\"\\n            >\\n              On-premises network\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"264\\"\\n              y=\\"8\\"\\n              width=\\"496\\"\\n              height=\\"234\\"\\n            ></rect>\\n            <text\\n              style=\\"fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central\\"\\n              x=\\"278\\"\\n              y=\\"28\\"\\n            >\\n              Cloud organization\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M200 84 L280 84\\"\\n              marker-end=\\"url(#ads1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M392 84 L432 84\\"\\n              marker-end=\\"url(#ads1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M498 112 L498 160\\"\\n              marker-end=\\"url(#ads1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M564 188 L616 188\\"\\n              marker-start=\\"url(#ads1-bidir)\\"\\n              marker-end=\\"url(#ads1-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"24\\"\\n              y=\\"50\\"\\n              width=\\"182\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"18\\"\\n              y=\\"56\\"\\n              width=\\"182\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <svg x=\\"32\\" y=\\"73\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"129\\" y=\\"76.5\\">\\n              Business unit users\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"129\\"\\n              y=\\"92.5\\"\\n            >\\n              Business unit network\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"280\\"\\n              y=\\"56\\"\\n              width=\\"112\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"336\\" y=\\"76.5\\">\\n              VPN gateway\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"336\\"\\n              y=\\"92.5\\"\\n            >\\n              Networking\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"432\\"\\n              y=\\"56\\"\\n              width=\\"132\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"498\\" y=\\"76.5\\">\\n              Shared network\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"498\\"\\n              y=\\"92.5\\"\\n            >\\n              Networking\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"432\\"\\n              y=\\"160\\"\\n              width=\\"132\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"498\\" y=\\"180.5\\">\\n              Container service\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"498\\"\\n              y=\\"196.5\\"\\n            >\\n              Business unit project\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M616 159 A68 9 0 0 1 752 159 V217 A68 9 0 0 1 616 217 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M616 159 A68 9 0 0 0 752 159\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"684\\" y=\\"185.5\\">Database</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"684\\"\\n              y=\\"201.5\\"\\n            >\\n              Business unit project\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"222.1\\"\\n              y=\\"48\\"\\n              width=\\"33.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"239\\" y=\\"58\\">VPN</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"239\\" cy=\\"104\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"239\\" y=\\"104\\">1</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"412\\" cy=\\"84\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"412\\" y=\\"84\\">2</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"498\\" cy=\\"136\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"498\\" y=\\"136\\">3</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"590\\" cy=\\"188\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"590\\" y=\\"188\\">4</text>\\n          </g>\\n        </svg>\\n        <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Legend</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list cf-diagram-legend__list--columns\\"\\n              role=\\"list\\"\\n              aria-label=\\"Legend\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"2\\"\\n                      width=\\"48\\"\\n                      height=\\"22\\"\\n                    ></rect>\\n                    <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n                      <svg\\n                        color=\\"var(--cf-color-text-secondary)\\"\\n                        viewBox=\\"0 0 24 24\\"\\n                        fill=\\"none\\"\\n                        stroke=\\"currentColor\\"\\n                        style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                        role=\\"presentation\\"\\n                        aria-hidden=\\"true\\"\\n                        focusable=\\"false\\"\\n                      >\\n                        <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                        <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n                      </svg>\\n                    </svg>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"4\\"\\n                      width=\\"48\\"\\n                      height=\\"18\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Service</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n                    ></path>\\n                    <path\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"ads1l-flow\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M2 13 L48 13\\"\\n                      marker-end=\\"url(#ads1l-flow)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"ads1l-bidir\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M6 13 L46 13\\"\\n                      marker-start=\\"url(#ads1l-bidir)\\"\\n                      marker-end=\\"url(#ads1l-bidir)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Environment</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <circle\\n                      class=\\"cf-connector__step-circle\\"\\n                      cx=\\"26\\"\\n                      cy=\\"13\\"\\n                      r=\\"10\\"\\n                    ></circle>\\n                    <text class=\\"cf-connector__step-number\\" x=\\"26\\" y=\\"13\\">\\n                      1\\n                    </text>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Step number</span>\\n              </li>\\n            </ul>\\n          </div>\\n        </div>\\n      </div>\\n      <ol class=\\"cf-architecture-diagram-slide__steps\\" aria-label=\\"Steps\\">\\n        <li class=\\"cf-architecture-diagram-slide__step\\">\\n          Business unit users connect from the business unit network.\\n        </li>\\n        <li class=\\"cf-architecture-diagram-slide__step\\">\\n          The VPN gateway receives traffic over the encrypted tunnel.\\n        </li>\\n        <li class=\\"cf-architecture-diagram-slide__step\\">\\n          The shared network routes the request to the container service.\\n        </li>\\n        <li class=\\"cf-architecture-diagram-slide__step\\">\\n          The container service reads the database.\\n        </li>\\n      </ol>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">11</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Structure only",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-architecture-diagram-slide\\"\\n  aria-labelledby=\\"slide-business-unit-workloads-sit-in-projects-\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-business-unit-workloads-sit-in-projects-\\"\\n    >\\n      Business unit workloads sit in projects under the organization\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-architecture-diagram-slide__layout\\">\\n      <div class=\\"cf-architecture-diagram-slide__diagram\\">\\n        <svg\\n          class=\\"cf-architecture-diagram-slide__canvas\\"\\n          viewBox=\\"0 0 768 250\\"\\n          role=\\"img\\"\\n          aria-label=\\"Two zones: the on-premises network and the cloud organization.\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"ads2-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"ads2-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"8\\"\\n              y=\\"8\\"\\n              width=\\"206\\"\\n              height=\\"234\\"\\n            ></rect>\\n            <text\\n              style=\\"fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central\\"\\n              x=\\"22\\"\\n              y=\\"28\\"\\n            >\\n              On-premises network\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"264\\"\\n              y=\\"8\\"\\n              width=\\"496\\"\\n              height=\\"234\\"\\n            ></rect>\\n            <text\\n              style=\\"fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central\\"\\n              x=\\"278\\"\\n              y=\\"28\\"\\n            >\\n              Cloud organization\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M200 84 L280 84\\"\\n              marker-end=\\"url(#ads2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M392 84 L432 84\\"\\n              marker-end=\\"url(#ads2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M498 112 L498 160\\"\\n              marker-end=\\"url(#ads2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M564 188 L616 188\\"\\n              marker-start=\\"url(#ads2-bidir)\\"\\n              marker-end=\\"url(#ads2-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"24\\"\\n              y=\\"50\\"\\n              width=\\"182\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"18\\"\\n              y=\\"56\\"\\n              width=\\"182\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <svg x=\\"32\\" y=\\"73\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"129\\" y=\\"76.5\\">\\n              Business unit users\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"129\\"\\n              y=\\"92.5\\"\\n            >\\n              Business unit network\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"280\\"\\n              y=\\"56\\"\\n              width=\\"112\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"336\\" y=\\"76.5\\">\\n              VPN gateway\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"336\\"\\n              y=\\"92.5\\"\\n            >\\n              Networking\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"432\\"\\n              y=\\"56\\"\\n              width=\\"132\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"498\\" y=\\"76.5\\">\\n              Shared network\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"498\\"\\n              y=\\"92.5\\"\\n            >\\n              Networking\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"432\\"\\n              y=\\"160\\"\\n              width=\\"132\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"498\\" y=\\"180.5\\">\\n              Container service\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"498\\"\\n              y=\\"196.5\\"\\n            >\\n              Business unit project\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M616 159 A68 9 0 0 1 752 159 V217 A68 9 0 0 1 616 217 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M616 159 A68 9 0 0 0 752 159\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"684\\" y=\\"185.5\\">Database</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"684\\"\\n              y=\\"201.5\\"\\n            >\\n              Business unit project\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"222.1\\"\\n              y=\\"48\\"\\n              width=\\"33.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"239\\" y=\\"58\\">VPN</text>\\n          </g>\\n        </svg>\\n        <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Legend</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list cf-diagram-legend__list--columns\\"\\n              role=\\"list\\"\\n              aria-label=\\"Legend\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"2\\"\\n                      width=\\"48\\"\\n                      height=\\"22\\"\\n                    ></rect>\\n                    <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n                      <svg\\n                        color=\\"var(--cf-color-text-secondary)\\"\\n                        viewBox=\\"0 0 24 24\\"\\n                        fill=\\"none\\"\\n                        stroke=\\"currentColor\\"\\n                        style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                        role=\\"presentation\\"\\n                        aria-hidden=\\"true\\"\\n                        focusable=\\"false\\"\\n                      >\\n                        <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                        <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n                      </svg>\\n                    </svg>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"4\\"\\n                      width=\\"48\\"\\n                      height=\\"18\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Service</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n                    ></path>\\n                    <path\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"ads2l-flow\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M2 13 L48 13\\"\\n                      marker-end=\\"url(#ads2l-flow)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"ads2l-bidir\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M6 13 L46 13\\"\\n                      marker-start=\\"url(#ads2l-bidir)\\"\\n                      marker-end=\\"url(#ads2l-bidir)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Environment</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n              </li>\\n            </ul>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">10</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Diagram with step list, later slide",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-architecture-diagram-slide\\"\\n  aria-labelledby=\\"slide-the-vpn-is-the-only-path-between-the-bus\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-the-vpn-is-the-only-path-between-the-bus\\"\\n    >\\n      The VPN is the only path between the business unit network and the hub\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-architecture-diagram-slide__layout cf-architecture-diagram-slide__layout--steps\\">\\n      <div class=\\"cf-architecture-diagram-slide__diagram\\">\\n        <svg\\n          class=\\"cf-architecture-diagram-slide__canvas\\"\\n          viewBox=\\"0 0 768 250\\"\\n          role=\\"img\\"\\n          aria-label=\\"Business unit traffic reaches the container service through the VPN gateway and the shared network, and the service reads the database.\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"ads3-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"ads3-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"8\\"\\n              y=\\"8\\"\\n              width=\\"206\\"\\n              height=\\"234\\"\\n            ></rect>\\n            <text\\n              style=\\"fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central\\"\\n              x=\\"22\\"\\n              y=\\"28\\"\\n            >\\n              On-premises network\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"264\\"\\n              y=\\"8\\"\\n              width=\\"496\\"\\n              height=\\"234\\"\\n            ></rect>\\n            <text\\n              style=\\"fill: var(--cf-color-text-secondary); font: var(--cf-type-label-sm-font-weight) var(--cf-type-label-sm-font-size) var(--cf-type-label-sm-font-family); dominant-baseline: central\\"\\n              x=\\"278\\"\\n              y=\\"28\\"\\n            >\\n              Cloud organization\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M200 84 L280 84\\"\\n              marker-end=\\"url(#ads3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M392 84 L432 84\\"\\n              marker-end=\\"url(#ads3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M498 112 L498 160\\"\\n              marker-end=\\"url(#ads3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M564 188 L616 188\\"\\n              marker-start=\\"url(#ads3-bidir)\\"\\n              marker-end=\\"url(#ads3-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"24\\"\\n              y=\\"50\\"\\n              width=\\"182\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"18\\"\\n              y=\\"56\\"\\n              width=\\"182\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <svg x=\\"32\\" y=\\"73\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"129\\" y=\\"76.5\\">\\n              Business unit users\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"129\\"\\n              y=\\"92.5\\"\\n            >\\n              Business unit network\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"280\\"\\n              y=\\"56\\"\\n              width=\\"112\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"336\\" y=\\"76.5\\">\\n              VPN gateway\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"336\\"\\n              y=\\"92.5\\"\\n            >\\n              Networking\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"432\\"\\n              y=\\"56\\"\\n              width=\\"132\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"498\\" y=\\"76.5\\">\\n              Shared network\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"498\\"\\n              y=\\"92.5\\"\\n            >\\n              Networking\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"432\\"\\n              y=\\"160\\"\\n              width=\\"132\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"498\\" y=\\"180.5\\">\\n              Container service\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"498\\"\\n              y=\\"196.5\\"\\n            >\\n              Business unit project\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M616 159 A68 9 0 0 1 752 159 V217 A68 9 0 0 1 616 217 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M616 159 A68 9 0 0 0 752 159\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"684\\" y=\\"185.5\\">Database</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"684\\"\\n              y=\\"201.5\\"\\n            >\\n              Business unit project\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"222.1\\"\\n              y=\\"48\\"\\n              width=\\"33.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"239\\" y=\\"58\\">VPN</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"239\\" cy=\\"104\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"239\\" y=\\"104\\">1</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"412\\" cy=\\"84\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"412\\" y=\\"84\\">2</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"498\\" cy=\\"136\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"498\\" y=\\"136\\">3</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"590\\" cy=\\"188\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"590\\" y=\\"188\\">4</text>\\n          </g>\\n        </svg>\\n        <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Legend</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list cf-diagram-legend__list--columns\\"\\n              role=\\"list\\"\\n              aria-label=\\"Legend\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"2\\"\\n                      width=\\"48\\"\\n                      height=\\"22\\"\\n                    ></rect>\\n                    <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n                      <svg\\n                        color=\\"var(--cf-color-text-secondary)\\"\\n                        viewBox=\\"0 0 24 24\\"\\n                        fill=\\"none\\"\\n                        stroke=\\"currentColor\\"\\n                        style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                        role=\\"presentation\\"\\n                        aria-hidden=\\"true\\"\\n                        focusable=\\"false\\"\\n                      >\\n                        <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                        <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n                      </svg>\\n                    </svg>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"4\\"\\n                      width=\\"48\\"\\n                      height=\\"18\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Service</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n                    ></path>\\n                    <path\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"ads3l-flow\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M2 13 L48 13\\"\\n                      marker-end=\\"url(#ads3l-flow)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"ads3l-bidir\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M6 13 L46 13\\"\\n                      marker-start=\\"url(#ads3l-bidir)\\"\\n                      marker-end=\\"url(#ads3l-bidir)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Environment</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <circle\\n                      class=\\"cf-connector__step-circle\\"\\n                      cx=\\"26\\"\\n                      cy=\\"13\\"\\n                      r=\\"10\\"\\n                    ></circle>\\n                    <text class=\\"cf-connector__step-number\\" x=\\"26\\" y=\\"13\\">\\n                      1\\n                    </text>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Step number</span>\\n              </li>\\n            </ul>\\n          </div>\\n        </div>\\n      </div>\\n      <ol class=\\"cf-architecture-diagram-slide__steps\\" aria-label=\\"Steps\\">\\n        <li class=\\"cf-architecture-diagram-slide__step\\">\\n          Business unit users connect from the business unit network.\\n        </li>\\n        <li class=\\"cf-architecture-diagram-slide__step\\">\\n          The VPN gateway receives traffic over the encrypted tunnel.\\n        </li>\\n        <li class=\\"cf-architecture-diagram-slide__step\\">\\n          The shared network routes the request to the container service.\\n        </li>\\n        <li class=\\"cf-architecture-diagram-slide__step\\">\\n          The container service reads the database.\\n        </li>\\n      </ol>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">12</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var it=t({Sample1:()=>g,Sample2:()=>_,Sample3:()=>v,__namedExportsOrder:()=>ot,default:()=>at}),at,g,_,v,ot;function st(){return(st=e((()=>{n(),at={render:r,title:`Components/Slides/Big number block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A big number block shows one very large figure with its label and its comparison for use on a slide.

\`.cf-big-number-block\``},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Show each key figure of a [\`metric-slide\`](?path=/docs/components-slides-metric-slide--docs).
- Show the one figure that is the message of a slide.

## When not to use

- A figure in an application: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs) or [\`metric-card\`](?path=/docs/components-cards-metric-card--docs).
- A trend over time: use [\`line-chart\`](?path=/docs/components-data-visualization-line-chart--docs) or [\`sparkline\`](?path=/docs/components-data-visualization-sparkline--docs).
- More than 6 figures on a slide: use [\`table-slide\`](?path=/docs/components-slides-table-slide--docs).

## Content rules

1. The figure has 8 characters or fewer, such as "$412K", "47", or "18 of 26".
2. The comparison states the direction and the amount in words: "Down 9 from September".
3. A better change shows an arrow and a dot. A worse change shows an arrow and a diamond. No change shows a bar.
4. The label names the unit: "Monthly cloud spend".
5. One figure per block. A slide has 3 to 6 blocks, or 1 hero block.

## Accessibility

- 1.4.1 Use of color: the comparison always has words and two shapes. The color is a third cue.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all), and [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all), in both modes.
- 1.3.1 Info and relationships: the label, the figure, and the comparison are read in that order.
- ARIA pattern: none.

## Related items

- [\`metric-slide\`](?path=/docs/components-slides-metric-slide--docs): the layout that places 3 to 6 blocks.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): the equivalent for a web page.
- [\`slide-source-line\`](?path=/docs/components-slides-slide-source-line--docs): the source of the figure.`,components:{},events:[]}}},g={name:`Spend down, better`,args:{innerHTML:`<div class="cf-big-number-block">
  <p class="cf-big-number-block__label">Monthly cloud spend</p>
  <p class="cf-big-number-block__value">$412K</p>
  <p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">
    Down $38K from September
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},_={name:`Hero size, worse`,args:{innerHTML:`<div class="cf-big-number-block cf-big-number-block--hero cf-big-number-block--centered">
  <p class="cf-big-number-block__label">Average days to close a finding</p>
  <p class="cf-big-number-block__value">12</p>
  <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--worse">
    Up 3 days from September
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},v={name:`Compact, no change, on brand`,args:{innerHTML:`<div class="cf-page-header-block">
  <div class="cf-page-header-block__bar">
    <div class="cf-container">
      <div class="cf-big-number-block cf-big-number-block--compact cf-big-number-block--on-brand">
        <p class="cf-big-number-block__label">Business units onboarded</p>
        <p class="cf-big-number-block__value">19</p>
        <p class="cf-big-number-block__comparison cf-big-number-block__comparison--flat">
          No change from September
        </p>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ot=[`Sample1`,`Sample2`,`Sample3`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "Spend down, better",
  "args": {
    "innerHTML": "<div class=\\"cf-big-number-block\\">\\n  <p class=\\"cf-big-number-block__label\\">Monthly cloud spend</p>\\n  <p class=\\"cf-big-number-block__value\\">$412K</p>\\n  <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better\\">\\n    Down $38K from September\\n  </p>\\n</div>"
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
  "name": "Hero size, worse",
  "args": {
    "innerHTML": "<div class=\\"cf-big-number-block cf-big-number-block--hero cf-big-number-block--centered\\">\\n  <p class=\\"cf-big-number-block__label\\">Average days to close a finding</p>\\n  <p class=\\"cf-big-number-block__value\\">12</p>\\n  <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--worse\\">\\n    Up 3 days from September\\n  </p>\\n</div>"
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
  "name": "Compact, no change, on brand",
  "args": {
    "innerHTML": "<div class=\\"cf-page-header-block\\">\\n  <div class=\\"cf-page-header-block__bar\\">\\n    <div class=\\"cf-container\\">\\n      <div class=\\"cf-big-number-block cf-big-number-block--compact cf-big-number-block--on-brand\\">\\n        <p class=\\"cf-big-number-block__label\\">Business units onboarded</p>\\n        <p class=\\"cf-big-number-block__value\\">19</p>\\n        <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--flat\\">\\n          No change from September\\n        </p>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...v.parameters?.docs?.source}}}})))()}var ct=t({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ut,default:()=>lt}),lt,y,b,x,ut;function dt(){return(dt=e((()=>{n(),lt={render:r,title:`Components/Slides/Capability map slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The capability map slide groups capabilities into 2 to 4 domains and states the status of each capability with a shape and a word.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Show which parts of the platform are in production, being built, or planned, such as identity, network, security, and cost.
- Show a program's coverage at one glance.

## When not to use

- Capabilities with dates: use [\`timeline-slide\`](?path=/docs/components-slides-timeline-slide--docs).
- More than 16 capabilities: show the domains and place the full map in an [\`appendix-slide\`](?path=/docs/components-slides-appendix-slide--docs).
- Scores or numbers per capability: use [\`table-slide\`](?path=/docs/components-slides-table-slide--docs).

## Content rules

1. The title states the finding: "9 of 16 platform capabilities are in production".
2. Example domains: "Identity and access", "Network", "Security and compliance", "Cost and operations".
3. Example capabilities: "Workforce SSO" (In production); "Shared VPC" (In production); "Private Service Connect" (Building); "Binary Authorization" (Planned); "Budget enforcement" (In production).
4. The title counts statuses from the cells. The count in the title matches the map.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, domains left to right (header, then capabilities top to bottom), legend, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: each domain is a heading with its capabilities as a list under it.
- 1.4.1 Use of color: status is a shape, a word, and a border style. Color adds nothing the others do not carry.
- ARIA pattern: none.

## Related items

- [\`timeline-slide\`](?path=/docs/components-slides-timeline-slide--docs): the schedule behind the statuses.
- [\`table-slide\`](?path=/docs/components-slides-table-slide--docs): scores.`,components:{},events:[]}}},y={name:`Four domains`,args:{innerHTML:`<section
  class="cf-slide-frame cf-capability-map-slide"
  aria-labelledby="slide-9-of-16-platform-capabilities-are-in-pro"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-9-of-16-platform-capabilities-are-in-pro"
    >
      9 of 16 platform capabilities are in production
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-capability-map-slide__map cf-capability-map-slide__map--cols-4">
      <section
        class="cf-capability-map-slide__domain"
        aria-label="Identity and access"
      >
        <h3 class="cf-capability-map-slide__domain-header">
          Identity and access
        </h3>
        <ul class="cf-capability-map-slide__cells" role="list">
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Workforce sign-on</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Group-based access</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Access reviews</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--planned">
            <p class="cf-capability-map-slide__name">Just-in-time access</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">
              Planned
            </span>
          </li>
        </ul>
      </section>
      <section class="cf-capability-map-slide__domain" aria-label="Network">
        <h3 class="cf-capability-map-slide__domain-header">Network</h3>
        <ul class="cf-capability-map-slide__cells" role="list">
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Shared network</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">VPN to on-premises</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--building">
            <p class="cf-capability-map-slide__name">Private service links</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--building">
              Building
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--planned">
            <p class="cf-capability-map-slide__name">Dedicated links</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">
              Planned
            </span>
          </li>
        </ul>
      </section>
      <section
        class="cf-capability-map-slide__domain"
        aria-label="Security and compliance"
      >
        <h3 class="cf-capability-map-slide__domain-header">
          Security and compliance
        </h3>
        <ul class="cf-capability-map-slide__cells" role="list">
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Organization policy</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Threat detection</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--building">
            <p class="cf-capability-map-slide__name">Vulnerability scanning</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--building">
              Building
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--planned">
            <p class="cf-capability-map-slide__name">Image signing</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">
              Planned
            </span>
          </li>
        </ul>
      </section>
      <section
        class="cf-capability-map-slide__domain"
        aria-label="Cost and operations"
      >
        <h3 class="cf-capability-map-slide__domain-header">
          Cost and operations
        </h3>
        <ul class="cf-capability-map-slide__cells" role="list">
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Budget enforcement</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Billing export</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--building">
            <p class="cf-capability-map-slide__name">Cost anomaly alerts</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--building">
              Building
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--not-planned">
            <p class="cf-capability-map-slide__name">Chargeback reports</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--not-planned">
              Not planned
            </span>
          </li>
        </ul>
      </section>
    </div>
    <ul
      class="cf-capability-map-slide__legend"
      role="list"
      aria-label="Status legend"
    >
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--in-production" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">In
        production</span>
      </li>
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--building" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--building">Building</span>
      </li>
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--planned" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">Planned</span>
      </li>
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--not-planned" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--not-planned">Not
        planned</span>
      </li>
    </ul>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">10</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},b={name:`Two domains`,args:{innerHTML:`<section
  class="cf-slide-frame cf-capability-map-slide"
  aria-labelledby="slide-5-of-8-platform-capabilities-are-in-prod"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-5-of-8-platform-capabilities-are-in-prod"
    >
      5 of 8 platform capabilities are in production
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-capability-map-slide__map cf-capability-map-slide__map--cols-2">
      <section
        class="cf-capability-map-slide__domain"
        aria-label="Identity and access"
      >
        <h3 class="cf-capability-map-slide__domain-header">
          Identity and access
        </h3>
        <ul class="cf-capability-map-slide__cells" role="list">
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Workforce sign-on</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Group-based access</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Access reviews</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--planned">
            <p class="cf-capability-map-slide__name">Just-in-time access</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">
              Planned
            </span>
          </li>
        </ul>
      </section>
      <section class="cf-capability-map-slide__domain" aria-label="Network">
        <h3 class="cf-capability-map-slide__domain-header">Network</h3>
        <ul class="cf-capability-map-slide__cells" role="list">
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Shared network</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">VPN to on-premises</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--building">
            <p class="cf-capability-map-slide__name">Private service links</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--building">
              Building
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--planned">
            <p class="cf-capability-map-slide__name">Dedicated links</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">
              Planned
            </span>
          </li>
        </ul>
      </section>
    </div>
    <ul
      class="cf-capability-map-slide__legend"
      role="list"
      aria-label="Status legend"
    >
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--in-production" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">In
        production</span>
      </li>
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--building" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--building">Building</span>
      </li>
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--planned" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">Planned</span>
      </li>
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--not-planned" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--not-planned">Not
        planned</span>
      </li>
    </ul>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">10</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},x={name:`Three domains`,args:{innerHTML:`<section
  class="cf-slide-frame cf-capability-map-slide"
  aria-labelledby="slide-7-of-12-platform-capabilities-are-in-pro"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-7-of-12-platform-capabilities-are-in-pro"
    >
      7 of 12 platform capabilities are in production
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-capability-map-slide__map cf-capability-map-slide__map--cols-3">
      <section
        class="cf-capability-map-slide__domain"
        aria-label="Identity and access"
      >
        <h3 class="cf-capability-map-slide__domain-header">
          Identity and access
        </h3>
        <ul class="cf-capability-map-slide__cells" role="list">
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Workforce sign-on</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Group-based access</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Access reviews</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--planned">
            <p class="cf-capability-map-slide__name">Just-in-time access</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">
              Planned
            </span>
          </li>
        </ul>
      </section>
      <section class="cf-capability-map-slide__domain" aria-label="Network">
        <h3 class="cf-capability-map-slide__domain-header">Network</h3>
        <ul class="cf-capability-map-slide__cells" role="list">
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Shared network</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">VPN to on-premises</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--building">
            <p class="cf-capability-map-slide__name">Private service links</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--building">
              Building
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--planned">
            <p class="cf-capability-map-slide__name">Dedicated links</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">
              Planned
            </span>
          </li>
        </ul>
      </section>
      <section
        class="cf-capability-map-slide__domain"
        aria-label="Security and compliance"
      >
        <h3 class="cf-capability-map-slide__domain-header">
          Security and compliance
        </h3>
        <ul class="cf-capability-map-slide__cells" role="list">
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Organization policy</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production">
            <p class="cf-capability-map-slide__name">Threat detection</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">
              In production
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--building">
            <p class="cf-capability-map-slide__name">Vulnerability scanning</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--building">
              Building
            </span>
          </li>
          <li class="cf-capability-map-slide__cell cf-capability-map-slide__cell--planned">
            <p class="cf-capability-map-slide__name">Image signing</p>
            <span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">
              Planned
            </span>
          </li>
        </ul>
      </section>
    </div>
    <ul
      class="cf-capability-map-slide__legend"
      role="list"
      aria-label="Status legend"
    >
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--in-production" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--in-production">In
        production</span>
      </li>
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--building" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--building">Building</span>
      </li>
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--planned" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--planned">Planned</span>
      </li>
      <li class="cf-capability-map-slide__legend-item">
        <span class="cf-capability-map-slide__swatch cf-capability-map-slide__swatch--not-planned" aria-hidden="true"></span><span class="cf-capability-map-slide__status cf-capability-map-slide__status--not-planned">Not
        planned</span>
      </li>
    </ul>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">7</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ut=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Four domains",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-capability-map-slide\\"\\n  aria-labelledby=\\"slide-9-of-16-platform-capabilities-are-in-pro\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-9-of-16-platform-capabilities-are-in-pro\\"\\n    >\\n      9 of 16 platform capabilities are in production\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-capability-map-slide__map cf-capability-map-slide__map--cols-4\\">\\n      <section\\n        class=\\"cf-capability-map-slide__domain\\"\\n        aria-label=\\"Identity and access\\"\\n      >\\n        <h3 class=\\"cf-capability-map-slide__domain-header\\">\\n          Identity and access\\n        </h3>\\n        <ul class=\\"cf-capability-map-slide__cells\\" role=\\"list\\">\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Workforce sign-on</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Group-based access</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Access reviews</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--planned\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Just-in-time access</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">\\n              Planned\\n            </span>\\n          </li>\\n        </ul>\\n      </section>\\n      <section class=\\"cf-capability-map-slide__domain\\" aria-label=\\"Network\\">\\n        <h3 class=\\"cf-capability-map-slide__domain-header\\">Network</h3>\\n        <ul class=\\"cf-capability-map-slide__cells\\" role=\\"list\\">\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Shared network</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">VPN to on-premises</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--building\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Private service links</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--building\\">\\n              Building\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--planned\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Dedicated links</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">\\n              Planned\\n            </span>\\n          </li>\\n        </ul>\\n      </section>\\n      <section\\n        class=\\"cf-capability-map-slide__domain\\"\\n        aria-label=\\"Security and compliance\\"\\n      >\\n        <h3 class=\\"cf-capability-map-slide__domain-header\\">\\n          Security and compliance\\n        </h3>\\n        <ul class=\\"cf-capability-map-slide__cells\\" role=\\"list\\">\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Organization policy</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Threat detection</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--building\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Vulnerability scanning</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--building\\">\\n              Building\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--planned\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Image signing</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">\\n              Planned\\n            </span>\\n          </li>\\n        </ul>\\n      </section>\\n      <section\\n        class=\\"cf-capability-map-slide__domain\\"\\n        aria-label=\\"Cost and operations\\"\\n      >\\n        <h3 class=\\"cf-capability-map-slide__domain-header\\">\\n          Cost and operations\\n        </h3>\\n        <ul class=\\"cf-capability-map-slide__cells\\" role=\\"list\\">\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Budget enforcement</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Billing export</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--building\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Cost anomaly alerts</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--building\\">\\n              Building\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--not-planned\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Chargeback reports</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--not-planned\\">\\n              Not planned\\n            </span>\\n          </li>\\n        </ul>\\n      </section>\\n    </div>\\n    <ul\\n      class=\\"cf-capability-map-slide__legend\\"\\n      role=\\"list\\"\\n      aria-label=\\"Status legend\\"\\n    >\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--in-production\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">In\\n        production</span>\\n      </li>\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--building\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--building\\">Building</span>\\n      </li>\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--planned\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">Planned</span>\\n      </li>\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--not-planned\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--not-planned\\">Not\\n        planned</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">10</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Two domains",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-capability-map-slide\\"\\n  aria-labelledby=\\"slide-5-of-8-platform-capabilities-are-in-prod\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-5-of-8-platform-capabilities-are-in-prod\\"\\n    >\\n      5 of 8 platform capabilities are in production\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-capability-map-slide__map cf-capability-map-slide__map--cols-2\\">\\n      <section\\n        class=\\"cf-capability-map-slide__domain\\"\\n        aria-label=\\"Identity and access\\"\\n      >\\n        <h3 class=\\"cf-capability-map-slide__domain-header\\">\\n          Identity and access\\n        </h3>\\n        <ul class=\\"cf-capability-map-slide__cells\\" role=\\"list\\">\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Workforce sign-on</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Group-based access</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Access reviews</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--planned\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Just-in-time access</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">\\n              Planned\\n            </span>\\n          </li>\\n        </ul>\\n      </section>\\n      <section class=\\"cf-capability-map-slide__domain\\" aria-label=\\"Network\\">\\n        <h3 class=\\"cf-capability-map-slide__domain-header\\">Network</h3>\\n        <ul class=\\"cf-capability-map-slide__cells\\" role=\\"list\\">\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Shared network</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">VPN to on-premises</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--building\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Private service links</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--building\\">\\n              Building\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--planned\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Dedicated links</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">\\n              Planned\\n            </span>\\n          </li>\\n        </ul>\\n      </section>\\n    </div>\\n    <ul\\n      class=\\"cf-capability-map-slide__legend\\"\\n      role=\\"list\\"\\n      aria-label=\\"Status legend\\"\\n    >\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--in-production\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">In\\n        production</span>\\n      </li>\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--building\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--building\\">Building</span>\\n      </li>\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--planned\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">Planned</span>\\n      </li>\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--not-planned\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--not-planned\\">Not\\n        planned</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">10</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Three domains",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-capability-map-slide\\"\\n  aria-labelledby=\\"slide-7-of-12-platform-capabilities-are-in-pro\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-7-of-12-platform-capabilities-are-in-pro\\"\\n    >\\n      7 of 12 platform capabilities are in production\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-capability-map-slide__map cf-capability-map-slide__map--cols-3\\">\\n      <section\\n        class=\\"cf-capability-map-slide__domain\\"\\n        aria-label=\\"Identity and access\\"\\n      >\\n        <h3 class=\\"cf-capability-map-slide__domain-header\\">\\n          Identity and access\\n        </h3>\\n        <ul class=\\"cf-capability-map-slide__cells\\" role=\\"list\\">\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Workforce sign-on</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Group-based access</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Access reviews</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--planned\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Just-in-time access</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">\\n              Planned\\n            </span>\\n          </li>\\n        </ul>\\n      </section>\\n      <section class=\\"cf-capability-map-slide__domain\\" aria-label=\\"Network\\">\\n        <h3 class=\\"cf-capability-map-slide__domain-header\\">Network</h3>\\n        <ul class=\\"cf-capability-map-slide__cells\\" role=\\"list\\">\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Shared network</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">VPN to on-premises</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--building\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Private service links</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--building\\">\\n              Building\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--planned\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Dedicated links</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">\\n              Planned\\n            </span>\\n          </li>\\n        </ul>\\n      </section>\\n      <section\\n        class=\\"cf-capability-map-slide__domain\\"\\n        aria-label=\\"Security and compliance\\"\\n      >\\n        <h3 class=\\"cf-capability-map-slide__domain-header\\">\\n          Security and compliance\\n        </h3>\\n        <ul class=\\"cf-capability-map-slide__cells\\" role=\\"list\\">\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Organization policy</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--in-production\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Threat detection</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">\\n              In production\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--building\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Vulnerability scanning</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--building\\">\\n              Building\\n            </span>\\n          </li>\\n          <li class=\\"cf-capability-map-slide__cell cf-capability-map-slide__cell--planned\\">\\n            <p class=\\"cf-capability-map-slide__name\\">Image signing</p>\\n            <span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">\\n              Planned\\n            </span>\\n          </li>\\n        </ul>\\n      </section>\\n    </div>\\n    <ul\\n      class=\\"cf-capability-map-slide__legend\\"\\n      role=\\"list\\"\\n      aria-label=\\"Status legend\\"\\n    >\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--in-production\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--in-production\\">In\\n        production</span>\\n      </li>\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--building\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--building\\">Building</span>\\n      </li>\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--planned\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--planned\\">Planned</span>\\n      </li>\\n      <li class=\\"cf-capability-map-slide__legend-item\\">\\n        <span class=\\"cf-capability-map-slide__swatch cf-capability-map-slide__swatch--not-planned\\" aria-hidden=\\"true\\"></span><span class=\\"cf-capability-map-slide__status cf-capability-map-slide__status--not-planned\\">Not\\n        planned</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">7</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}var en=t({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>nn,default:()=>tn}),tn,S,C,w,nn;function rn(){return(rn=e((()=>{n(),tn={render:r,title:`Components/Slides/Chart slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The chart slide presents one chart under a title that states its finding, with direct labels, an annotation, and a source.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Show a trend, a comparison, or a distribution that supports one finding.
- Show how a measure changed over 2026, such as production workloads by month.

## When not to use

- A few key numbers: use [\`metric-slide\`](?path=/docs/components-slides-metric-slide--docs).
- Exact values that readers look up: use [\`table-slide\`](?path=/docs/components-slides-table-slide--docs).
- Two charts: use 2 slides, or [\`two-column-slide\`](?path=/docs/components-slides-two-column-slide--docs) with one chart and one list.

## Content rules

1. The title states what the chart shows: "Production workloads grew from 6 to 47 between January and October 2026".
2. The axis titles state the unit: "Workloads in production" and "Month, 2026".
3. A bar chart starts at zero. Time runs from left to right. Categories are ordered by value unless they have a natural order.
4. The annotation says why the line moved: "Harbor Supply Company and Northgate Clinic moved 22 workloads in June and July."
5. The alt text states the finding and gives the first and last values.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, chart, annotation, source line, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.1.1 Non-text content: the chart has alt text that states the main finding. The data table is in the speaker notes or an appendix slide.
- 1.4.1 Use of color: marks are distinguished by direct labels, markers, or patterns in addition to color.
- 1.4.11 Non-text contrast: marks are 3:1 or more against the slide.
- ARIA pattern: none.

## Related items

- [\`metric-slide\`](?path=/docs/components-slides-metric-slide--docs): the headline numbers behind the chart.
- [\`appendix-slide\`](?path=/docs/components-slides-appendix-slide--docs): holds the data table.`,components:{},events:[]}}},S={name:`Chart with annotation`,args:{innerHTML:`<section
  class="cf-slide-frame cf-chart-slide"
  aria-labelledby="slide-production-workloads-grew-from-6-to-47-i"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-production-workloads-grew-from-6-to-47-i"
    >
      Production workloads grew from 6 to 47 in 2026
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-chart-slide__layout cf-chart-slide__layout--annotated">
      <figure class="cf-chart-slide__figure">
        <cf-column-chart
          data-inner="workloads"
          label="Workloads in production by month, 2026"
          format="number"
          size="lg"
          hide-table
          color="1"
          category-label="Month, 2026"
          value-label="Workloads in production"
          summary="Production workloads grew from 6 in January to 47 in October 2026."
        ></cf-column-chart>
      </figure>
      <aside
        class="cf-chart-slide__annotation"
        aria-label="Why the number moved"
      >
        <h3 class="cf-chart-slide__annotation-heading">Why it moved</h3>
        <p class="cf-chart-slide__annotation-text">
          The records team and the permits team moved 12 workloads in June and
          July.
        </p>
      </aside>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Cloud project
      inventory, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">7</p>
    </div>
  </footer>
</section>`,innerSettings:{workloads:{data:[{label:`Jan`,value:6},{label:`Feb`,value:9},{label:`Mar`,value:13},{label:`Apr`,value:18},{label:`May`,value:22},{label:`Jun`,value:29},{label:`Jul`,value:34},{label:`Aug`,value:38},{label:`Sep`,value:43},{label:`Oct`,value:47}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C={name:`Full width chart`,args:{innerHTML:`<section
  class="cf-slide-frame cf-chart-slide"
  aria-labelledby="slide-production-workloads-grew-every-month-of"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-production-workloads-grew-every-month-of"
    >
      Production workloads grew every month of 2026
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-chart-slide__layout">
      <figure class="cf-chart-slide__figure">
        <cf-column-chart
          data-inner="workloads"
          label="Workloads in production by month, 2026"
          format="number"
          size="lg"
          hide-table
          color="1"
          category-label="Month, 2026"
          value-label="Workloads in production"
          summary="Production workloads grew from 6 in January to 47 in October 2026."
        ></cf-column-chart>
      </figure>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Cloud project
      inventory, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">8</p>
    </div>
  </footer>
</section>`,innerSettings:{workloads:{data:[{label:`Jan`,value:6},{label:`Feb`,value:9},{label:`Mar`,value:13},{label:`Apr`,value:18},{label:`May`,value:22},{label:`Jun`,value:29},{label:`Jul`,value:34},{label:`Aug`,value:38},{label:`Sep`,value:43},{label:`Oct`,value:47}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},w={name:`Currency chart with a spike`,args:{innerHTML:`<section
  class="cf-slide-frame cf-chart-slide"
  aria-labelledby="slide-daily-cloud-spend-stayed-under-the-4-000"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-daily-cloud-spend-stayed-under-the-4-000"
    >
      Daily cloud spend stayed under the $4,000 budget except once
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-chart-slide__layout cf-chart-slide__layout--annotated">
      <figure class="cf-chart-slide__figure">
        <cf-column-chart
          data-inner="spend"
          label="Daily cloud spend, October 2026"
          format="currency"
          size="lg"
          hide-table
          color="1"
          category-label="Date"
          value-label="Spend"
          summary="Daily spend ranged from $3,120 to $3,470, and reached $4,860 on October 14, 2026."
        ></cf-column-chart>
      </figure>
      <aside
        class="cf-chart-slide__annotation"
        aria-label="Why the number moved"
      >
        <h3 class="cf-chart-slide__annotation-heading">Why it moved</h3>
        <p class="cf-chart-slide__annotation-text">
          Spend passed $4,000 once, on October 14, during the records team data
          load.
        </p>
      </aside>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Cloud billing
      export, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">9</p>
    </div>
  </footer>
</section>`,innerSettings:{spend:{data:[{label:`Oct 5`,value:3120},{label:`Oct 6`,value:3260},{label:`Oct 7`,value:3300},{label:`Oct 8`,value:3380},{label:`Oct 9`,value:3350},{label:`Oct 12`,value:3470},{label:`Oct 13`,value:3390},{label:`Oct 14`,value:4860},{label:`Oct 15`,value:3410},{label:`Oct 16`,value:3220}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},nn=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Chart with annotation",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-chart-slide\\"\\n  aria-labelledby=\\"slide-production-workloads-grew-from-6-to-47-i\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-production-workloads-grew-from-6-to-47-i\\"\\n    >\\n      Production workloads grew from 6 to 47 in 2026\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-chart-slide__layout cf-chart-slide__layout--annotated\\">\\n      <figure class=\\"cf-chart-slide__figure\\">\\n        <cf-column-chart\\n          data-inner=\\"workloads\\"\\n          label=\\"Workloads in production by month, 2026\\"\\n          format=\\"number\\"\\n          size=\\"lg\\"\\n          hide-table\\n          color=\\"1\\"\\n          category-label=\\"Month, 2026\\"\\n          value-label=\\"Workloads in production\\"\\n          summary=\\"Production workloads grew from 6 in January to 47 in October 2026.\\"\\n        ></cf-column-chart>\\n      </figure>\\n      <aside\\n        class=\\"cf-chart-slide__annotation\\"\\n        aria-label=\\"Why the number moved\\"\\n      >\\n        <h3 class=\\"cf-chart-slide__annotation-heading\\">Why it moved</h3>\\n        <p class=\\"cf-chart-slide__annotation-text\\">\\n          The records team and the permits team moved 12 workloads in June and\\n          July.\\n        </p>\\n      </aside>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud project\\n      inventory, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">7</p>\\n    </div>\\n  </footer>\\n</section>",
    "innerSettings": {
      "workloads": {
        "data": [
          {
            "label": "Jan",
            "value": 6
          },
          {
            "label": "Feb",
            "value": 9
          },
          {
            "label": "Mar",
            "value": 13
          },
          {
            "label": "Apr",
            "value": 18
          },
          {
            "label": "May",
            "value": 22
          },
          {
            "label": "Jun",
            "value": 29
          },
          {
            "label": "Jul",
            "value": 34
          },
          {
            "label": "Aug",
            "value": 38
          },
          {
            "label": "Sep",
            "value": 43
          },
          {
            "label": "Oct",
            "value": 47
          }
        ]
      }
    }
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
  "name": "Full width chart",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-chart-slide\\"\\n  aria-labelledby=\\"slide-production-workloads-grew-every-month-of\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-production-workloads-grew-every-month-of\\"\\n    >\\n      Production workloads grew every month of 2026\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-chart-slide__layout\\">\\n      <figure class=\\"cf-chart-slide__figure\\">\\n        <cf-column-chart\\n          data-inner=\\"workloads\\"\\n          label=\\"Workloads in production by month, 2026\\"\\n          format=\\"number\\"\\n          size=\\"lg\\"\\n          hide-table\\n          color=\\"1\\"\\n          category-label=\\"Month, 2026\\"\\n          value-label=\\"Workloads in production\\"\\n          summary=\\"Production workloads grew from 6 in January to 47 in October 2026.\\"\\n        ></cf-column-chart>\\n      </figure>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud project\\n      inventory, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">8</p>\\n    </div>\\n  </footer>\\n</section>",
    "innerSettings": {
      "workloads": {
        "data": [
          {
            "label": "Jan",
            "value": 6
          },
          {
            "label": "Feb",
            "value": 9
          },
          {
            "label": "Mar",
            "value": 13
          },
          {
            "label": "Apr",
            "value": 18
          },
          {
            "label": "May",
            "value": 22
          },
          {
            "label": "Jun",
            "value": 29
          },
          {
            "label": "Jul",
            "value": 34
          },
          {
            "label": "Aug",
            "value": 38
          },
          {
            "label": "Sep",
            "value": 43
          },
          {
            "label": "Oct",
            "value": 47
          }
        ]
      }
    }
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Currency chart with a spike",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-chart-slide\\"\\n  aria-labelledby=\\"slide-daily-cloud-spend-stayed-under-the-4-000\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-daily-cloud-spend-stayed-under-the-4-000\\"\\n    >\\n      Daily cloud spend stayed under the $4,000 budget except once\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-chart-slide__layout cf-chart-slide__layout--annotated\\">\\n      <figure class=\\"cf-chart-slide__figure\\">\\n        <cf-column-chart\\n          data-inner=\\"spend\\"\\n          label=\\"Daily cloud spend, October 2026\\"\\n          format=\\"currency\\"\\n          size=\\"lg\\"\\n          hide-table\\n          color=\\"1\\"\\n          category-label=\\"Date\\"\\n          value-label=\\"Spend\\"\\n          summary=\\"Daily spend ranged from $3,120 to $3,470, and reached $4,860 on October 14, 2026.\\"\\n        ></cf-column-chart>\\n      </figure>\\n      <aside\\n        class=\\"cf-chart-slide__annotation\\"\\n        aria-label=\\"Why the number moved\\"\\n      >\\n        <h3 class=\\"cf-chart-slide__annotation-heading\\">Why it moved</h3>\\n        <p class=\\"cf-chart-slide__annotation-text\\">\\n          Spend passed $4,000 once, on October 14, during the records team data\\n          load.\\n        </p>\\n      </aside>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud billing\\n      export, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">9</p>\\n    </div>\\n  </footer>\\n</section>",
    "innerSettings": {
      "spend": {
        "data": [
          {
            "label": "Oct 5",
            "value": 3120
          },
          {
            "label": "Oct 6",
            "value": 3260
          },
          {
            "label": "Oct 7",
            "value": 3300
          },
          {
            "label": "Oct 8",
            "value": 3380
          },
          {
            "label": "Oct 9",
            "value": 3350
          },
          {
            "label": "Oct 12",
            "value": 3470
          },
          {
            "label": "Oct 13",
            "value": 3390
          },
          {
            "label": "Oct 14",
            "value": 4860
          },
          {
            "label": "Oct 15",
            "value": 3410
          },
          {
            "label": "Oct 16",
            "value": 3220
          }
        ]
      }
    }
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}var an=t({Sample1:()=>T,Sample2:()=>E,Sample3:()=>D,__namedExportsOrder:()=>sn,default:()=>on}),on,T,E,D,sn;function cn(){return(cn=e((()=>{n(),on={render:r,title:`Components/Slides/Closing slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The closing slide ends a deck with 3 takeaways or the decision requested, the next steps with owners and dates, and the contact for questions.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- End every deck that asks for a decision, an approval, or a follow-up.
- Leave the audience with the actions and the people responsible.

## When not to use

- Supporting detail after the end of the talk: use [\`appendix-slide\`](?path=/docs/components-slides-appendix-slide--docs).
- A "Thank you" slide with no content: leave it out. The last slide always carries takeaways or next steps.
- The first slide of a deck: use [\`title-slide\`](?path=/docs/components-slides-title-slide--docs).

## Content rules

1. The title states the ask or the conclusion: "Approve the 2027 migration plan for 3 more accounts".
2. Takeaways are complete statements with a figure: "47 workloads run in production in the landing zone".
3. Each next step starts with a verb and names one deliverable: "Sign the cutover plan".
4. The owner is a role or team: "Example Company support team", "Chief technology officer". The date reads "November 20, 2026".
5. The contact reads "Riley Morgan, support team lead, examplecompany_support@example.com".
6. The slide has no "Thank you" or "Questions?" heading.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, left list, next steps table by row, contact, logo, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 1.4.1 Use of color: no meaning rests on color alone. Status words and shapes accompany any color.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: the next steps table has a header row and real table markup.
- 1.1.1 Non-text content: the logo has alt text "Example Company" or the account name.
- ARIA pattern: none.

## Related items

- [\`appendix-slide\`](?path=/docs/components-slides-appendix-slide--docs): follows this slide.
- [\`table-slide\`](?path=/docs/components-slides-table-slide--docs): the layout of a larger table.`,components:{},events:[]}}},T={name:`Takeaways and next steps`,args:{innerHTML:`<section
  class="cf-slide-frame cf-closing-slide"
  aria-labelledby="slide-approve-the-2027-migration-plan-for-3-mo"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-approve-the-2027-migration-plan-for-3-mo"
    >
      Approve the 2027 migration plan for 3 more business units
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-closing-slide__columns">
      <section class="cf-closing-slide__panel" aria-labelledby="closing-left">
        <h3 class="cf-closing-slide__heading" id="closing-left">Takeaways</h3>
        <ul class="cf-closing-slide__list" role="list">
          <li class="cf-closing-slide__item">
            47 workloads run in production in the landing zone.
          </li>
          <li class="cf-closing-slide__item">
            7 of 19 business units have moved a system.
          </li>
          <li class="cf-closing-slide__item">
            Spend is at 88 percent of the annual budget.
          </li>
        </ul>
      </section>
      <section class="cf-closing-slide__panel" aria-labelledby="closing-steps">
        <h3 class="cf-closing-slide__heading" id="closing-steps">Next steps</h3>
        <div
          class="cf-table__wrapper"
          tabindex="0"
          role="region"
          aria-label="Next steps"
        >
          <table
            class="cf-table cf-table--stacked cf-closing-slide__table"
            role="table"
          >
            <thead class="cf-table__head" role="rowgroup">
              <tr class="cf-table__row" role="row">
                <th
                  scope="col"
                  class="cf-table__header-cell"
                  role="columnheader"
                >
                  Action
                </th>
                <th
                  scope="col"
                  class="cf-table__header-cell"
                  role="columnheader"
                >
                  Owner
                </th>
                <th
                  scope="col"
                  class="cf-table__header-cell"
                  role="columnheader"
                >
                  Date
                </th>
              </tr>
            </thead>
            <tbody class="cf-table__body" role="rowgroup">
              <tr class="cf-table__row" role="row">
                <th
                  scope="row"
                  class="cf-table__cell cf-table__cell--row-header"
                  role="rowheader"
                >
                  Sign the records team cutover plan
                </th>
                <td class="cf-table__cell" data-label="Owner" role="cell">
                  Records team director
                </td>
                <td class="cf-table__cell" data-label="Date" role="cell">
                  November 20, 2026
                </td>
              </tr>
              <tr class="cf-table__row" role="row">
                <th
                  scope="row"
                  class="cf-table__cell cf-table__cell--row-header"
                  role="rowheader"
                >
                  Close the 4 critical findings
                </th>
                <td class="cf-table__cell" data-label="Owner" role="cell">
                  Platform team
                </td>
                <td class="cf-table__cell" data-label="Date" role="cell">
                  December 4, 2026
                </td>
              </tr>
              <tr class="cf-table__row" role="row">
                <th
                  scope="row"
                  class="cf-table__cell cf-table__cell--row-header"
                  role="rowheader"
                >
                  Schedule the storefront cutover
                </th>
                <td class="cf-table__cell" data-label="Owner" role="cell">
                  Platform team
                </td>
                <td class="cf-table__cell" data-label="Date" role="cell">
                  December 8, 2026
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
    <div class="cf-closing-slide__contact">
      <p class="cf-closing-slide__person">
        <span class="cf-closing-slide__name">Alex Morgan</span>, Platform team
        lead, platform-team@example.test
      </p>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">16</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},E={name:`Decision requested`,args:{innerHTML:`<section
  class="cf-slide-frame cf-closing-slide"
  aria-labelledby="slide-approve-the-2027-migration-budget-for-3-"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-approve-the-2027-migration-budget-for-3-"
    >
      Approve the 2027 migration budget for 3 business units
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-closing-slide__columns">
      <section class="cf-closing-slide__panel" aria-labelledby="closing-left-2">
        <h3 class="cf-closing-slide__heading" id="closing-left-2">
          Decision requested
        </h3>
        <p class="cf-closing-slide__decision">
          Approve the 2027 migration budget of $1,250,000 at the December 3,
          2026 steering committee.
        </p>
      </section>
      <section
        class="cf-closing-slide__panel"
        aria-labelledby="closing-steps-2"
      >
        <h3 class="cf-closing-slide__heading" id="closing-steps-2">
          Next steps
        </h3>
        <div
          class="cf-table__wrapper"
          tabindex="0"
          role="region"
          aria-label="Next steps"
        >
          <table
            class="cf-table cf-table--stacked cf-closing-slide__table"
            role="table"
          >
            <thead class="cf-table__head" role="rowgroup">
              <tr class="cf-table__row" role="row">
                <th
                  scope="col"
                  class="cf-table__header-cell"
                  role="columnheader"
                >
                  Action
                </th>
                <th
                  scope="col"
                  class="cf-table__header-cell"
                  role="columnheader"
                >
                  Owner
                </th>
                <th
                  scope="col"
                  class="cf-table__header-cell"
                  role="columnheader"
                >
                  Date
                </th>
              </tr>
            </thead>
            <tbody class="cf-table__body" role="rowgroup">
              <tr class="cf-table__row" role="row">
                <th
                  scope="row"
                  class="cf-table__cell cf-table__cell--row-header"
                  role="rowheader"
                >
                  Sign the records team cutover plan
                </th>
                <td class="cf-table__cell" data-label="Owner" role="cell">
                  Records team director
                </td>
                <td class="cf-table__cell" data-label="Date" role="cell">
                  November 20, 2026
                </td>
              </tr>
              <tr class="cf-table__row" role="row">
                <th
                  scope="row"
                  class="cf-table__cell cf-table__cell--row-header"
                  role="rowheader"
                >
                  Close the 4 critical findings
                </th>
                <td class="cf-table__cell" data-label="Owner" role="cell">
                  Platform team
                </td>
                <td class="cf-table__cell" data-label="Date" role="cell">
                  December 4, 2026
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
    <div class="cf-closing-slide__contact">
      <p class="cf-closing-slide__person">
        <span class="cf-closing-slide__name">Alex Morgan</span>, Platform team
        lead, platform-team@example.test
      </p>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">18</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},D={name:`Brand closing slide`,args:{innerHTML:`<section
  class="cf-slide-frame cf-slide-frame--brand cf-closing-slide cf-closing-slide--brand"
  aria-labelledby="slide-approve-the-2027-migration-plan-for-3-mo-3"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-approve-the-2027-migration-plan-for-3-mo-3"
    >
      Approve the 2027 migration plan for 3 more business units
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-closing-slide__columns">
      <section class="cf-closing-slide__panel" aria-labelledby="closing-left-3">
        <h3 class="cf-closing-slide__heading" id="closing-left-3">
          Decision requested
        </h3>
        <p class="cf-closing-slide__decision">
          Approve the 2027 migration budget of $1,250,000 at the December 3,
          2026 steering committee.
        </p>
      </section>
      <section
        class="cf-closing-slide__panel"
        aria-labelledby="closing-steps-3"
      >
        <h3 class="cf-closing-slide__heading" id="closing-steps-3">
          Next steps
        </h3>
        <div
          class="cf-table__wrapper"
          tabindex="0"
          role="region"
          aria-label="Next steps"
        >
          <table
            class="cf-table cf-table--stacked cf-closing-slide__table"
            role="table"
          >
            <thead class="cf-table__head" role="rowgroup">
              <tr class="cf-table__row" role="row">
                <th
                  scope="col"
                  class="cf-table__header-cell"
                  role="columnheader"
                >
                  Action
                </th>
                <th
                  scope="col"
                  class="cf-table__header-cell"
                  role="columnheader"
                >
                  Owner
                </th>
                <th
                  scope="col"
                  class="cf-table__header-cell"
                  role="columnheader"
                >
                  Date
                </th>
              </tr>
            </thead>
            <tbody class="cf-table__body" role="rowgroup">
              <tr class="cf-table__row" role="row">
                <th
                  scope="row"
                  class="cf-table__cell cf-table__cell--row-header"
                  role="rowheader"
                >
                  Sign the records team cutover plan
                </th>
                <td class="cf-table__cell" data-label="Owner" role="cell">
                  Records team director
                </td>
                <td class="cf-table__cell" data-label="Date" role="cell">
                  November 20, 2026
                </td>
              </tr>
              <tr class="cf-table__row" role="row">
                <th
                  scope="row"
                  class="cf-table__cell cf-table__cell--row-header"
                  role="rowheader"
                >
                  Close the 4 critical findings
                </th>
                <td class="cf-table__cell" data-label="Owner" role="cell">
                  Platform team
                </td>
                <td class="cf-table__cell" data-label="Date" role="cell">
                  December 4, 2026
                </td>
              </tr>
              <tr class="cf-table__row" role="row">
                <th
                  scope="row"
                  class="cf-table__cell cf-table__cell--row-header"
                  role="rowheader"
                >
                  Schedule the storefront cutover
                </th>
                <td class="cf-table__cell" data-label="Owner" role="cell">
                  Platform team
                </td>
                <td class="cf-table__cell" data-label="Date" role="cell">
                  December 8, 2026
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
    <div class="cf-closing-slide__contact">
      <p class="cf-closing-slide__person">
        <span class="cf-closing-slide__name">Alex Morgan</span>, Platform team
        lead, platform-team@example.test
      </p>
    </div>
  </div>
  <footer class="cf-slide-footer cf-slide-footer--on-brand">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number cf-slide-number--on-brand">16</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},sn=[`Sample1`,`Sample2`,`Sample3`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Takeaways and next steps",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-closing-slide\\"\\n  aria-labelledby=\\"slide-approve-the-2027-migration-plan-for-3-mo\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-approve-the-2027-migration-plan-for-3-mo\\"\\n    >\\n      Approve the 2027 migration plan for 3 more business units\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-closing-slide__columns\\">\\n      <section class=\\"cf-closing-slide__panel\\" aria-labelledby=\\"closing-left\\">\\n        <h3 class=\\"cf-closing-slide__heading\\" id=\\"closing-left\\">Takeaways</h3>\\n        <ul class=\\"cf-closing-slide__list\\" role=\\"list\\">\\n          <li class=\\"cf-closing-slide__item\\">\\n            47 workloads run in production in the landing zone.\\n          </li>\\n          <li class=\\"cf-closing-slide__item\\">\\n            7 of 19 business units have moved a system.\\n          </li>\\n          <li class=\\"cf-closing-slide__item\\">\\n            Spend is at 88 percent of the annual budget.\\n          </li>\\n        </ul>\\n      </section>\\n      <section class=\\"cf-closing-slide__panel\\" aria-labelledby=\\"closing-steps\\">\\n        <h3 class=\\"cf-closing-slide__heading\\" id=\\"closing-steps\\">Next steps</h3>\\n        <div\\n          class=\\"cf-table__wrapper\\"\\n          tabindex=\\"0\\"\\n          role=\\"region\\"\\n          aria-label=\\"Next steps\\"\\n        >\\n          <table\\n            class=\\"cf-table cf-table--stacked cf-closing-slide__table\\"\\n            role=\\"table\\"\\n          >\\n            <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"col\\"\\n                  class=\\"cf-table__header-cell\\"\\n                  role=\\"columnheader\\"\\n                >\\n                  Action\\n                </th>\\n                <th\\n                  scope=\\"col\\"\\n                  class=\\"cf-table__header-cell\\"\\n                  role=\\"columnheader\\"\\n                >\\n                  Owner\\n                </th>\\n                <th\\n                  scope=\\"col\\"\\n                  class=\\"cf-table__header-cell\\"\\n                  role=\\"columnheader\\"\\n                >\\n                  Date\\n                </th>\\n              </tr>\\n            </thead>\\n            <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"row\\"\\n                  class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  role=\\"rowheader\\"\\n                >\\n                  Sign the records team cutover plan\\n                </th>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Owner\\" role=\\"cell\\">\\n                  Records team director\\n                </td>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Date\\" role=\\"cell\\">\\n                  November 20, 2026\\n                </td>\\n              </tr>\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"row\\"\\n                  class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  role=\\"rowheader\\"\\n                >\\n                  Close the 4 critical findings\\n                </th>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Owner\\" role=\\"cell\\">\\n                  Platform team\\n                </td>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Date\\" role=\\"cell\\">\\n                  December 4, 2026\\n                </td>\\n              </tr>\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"row\\"\\n                  class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  role=\\"rowheader\\"\\n                >\\n                  Schedule the storefront cutover\\n                </th>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Owner\\" role=\\"cell\\">\\n                  Platform team\\n                </td>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Date\\" role=\\"cell\\">\\n                  December 8, 2026\\n                </td>\\n              </tr>\\n            </tbody>\\n          </table>\\n        </div>\\n      </section>\\n    </div>\\n    <div class=\\"cf-closing-slide__contact\\">\\n      <p class=\\"cf-closing-slide__person\\">\\n        <span class=\\"cf-closing-slide__name\\">Alex Morgan</span>, Platform team\\n        lead, platform-team@example.test\\n      </p>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">16</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Decision requested",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-closing-slide\\"\\n  aria-labelledby=\\"slide-approve-the-2027-migration-budget-for-3-\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-approve-the-2027-migration-budget-for-3-\\"\\n    >\\n      Approve the 2027 migration budget for 3 business units\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-closing-slide__columns\\">\\n      <section class=\\"cf-closing-slide__panel\\" aria-labelledby=\\"closing-left-2\\">\\n        <h3 class=\\"cf-closing-slide__heading\\" id=\\"closing-left-2\\">\\n          Decision requested\\n        </h3>\\n        <p class=\\"cf-closing-slide__decision\\">\\n          Approve the 2027 migration budget of $1,250,000 at the December 3,\\n          2026 steering committee.\\n        </p>\\n      </section>\\n      <section\\n        class=\\"cf-closing-slide__panel\\"\\n        aria-labelledby=\\"closing-steps-2\\"\\n      >\\n        <h3 class=\\"cf-closing-slide__heading\\" id=\\"closing-steps-2\\">\\n          Next steps\\n        </h3>\\n        <div\\n          class=\\"cf-table__wrapper\\"\\n          tabindex=\\"0\\"\\n          role=\\"region\\"\\n          aria-label=\\"Next steps\\"\\n        >\\n          <table\\n            class=\\"cf-table cf-table--stacked cf-closing-slide__table\\"\\n            role=\\"table\\"\\n          >\\n            <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"col\\"\\n                  class=\\"cf-table__header-cell\\"\\n                  role=\\"columnheader\\"\\n                >\\n                  Action\\n                </th>\\n                <th\\n                  scope=\\"col\\"\\n                  class=\\"cf-table__header-cell\\"\\n                  role=\\"columnheader\\"\\n                >\\n                  Owner\\n                </th>\\n                <th\\n                  scope=\\"col\\"\\n                  class=\\"cf-table__header-cell\\"\\n                  role=\\"columnheader\\"\\n                >\\n                  Date\\n                </th>\\n              </tr>\\n            </thead>\\n            <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"row\\"\\n                  class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  role=\\"rowheader\\"\\n                >\\n                  Sign the records team cutover plan\\n                </th>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Owner\\" role=\\"cell\\">\\n                  Records team director\\n                </td>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Date\\" role=\\"cell\\">\\n                  November 20, 2026\\n                </td>\\n              </tr>\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"row\\"\\n                  class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  role=\\"rowheader\\"\\n                >\\n                  Close the 4 critical findings\\n                </th>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Owner\\" role=\\"cell\\">\\n                  Platform team\\n                </td>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Date\\" role=\\"cell\\">\\n                  December 4, 2026\\n                </td>\\n              </tr>\\n            </tbody>\\n          </table>\\n        </div>\\n      </section>\\n    </div>\\n    <div class=\\"cf-closing-slide__contact\\">\\n      <p class=\\"cf-closing-slide__person\\">\\n        <span class=\\"cf-closing-slide__name\\">Alex Morgan</span>, Platform team\\n        lead, platform-team@example.test\\n      </p>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">18</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Brand closing slide",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-slide-frame--brand cf-closing-slide cf-closing-slide--brand\\"\\n  aria-labelledby=\\"slide-approve-the-2027-migration-plan-for-3-mo-3\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-approve-the-2027-migration-plan-for-3-mo-3\\"\\n    >\\n      Approve the 2027 migration plan for 3 more business units\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-closing-slide__columns\\">\\n      <section class=\\"cf-closing-slide__panel\\" aria-labelledby=\\"closing-left-3\\">\\n        <h3 class=\\"cf-closing-slide__heading\\" id=\\"closing-left-3\\">\\n          Decision requested\\n        </h3>\\n        <p class=\\"cf-closing-slide__decision\\">\\n          Approve the 2027 migration budget of $1,250,000 at the December 3,\\n          2026 steering committee.\\n        </p>\\n      </section>\\n      <section\\n        class=\\"cf-closing-slide__panel\\"\\n        aria-labelledby=\\"closing-steps-3\\"\\n      >\\n        <h3 class=\\"cf-closing-slide__heading\\" id=\\"closing-steps-3\\">\\n          Next steps\\n        </h3>\\n        <div\\n          class=\\"cf-table__wrapper\\"\\n          tabindex=\\"0\\"\\n          role=\\"region\\"\\n          aria-label=\\"Next steps\\"\\n        >\\n          <table\\n            class=\\"cf-table cf-table--stacked cf-closing-slide__table\\"\\n            role=\\"table\\"\\n          >\\n            <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"col\\"\\n                  class=\\"cf-table__header-cell\\"\\n                  role=\\"columnheader\\"\\n                >\\n                  Action\\n                </th>\\n                <th\\n                  scope=\\"col\\"\\n                  class=\\"cf-table__header-cell\\"\\n                  role=\\"columnheader\\"\\n                >\\n                  Owner\\n                </th>\\n                <th\\n                  scope=\\"col\\"\\n                  class=\\"cf-table__header-cell\\"\\n                  role=\\"columnheader\\"\\n                >\\n                  Date\\n                </th>\\n              </tr>\\n            </thead>\\n            <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"row\\"\\n                  class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  role=\\"rowheader\\"\\n                >\\n                  Sign the records team cutover plan\\n                </th>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Owner\\" role=\\"cell\\">\\n                  Records team director\\n                </td>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Date\\" role=\\"cell\\">\\n                  November 20, 2026\\n                </td>\\n              </tr>\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"row\\"\\n                  class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  role=\\"rowheader\\"\\n                >\\n                  Close the 4 critical findings\\n                </th>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Owner\\" role=\\"cell\\">\\n                  Platform team\\n                </td>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Date\\" role=\\"cell\\">\\n                  December 4, 2026\\n                </td>\\n              </tr>\\n              <tr class=\\"cf-table__row\\" role=\\"row\\">\\n                <th\\n                  scope=\\"row\\"\\n                  class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  role=\\"rowheader\\"\\n                >\\n                  Schedule the storefront cutover\\n                </th>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Owner\\" role=\\"cell\\">\\n                  Platform team\\n                </td>\\n                <td class=\\"cf-table__cell\\" data-label=\\"Date\\" role=\\"cell\\">\\n                  December 8, 2026\\n                </td>\\n              </tr>\\n            </tbody>\\n          </table>\\n        </div>\\n      </section>\\n    </div>\\n    <div class=\\"cf-closing-slide__contact\\">\\n      <p class=\\"cf-closing-slide__person\\">\\n        <span class=\\"cf-closing-slide__name\\">Alex Morgan</span>, Platform team\\n        lead, platform-team@example.test\\n      </p>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer cf-slide-footer--on-brand\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number cf-slide-number--on-brand\\">16</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}var ln=t({Sample1:()=>O,Sample2:()=>k,Sample3:()=>A,__namedExportsOrder:()=>dn,default:()=>un}),un,O,k,A,dn;function er(){return(er=e((()=>{n(),un={render:r,title:`Components/Slides/Comparison slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The comparison slide judges 2 or 3 options against the same 4 criteria in an aligned grid and marks the recommended option.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Compare ways to connect account networks, such as Cloud VPN and Dedicated Interconnect.

## When not to use

- Two parallel descriptions with no shared criteria: use [\`two-column-slide\`](?path=/docs/components-slides-two-column-slide--docs).
- More than 3 options or more than 4 criteria: use [\`table-slide\`](?path=/docs/components-slides-table-slide--docs).
- A single option: use [\`content-slide\`](?path=/docs/components-slides-content-slide--docs).

## Content rules

1. The title states the answer: "Cloud VPN meets the first-phase needs of Harbor Supply Company".
2. Example options: "Cloud VPN", "Dedicated Interconnect", "Partner Interconnect". Example criteria: "Bandwidth", "Monthly cost", "Time to deliver", "Operations effort".
3. Example cells for Cloud VPN: "Up to 3 Gbps per tunnel" (Meets); "Lowest of the 3" (Meets); "Days" (Meets); "Low" (Meets).
4. Each cell begins with the value. The rating word comes after the value when a rating is shown.
5. The recommendation line reads "Recommendation: start with Cloud VPN and review Interconnect in 2027."

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, option headers, rows (criterion, then cells in option order), recommendation line, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: the grid is a real table, with option names as column headers and criteria as row headers.
- 1.4.1 Use of color: the recommended column is marked by the word "Recommended" and a heavier border.
- ARIA pattern: none.

## Related items

- [\`table-slide\`](?path=/docs/components-slides-table-slide--docs): a larger grid.
- [\`two-column-slide\`](?path=/docs/components-slides-two-column-slide--docs): descriptions without criteria.`,components:{},events:[]}}},O={name:`Three options`,args:{innerHTML:`<section
  class="cf-slide-frame cf-comparison-slide"
  aria-labelledby="slide-managed-vpn-meets-the-first-phase-needs-"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-managed-vpn-meets-the-first-phase-needs-"
    >
      Managed VPN meets the first-phase needs of the records team
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <p class="cf-comparison-slide__key">
      <span>Key:</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--partly">Partly</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--not">Does
      not meet</span>
    </p>
    <div
      class="cf-table__wrapper"
      tabindex="0"
      role="region"
      aria-label="Comparison of the options"
    >
      <table
        class="cf-table cf-table--stacked cf-comparison-slide__grid"
        role="table"
      >
        <thead class="cf-table__head" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Criterion
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-comparison-slide__option cf-comparison-slide__option--recommended"
              role="columnheader"
            >
              <span class="cf-comparison-slide__tag">Recommended</span>Managed
              VPN
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-comparison-slide__option"
              role="columnheader"
            >
              Dedicated link
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-comparison-slide__option"
              role="columnheader"
            >
              Partner link
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Bandwidth
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Up to 3 Gbps per
                tunnel</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>10 or 100
                Gbps</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Partner link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>50 Mbps to 50
                Gbps</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Monthly cost
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Lowest of the
                3</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>Highest of the
                3</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--not">Does
                not meet</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Partner link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>Middle of the
                3</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--partly">Partly</span>
              </span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Time to deliver
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Days</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>Months</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--not">Does
                not meet</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Partner link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>Weeks</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--partly">Partly</span>
              </span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Operations effort
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended cf-comparison-slide__cell--last"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Low</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>High</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--partly">Partly</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Partner link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>Medium</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--partly">Partly</span>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-comparison-slide__recommendation">
      Recommendation: start with the managed VPN and review dedicated links in
      2027.
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">9</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k={name:`Two options`,args:{innerHTML:`<section
  class="cf-slide-frame cf-comparison-slide"
  aria-labelledby="slide-managed-vpn-meets-the-first-phase-needs-2"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-managed-vpn-meets-the-first-phase-needs-2"
    >
      Managed VPN meets the first-phase needs of the records team
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <p class="cf-comparison-slide__key">
      <span>Key:</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--partly">Partly</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--not">Does
      not meet</span>
    </p>
    <div
      class="cf-table__wrapper"
      tabindex="0"
      role="region"
      aria-label="Comparison of the options"
    >
      <table
        class="cf-table cf-table--stacked cf-comparison-slide__grid"
        role="table"
      >
        <thead class="cf-table__head" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Criterion
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-comparison-slide__option cf-comparison-slide__option--recommended"
              role="columnheader"
            >
              <span class="cf-comparison-slide__tag">Recommended</span>Managed
              VPN
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-comparison-slide__option"
              role="columnheader"
            >
              Dedicated link
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Bandwidth
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Up to 3 Gbps per
                tunnel</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>10 or 100
                Gbps</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Monthly cost
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Lowest of the
                3</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>Highest of the
                3</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--not">Does
                not meet</span>
              </span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Time to deliver
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Days</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>Months</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--not">Does
                not meet</span>
              </span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Operations effort
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended cf-comparison-slide__cell--last"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Low</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>High</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--partly">Partly</span>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-comparison-slide__recommendation">
      Recommendation: start with the managed VPN and review dedicated links in
      2027.
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">16</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A={name:`Two options, no recommendation line`,args:{innerHTML:`<section
  class="cf-slide-frame cf-comparison-slide"
  aria-labelledby="slide-two-network-links-meet-the-bandwidth-nee"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-two-network-links-meet-the-bandwidth-nee"
    >
      Two network links meet the bandwidth need
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <p class="cf-comparison-slide__key">
      <span>Key:</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--partly">Partly</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--not">Does
      not meet</span>
    </p>
    <div
      class="cf-table__wrapper"
      tabindex="0"
      role="region"
      aria-label="Comparison of the options"
    >
      <table
        class="cf-table cf-table--stacked cf-comparison-slide__grid"
        role="table"
      >
        <thead class="cf-table__head" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Criterion
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-comparison-slide__option cf-comparison-slide__option--recommended"
              role="columnheader"
            >
              <span class="cf-comparison-slide__tag">Recommended</span>Managed
              VPN
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-comparison-slide__option"
              role="columnheader"
            >
              Dedicated link
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Bandwidth
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Up to 3 Gbps per
                tunnel</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>10 or 100
                Gbps</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Monthly cost
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Lower of the
                2</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>Higher of the
                2</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--not">Does
                not meet</span>
              </span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Time to deliver
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Days</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>Months</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--not">Does
                not meet</span>
              </span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion"
              role="rowheader"
            >
              Operations effort
            </th>
            <td
              class="cf-table__cell cf-comparison-slide__cell--recommended cf-comparison-slide__cell--last"
              data-label="Managed VPN"
              role="cell"
            >
              <span class="cf-comparison-slide__rating">
                <span>Low</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--meets">Meets</span>
              </span>
            </td>
            <td class="cf-table__cell" data-label="Dedicated link" role="cell">
              <span class="cf-comparison-slide__rating">
                <span>High</span><span class="cf-comparison-slide__mark cf-comparison-slide__mark--partly">Partly</span>
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">10</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dn=[`Sample1`,`Sample2`,`Sample3`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Three options",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-comparison-slide\\"\\n  aria-labelledby=\\"slide-managed-vpn-meets-the-first-phase-needs-\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-managed-vpn-meets-the-first-phase-needs-\\"\\n    >\\n      Managed VPN meets the first-phase needs of the records team\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <p class=\\"cf-comparison-slide__key\\">\\n      <span>Key:</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--partly\\">Partly</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--not\\">Does\\n      not meet</span>\\n    </p>\\n    <div\\n      class=\\"cf-table__wrapper\\"\\n      tabindex=\\"0\\"\\n      role=\\"region\\"\\n      aria-label=\\"Comparison of the options\\"\\n    >\\n      <table\\n        class=\\"cf-table cf-table--stacked cf-comparison-slide__grid\\"\\n        role=\\"table\\"\\n      >\\n        <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Criterion\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-comparison-slide__option cf-comparison-slide__option--recommended\\"\\n              role=\\"columnheader\\"\\n            >\\n              <span class=\\"cf-comparison-slide__tag\\">Recommended</span>Managed\\n              VPN\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-comparison-slide__option\\"\\n              role=\\"columnheader\\"\\n            >\\n              Dedicated link\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-comparison-slide__option\\"\\n              role=\\"columnheader\\"\\n            >\\n              Partner link\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Bandwidth\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Up to 3 Gbps per\\n                tunnel</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>10 or 100\\n                Gbps</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Partner link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>50 Mbps to 50\\n                Gbps</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Monthly cost\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Lowest of the\\n                3</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Highest of the\\n                3</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--not\\">Does\\n                not meet</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Partner link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Middle of the\\n                3</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--partly\\">Partly</span>\\n              </span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Time to deliver\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Days</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Months</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--not\\">Does\\n                not meet</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Partner link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Weeks</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--partly\\">Partly</span>\\n              </span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Operations effort\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended cf-comparison-slide__cell--last\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Low</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>High</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--partly\\">Partly</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Partner link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Medium</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--partly\\">Partly</span>\\n              </span>\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <p class=\\"cf-comparison-slide__recommendation\\">\\n      Recommendation: start with the managed VPN and review dedicated links in\\n      2027.\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">9</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Two options",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-comparison-slide\\"\\n  aria-labelledby=\\"slide-managed-vpn-meets-the-first-phase-needs-2\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-managed-vpn-meets-the-first-phase-needs-2\\"\\n    >\\n      Managed VPN meets the first-phase needs of the records team\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <p class=\\"cf-comparison-slide__key\\">\\n      <span>Key:</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--partly\\">Partly</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--not\\">Does\\n      not meet</span>\\n    </p>\\n    <div\\n      class=\\"cf-table__wrapper\\"\\n      tabindex=\\"0\\"\\n      role=\\"region\\"\\n      aria-label=\\"Comparison of the options\\"\\n    >\\n      <table\\n        class=\\"cf-table cf-table--stacked cf-comparison-slide__grid\\"\\n        role=\\"table\\"\\n      >\\n        <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Criterion\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-comparison-slide__option cf-comparison-slide__option--recommended\\"\\n              role=\\"columnheader\\"\\n            >\\n              <span class=\\"cf-comparison-slide__tag\\">Recommended</span>Managed\\n              VPN\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-comparison-slide__option\\"\\n              role=\\"columnheader\\"\\n            >\\n              Dedicated link\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Bandwidth\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Up to 3 Gbps per\\n                tunnel</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>10 or 100\\n                Gbps</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Monthly cost\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Lowest of the\\n                3</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Highest of the\\n                3</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--not\\">Does\\n                not meet</span>\\n              </span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Time to deliver\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Days</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Months</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--not\\">Does\\n                not meet</span>\\n              </span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Operations effort\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended cf-comparison-slide__cell--last\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Low</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>High</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--partly\\">Partly</span>\\n              </span>\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <p class=\\"cf-comparison-slide__recommendation\\">\\n      Recommendation: start with the managed VPN and review dedicated links in\\n      2027.\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">16</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Two options, no recommendation line",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-comparison-slide\\"\\n  aria-labelledby=\\"slide-two-network-links-meet-the-bandwidth-nee\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-two-network-links-meet-the-bandwidth-nee\\"\\n    >\\n      Two network links meet the bandwidth need\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <p class=\\"cf-comparison-slide__key\\">\\n      <span>Key:</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--partly\\">Partly</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--not\\">Does\\n      not meet</span>\\n    </p>\\n    <div\\n      class=\\"cf-table__wrapper\\"\\n      tabindex=\\"0\\"\\n      role=\\"region\\"\\n      aria-label=\\"Comparison of the options\\"\\n    >\\n      <table\\n        class=\\"cf-table cf-table--stacked cf-comparison-slide__grid\\"\\n        role=\\"table\\"\\n      >\\n        <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Criterion\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-comparison-slide__option cf-comparison-slide__option--recommended\\"\\n              role=\\"columnheader\\"\\n            >\\n              <span class=\\"cf-comparison-slide__tag\\">Recommended</span>Managed\\n              VPN\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-comparison-slide__option\\"\\n              role=\\"columnheader\\"\\n            >\\n              Dedicated link\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Bandwidth\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Up to 3 Gbps per\\n                tunnel</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>10 or 100\\n                Gbps</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Monthly cost\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Lower of the\\n                2</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Higher of the\\n                2</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--not\\">Does\\n                not meet</span>\\n              </span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Time to deliver\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Days</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Months</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--not\\">Does\\n                not meet</span>\\n              </span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header cf-comparison-slide__criterion\\"\\n              role=\\"rowheader\\"\\n            >\\n              Operations effort\\n            </th>\\n            <td\\n              class=\\"cf-table__cell cf-comparison-slide__cell--recommended cf-comparison-slide__cell--last\\"\\n              data-label=\\"Managed VPN\\"\\n              role=\\"cell\\"\\n            >\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>Low</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--meets\\">Meets</span>\\n              </span>\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Dedicated link\\" role=\\"cell\\">\\n              <span class=\\"cf-comparison-slide__rating\\">\\n                <span>High</span><span class=\\"cf-comparison-slide__mark cf-comparison-slide__mark--partly\\">Partly</span>\\n              </span>\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">10</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...A.parameters?.docs?.source}}}})))()}var tr=t({Sample1:()=>j,Sample2:()=>M,Sample3:()=>N,__namedExportsOrder:()=>rr,default:()=>nr}),nr,j,M,N,rr;function ir(){return(ir=e((()=>{n(),nr={render:r,title:`Components/Slides/Content slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The content slide states one message in its title, supports it with a lead sentence, and shows the evidence as a short list or paragraph.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Present one message that needs a few supporting points.
- Carry any slide that no more specific layout fits.

## When not to use

- Two things set side by side: use [\`two-column-slide\`](?path=/docs/components-slides-two-column-slide--docs) or [\`three-column-slide\`](?path=/docs/components-slides-three-column-slide--docs).
- Key numbers: use [\`metric-slide\`](?path=/docs/components-slides-metric-slide--docs).
- A chart, a table, or a diagram: use [\`chart-slide\`](?path=/docs/components-slides-chart-slide--docs), [\`table-slide\`](?path=/docs/components-slides-table-slide--docs), or [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs).
- A single statement with no support: use [\`quote-slide\`](?path=/docs/components-slides-quote-slide--docs).

## Content rules

1. The title states the point as a full statement: "3 accounts run production workloads in the landing zone".
2. The lead gives context in one sentence: "Harbor Supply Company, Northgate Clinic, and Ridgeline Outfitters moved production systems in 2026."
3. List items start with the subject and use parallel form. Each item states a fact with a figure when one exists.
4. The key point states the action: "Approve the 2027 migration budget of $1,250,000 at the December meeting."
5. The slide has no sub-bullets. A sub-point becomes its own item or moves to the speaker notes.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, lead, body in order, key point, source line, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 1.4.1 Use of color: no meaning rests on color alone. Status words and shapes accompany any color.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- ARIA pattern: none.

## Related items

- [\`metric-slide\`](?path=/docs/components-slides-metric-slide--docs), [\`two-column-slide\`](?path=/docs/components-slides-two-column-slide--docs), [\`three-column-slide\`](?path=/docs/components-slides-three-column-slide--docs): layouts for specific content shapes.
- [\`appendix-slide\`](?path=/docs/components-slides-appendix-slide--docs): holds detail that does not fit.
- [\`slide-title\`](?path=/docs/components-slides-slide-title--docs), [\`slide-eyebrow\`](?path=/docs/components-slides-slide-eyebrow--docs), [\`slide-footer\`](?path=/docs/components-slides-slide-footer--docs): the parts.`,components:{},events:[]}}},j={name:`List with lead and source`,args:{innerHTML:`<section
  class="cf-slide-frame cf-content-slide"
  aria-labelledby="slide-3-business-units-run-production-workload"
>
  <header class="cf-slide-frame__header">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Adoption</span>
    </p>
    <h2
      class="cf-slide-frame__title"
      id="slide-3-business-units-run-production-workload"
    >
      3 business units run production workloads in the landing zone
    </h2>
    <p class="cf-slide-frame__lead">
      The records, permits, and analytics teams moved production systems in
      2026.
    </p>
  </header>
  <div class="cf-slide-frame__body ">
    <ul class="cf-content-slide__list" role="list">
      <li class="cf-content-slide__item">
        The records team runs the storefront portal in production, serving 3.1
        million filers.
      </li>
      <li class="cf-content-slide__item">
        The permits team runs booking intake and the document service in
        production.
      </li>
      <li class="cf-content-slide__item">
        The analytics team runs the records data lake in production on a data
        warehouse.
      </li>
    </ul>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Platform team
      project inventory, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">5</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},M={name:`Paragraph`,args:{innerHTML:`<section
  class="cf-slide-frame cf-content-slide"
  aria-labelledby="slide-the-landing-zone-applies-the-same-contro"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-the-landing-zone-applies-the-same-contro"
    >
      The landing zone applies the same controls to every business unit
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <p class="cf-content-slide__paragraph">
      The landing zone applies security rules at the organization before a
      business unit adds a workload. Each business unit has a folder, and each
      workload has a project in it. Business unit networks connect to
      on-premises systems through one shared hub.
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">5</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},N={name:`List with key point`,args:{innerHTML:`<section
  class="cf-slide-frame cf-content-slide"
  aria-labelledby="slide-open-critical-findings-fell-from-13-to-4"
>
  <header class="cf-slide-frame__header">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Security</span>
    </p>
    <h2
      class="cf-slide-frame__title"
      id="slide-open-critical-findings-fell-from-13-to-4"
    >
      Open critical findings fell from 13 to 4
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <ul class="cf-content-slide__list" role="list">
      <li class="cf-content-slide__item">
        The findings report shows 4 open critical findings, down from 13 in
        September.
      </li>
      <li class="cf-content-slide__item">
        3 of the 4 belong to workloads that move to production in December.
      </li>
      <li class="cf-content-slide__item">
        The security team reviews each finding at the weekly triage.
      </li>
    </ul>
    <p class="cf-content-slide__key-point">
      Close the 4 critical findings before the December 8, 2026 cutover.
    </p>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Security findings
      report, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">12</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rr=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "List with lead and source",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-content-slide\\"\\n  aria-labelledby=\\"slide-3-business-units-run-production-workload\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Adoption</span>\\n    </p>\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-3-business-units-run-production-workload\\"\\n    >\\n      3 business units run production workloads in the landing zone\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      The records, permits, and analytics teams moved production systems in\\n      2026.\\n    </p>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <ul class=\\"cf-content-slide__list\\" role=\\"list\\">\\n      <li class=\\"cf-content-slide__item\\">\\n        The records team runs the storefront portal in production, serving 3.1\\n        million filers.\\n      </li>\\n      <li class=\\"cf-content-slide__item\\">\\n        The permits team runs booking intake and the document service in\\n        production.\\n      </li>\\n      <li class=\\"cf-content-slide__item\\">\\n        The analytics team runs the records data lake in production on a data\\n        warehouse.\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Platform team\\n      project inventory, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">5</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Paragraph",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-content-slide\\"\\n  aria-labelledby=\\"slide-the-landing-zone-applies-the-same-contro\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-the-landing-zone-applies-the-same-contro\\"\\n    >\\n      The landing zone applies the same controls to every business unit\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <p class=\\"cf-content-slide__paragraph\\">\\n      The landing zone applies security rules at the organization before a\\n      business unit adds a workload. Each business unit has a folder, and each\\n      workload has a project in it. Business unit networks connect to\\n      on-premises systems through one shared hub.\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">5</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "List with key point",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-content-slide\\"\\n  aria-labelledby=\\"slide-open-critical-findings-fell-from-13-to-4\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Security</span>\\n    </p>\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-open-critical-findings-fell-from-13-to-4\\"\\n    >\\n      Open critical findings fell from 13 to 4\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <ul class=\\"cf-content-slide__list\\" role=\\"list\\">\\n      <li class=\\"cf-content-slide__item\\">\\n        The findings report shows 4 open critical findings, down from 13 in\\n        September.\\n      </li>\\n      <li class=\\"cf-content-slide__item\\">\\n        3 of the 4 belong to workloads that move to production in December.\\n      </li>\\n      <li class=\\"cf-content-slide__item\\">\\n        The security team reviews each finding at the weekly triage.\\n      </li>\\n    </ul>\\n    <p class=\\"cf-content-slide__key-point\\">\\n      Close the 4 critical findings before the December 8, 2026 cutover.\\n    </p>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Security findings\\n      report, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">12</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...N.parameters?.docs?.source}}}})))()}var ar=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>sr,default:()=>or}),or,P,F,I,sr;function cr(){return(cr=e((()=>{n(),or={render:r,title:`Components/Slides/Image slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The image slide presents one photograph or screenshot with a title that states what it shows and a caption with credit.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Show a place, a facility, or a product screen that the audience must see, such as Harbor Supply Company storefront portal.
- Show a screenshot of a console view that proves a configuration.

## When not to use

- Decoration: leave it out. Every image shows something the title refers to.
- A chart or a diagram: use [\`chart-slide\`](?path=/docs/components-slides-chart-slide--docs) or [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs).
- Several images: use one slide for each.

## Content rules

1. The title states the point of the image: "Harbor Supply Company storefront portal runs in the landing zone".
2. The caption reads "Storefront portal home page, production, October 2026. Source: Harbor Supply Company."
3. A screenshot is cropped to the relevant area and has personal data removed.
4. A photograph of people uses only images with a release on file at the account. Alt text describes what the image shows and leaves out the names of people.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, image, caption, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 1.4.1 Use of color: no meaning rests on color alone. Status words and shapes accompany any color.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.1.1 Non-text content: the image has alt text that describes its content in 1 or 2 sentences. A decorative image is not allowed on this layout.
- 1.4.3 Contrast (minimum): text never sits on the image, so contrast is measured against the slide surface.
- ARIA pattern: none.

## Related items

- [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs): the web equivalent.
- [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs): an image that is a diagram.`,components:{},events:[]}}},P={name:`Contained image with caption`,args:{innerHTML:`<section
  class="cf-slide-frame cf-image-slide"
  aria-labelledby="slide-the-records-team-storefront-portal-runs-"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-the-records-team-storefront-portal-runs-"
    >
      The records team storefront portal runs in the landing zone
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <figure class="cf-image-slide__figure">
      <svg
        class="cf-image-slide__image"
        viewBox="0 0 1728 520"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Home page of the storefront portal with a blue banner and 3 task cards."
      >
        <rect width="1728" height="520" fill="#eef2f7" />
        <rect width="1728" height="52" fill="#ffffff" />
        <rect y="52" width="1728" height="156" fill="#0b2a5c" />
        <rect
          x="103.67999999999999"
          y="83.2"
          width="656.64"
          height="31.2"
          rx="6"
          fill="#ffffff"
        />
        <rect
          x="103.67999999999999"
          y="135.20000000000002"
          width="518.4"
          height="15.6"
          rx="6"
          fill="#9fb4d6"
        />
        <rect
          x="103.67999999999999"
          y="166.4"
          width="241.92000000000002"
          height="23.4"
          rx="6"
          fill="#f2b705"
        />
        <rect
          x="103.67999999999999"
          y="270.40000000000003"
          width="449.28000000000003"
          height="187.2"
          rx="6"
          fill="#ffffff"
        />
        <rect
          x="127.67999999999999"
          y="294.40000000000003"
          width="155.51999999999998"
          height="12"
          rx="6"
          fill="#1f5fa8"
        />
        <rect
          x="127.67999999999999"
          y="324.40000000000003"
          width="345.6"
          height="14"
          rx="6"
          fill="#3a4452"
        />
        <rect
          x="127.67999999999999"
          y="354.40000000000003"
          width="293.76000000000005"
          height="10"
          rx="6"
          fill="#9aa5b5"
        />
        <rect
          x="639.36"
          y="270.40000000000003"
          width="449.28000000000003"
          height="187.2"
          rx="6"
          fill="#ffffff"
        />
        <rect
          x="663.36"
          y="294.40000000000003"
          width="155.51999999999998"
          height="12"
          rx="6"
          fill="#1f5fa8"
        />
        <rect
          x="663.36"
          y="324.40000000000003"
          width="345.6"
          height="14"
          rx="6"
          fill="#3a4452"
        />
        <rect
          x="663.36"
          y="354.40000000000003"
          width="293.76000000000005"
          height="10"
          rx="6"
          fill="#9aa5b5"
        />
        <rect
          x="1175.0400000000002"
          y="270.40000000000003"
          width="449.28000000000003"
          height="187.2"
          rx="6"
          fill="#ffffff"
        />
        <rect
          x="1199.0400000000002"
          y="294.40000000000003"
          width="155.51999999999998"
          height="12"
          rx="6"
          fill="#1f5fa8"
        />
        <rect
          x="1199.0400000000002"
          y="324.40000000000003"
          width="345.6"
          height="14"
          rx="6"
          fill="#3a4452"
        />
        <rect
          x="1199.0400000000002"
          y="354.40000000000003"
          width="293.76000000000005"
          height="10"
          rx="6"
          fill="#9aa5b5"
        />
      </svg>
      <figcaption class="cf-image-slide__caption">
        Layout of the storefront portal home page in October 2026: a banner and
        3 task cards. Source: records team.
      </figcaption>
    </figure>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">12</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},F={name:`Split image and text`,args:{innerHTML:`<section
  class="cf-slide-frame cf-image-slide cf-image-slide--split"
  aria-label="The portal served 3.1 million filers in October"
>
  <div class="cf-image-slide__split">
    <div class="cf-image-slide__text">
      <div class="cf-image-slide__heading">
        <h2 class="cf-image-slide__title">
          The portal served 3.1 million filers in October
        </h2>
      </div>
      <p class="cf-image-slide__text-caption">
        Layout of the storefront portal home page in October 2026: a banner and
        3 task cards. Source: records team.
      </p>
      <div class="cf-image-slide__footer">
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">16</p>
          </div>
        </footer>
      </div>
    </div>
    <svg
      class="cf-image-slide__bleed"
      viewBox="0 0 1152 1080"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Home page of the storefront portal with a blue banner and 3 task cards."
    >
      <rect width="1152" height="1080" fill="#eef2f7" />
      <rect width="1152" height="108" fill="#ffffff" />
      <rect y="108" width="1152" height="324" fill="#0b2a5c" />
      <rect
        x="69.12"
        y="172.8"
        width="437.76"
        height="64.8"
        rx="6"
        fill="#ffffff"
      />
      <rect
        x="69.12"
        y="280.8"
        width="345.59999999999997"
        height="32.4"
        rx="6"
        fill="#9fb4d6"
      />
      <rect
        x="69.12"
        y="345.6"
        width="161.28000000000003"
        height="48.6"
        rx="6"
        fill="#f2b705"
      />
      <rect
        x="69.12"
        y="561.6"
        width="299.52"
        height="388.8"
        rx="6"
        fill="#ffffff"
      />
      <rect
        x="93.12"
        y="585.6"
        width="103.67999999999999"
        height="12"
        rx="6"
        fill="#1f5fa8"
      />
      <rect
        x="93.12"
        y="615.6"
        width="230.4"
        height="14"
        rx="6"
        fill="#3a4452"
      />
      <rect
        x="93.12"
        y="645.6"
        width="195.84"
        height="10"
        rx="6"
        fill="#9aa5b5"
      />
      <rect
        x="426.24"
        y="561.6"
        width="299.52"
        height="388.8"
        rx="6"
        fill="#ffffff"
      />
      <rect
        x="450.24"
        y="585.6"
        width="103.67999999999999"
        height="12"
        rx="6"
        fill="#1f5fa8"
      />
      <rect
        x="450.24"
        y="615.6"
        width="230.4"
        height="14"
        rx="6"
        fill="#3a4452"
      />
      <rect
        x="450.24"
        y="645.6"
        width="195.84"
        height="10"
        rx="6"
        fill="#9aa5b5"
      />
      <rect
        x="783.36"
        y="561.6"
        width="299.52"
        height="388.8"
        rx="6"
        fill="#ffffff"
      />
      <rect
        x="807.36"
        y="585.6"
        width="103.67999999999999"
        height="12"
        rx="6"
        fill="#1f5fa8"
      />
      <rect
        x="807.36"
        y="615.6"
        width="230.4"
        height="14"
        rx="6"
        fill="#3a4452"
      />
      <rect
        x="807.36"
        y="645.6"
        width="195.84"
        height="10"
        rx="6"
        fill="#9aa5b5"
      />
    </svg>
  </div>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},I={name:`Contained image, later slide`,args:{innerHTML:`<section
  class="cf-slide-frame cf-image-slide"
  aria-labelledby="slide-filers-use-the-same-portal-after-the-mov"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-filers-use-the-same-portal-after-the-mov"
    >
      Filers use the same portal after the move
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <figure class="cf-image-slide__figure">
      <svg
        class="cf-image-slide__image"
        viewBox="0 0 1728 520"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Home page of the storefront portal with a blue banner and 3 task cards."
      >
        <rect width="1728" height="520" fill="#eef2f7" />
        <rect width="1728" height="52" fill="#ffffff" />
        <rect y="52" width="1728" height="156" fill="#0b2a5c" />
        <rect
          x="103.67999999999999"
          y="83.2"
          width="656.64"
          height="31.2"
          rx="6"
          fill="#ffffff"
        />
        <rect
          x="103.67999999999999"
          y="135.20000000000002"
          width="518.4"
          height="15.6"
          rx="6"
          fill="#9fb4d6"
        />
        <rect
          x="103.67999999999999"
          y="166.4"
          width="241.92000000000002"
          height="23.4"
          rx="6"
          fill="#f2b705"
        />
        <rect
          x="103.67999999999999"
          y="270.40000000000003"
          width="449.28000000000003"
          height="187.2"
          rx="6"
          fill="#ffffff"
        />
        <rect
          x="127.67999999999999"
          y="294.40000000000003"
          width="155.51999999999998"
          height="12"
          rx="6"
          fill="#1f5fa8"
        />
        <rect
          x="127.67999999999999"
          y="324.40000000000003"
          width="345.6"
          height="14"
          rx="6"
          fill="#3a4452"
        />
        <rect
          x="127.67999999999999"
          y="354.40000000000003"
          width="293.76000000000005"
          height="10"
          rx="6"
          fill="#9aa5b5"
        />
        <rect
          x="639.36"
          y="270.40000000000003"
          width="449.28000000000003"
          height="187.2"
          rx="6"
          fill="#ffffff"
        />
        <rect
          x="663.36"
          y="294.40000000000003"
          width="155.51999999999998"
          height="12"
          rx="6"
          fill="#1f5fa8"
        />
        <rect
          x="663.36"
          y="324.40000000000003"
          width="345.6"
          height="14"
          rx="6"
          fill="#3a4452"
        />
        <rect
          x="663.36"
          y="354.40000000000003"
          width="293.76000000000005"
          height="10"
          rx="6"
          fill="#9aa5b5"
        />
        <rect
          x="1175.0400000000002"
          y="270.40000000000003"
          width="449.28000000000003"
          height="187.2"
          rx="6"
          fill="#ffffff"
        />
        <rect
          x="1199.0400000000002"
          y="294.40000000000003"
          width="155.51999999999998"
          height="12"
          rx="6"
          fill="#1f5fa8"
        />
        <rect
          x="1199.0400000000002"
          y="324.40000000000003"
          width="345.6"
          height="14"
          rx="6"
          fill="#3a4452"
        />
        <rect
          x="1199.0400000000002"
          y="354.40000000000003"
          width="293.76000000000005"
          height="10"
          rx="6"
          fill="#9aa5b5"
        />
      </svg>
      <figcaption class="cf-image-slide__caption">
        Layout of the storefront portal home page in October 2026: a banner and
        3 task cards. Source: records team.
      </figcaption>
    </figure>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">15</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},sr=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Contained image with caption",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-image-slide\\"\\n  aria-labelledby=\\"slide-the-records-team-storefront-portal-runs-\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-the-records-team-storefront-portal-runs-\\"\\n    >\\n      The records team storefront portal runs in the landing zone\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <figure class=\\"cf-image-slide__figure\\">\\n      <svg\\n        class=\\"cf-image-slide__image\\"\\n        viewBox=\\"0 0 1728 520\\"\\n        preserveAspectRatio=\\"xMidYMid slice\\"\\n        role=\\"img\\"\\n        aria-label=\\"Home page of the storefront portal with a blue banner and 3 task cards.\\"\\n      >\\n        <rect width=\\"1728\\" height=\\"520\\" fill=\\"#eef2f7\\" />\\n        <rect width=\\"1728\\" height=\\"52\\" fill=\\"#ffffff\\" />\\n        <rect y=\\"52\\" width=\\"1728\\" height=\\"156\\" fill=\\"#0b2a5c\\" />\\n        <rect\\n          x=\\"103.67999999999999\\"\\n          y=\\"83.2\\"\\n          width=\\"656.64\\"\\n          height=\\"31.2\\"\\n          rx=\\"6\\"\\n          fill=\\"#ffffff\\"\\n        />\\n        <rect\\n          x=\\"103.67999999999999\\"\\n          y=\\"135.20000000000002\\"\\n          width=\\"518.4\\"\\n          height=\\"15.6\\"\\n          rx=\\"6\\"\\n          fill=\\"#9fb4d6\\"\\n        />\\n        <rect\\n          x=\\"103.67999999999999\\"\\n          y=\\"166.4\\"\\n          width=\\"241.92000000000002\\"\\n          height=\\"23.4\\"\\n          rx=\\"6\\"\\n          fill=\\"#f2b705\\"\\n        />\\n        <rect\\n          x=\\"103.67999999999999\\"\\n          y=\\"270.40000000000003\\"\\n          width=\\"449.28000000000003\\"\\n          height=\\"187.2\\"\\n          rx=\\"6\\"\\n          fill=\\"#ffffff\\"\\n        />\\n        <rect\\n          x=\\"127.67999999999999\\"\\n          y=\\"294.40000000000003\\"\\n          width=\\"155.51999999999998\\"\\n          height=\\"12\\"\\n          rx=\\"6\\"\\n          fill=\\"#1f5fa8\\"\\n        />\\n        <rect\\n          x=\\"127.67999999999999\\"\\n          y=\\"324.40000000000003\\"\\n          width=\\"345.6\\"\\n          height=\\"14\\"\\n          rx=\\"6\\"\\n          fill=\\"#3a4452\\"\\n        />\\n        <rect\\n          x=\\"127.67999999999999\\"\\n          y=\\"354.40000000000003\\"\\n          width=\\"293.76000000000005\\"\\n          height=\\"10\\"\\n          rx=\\"6\\"\\n          fill=\\"#9aa5b5\\"\\n        />\\n        <rect\\n          x=\\"639.36\\"\\n          y=\\"270.40000000000003\\"\\n          width=\\"449.28000000000003\\"\\n          height=\\"187.2\\"\\n          rx=\\"6\\"\\n          fill=\\"#ffffff\\"\\n        />\\n        <rect\\n          x=\\"663.36\\"\\n          y=\\"294.40000000000003\\"\\n          width=\\"155.51999999999998\\"\\n          height=\\"12\\"\\n          rx=\\"6\\"\\n          fill=\\"#1f5fa8\\"\\n        />\\n        <rect\\n          x=\\"663.36\\"\\n          y=\\"324.40000000000003\\"\\n          width=\\"345.6\\"\\n          height=\\"14\\"\\n          rx=\\"6\\"\\n          fill=\\"#3a4452\\"\\n        />\\n        <rect\\n          x=\\"663.36\\"\\n          y=\\"354.40000000000003\\"\\n          width=\\"293.76000000000005\\"\\n          height=\\"10\\"\\n          rx=\\"6\\"\\n          fill=\\"#9aa5b5\\"\\n        />\\n        <rect\\n          x=\\"1175.0400000000002\\"\\n          y=\\"270.40000000000003\\"\\n          width=\\"449.28000000000003\\"\\n          height=\\"187.2\\"\\n          rx=\\"6\\"\\n          fill=\\"#ffffff\\"\\n        />\\n        <rect\\n          x=\\"1199.0400000000002\\"\\n          y=\\"294.40000000000003\\"\\n          width=\\"155.51999999999998\\"\\n          height=\\"12\\"\\n          rx=\\"6\\"\\n          fill=\\"#1f5fa8\\"\\n        />\\n        <rect\\n          x=\\"1199.0400000000002\\"\\n          y=\\"324.40000000000003\\"\\n          width=\\"345.6\\"\\n          height=\\"14\\"\\n          rx=\\"6\\"\\n          fill=\\"#3a4452\\"\\n        />\\n        <rect\\n          x=\\"1199.0400000000002\\"\\n          y=\\"354.40000000000003\\"\\n          width=\\"293.76000000000005\\"\\n          height=\\"10\\"\\n          rx=\\"6\\"\\n          fill=\\"#9aa5b5\\"\\n        />\\n      </svg>\\n      <figcaption class=\\"cf-image-slide__caption\\">\\n        Layout of the storefront portal home page in October 2026: a banner and\\n        3 task cards. Source: records team.\\n      </figcaption>\\n    </figure>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">12</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Split image and text",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-image-slide cf-image-slide--split\\"\\n  aria-label=\\"The portal served 3.1 million filers in October\\"\\n>\\n  <div class=\\"cf-image-slide__split\\">\\n    <div class=\\"cf-image-slide__text\\">\\n      <div class=\\"cf-image-slide__heading\\">\\n        <h2 class=\\"cf-image-slide__title\\">\\n          The portal served 3.1 million filers in October\\n        </h2>\\n      </div>\\n      <p class=\\"cf-image-slide__text-caption\\">\\n        Layout of the storefront portal home page in October 2026: a banner and\\n        3 task cards. Source: records team.\\n      </p>\\n      <div class=\\"cf-image-slide__footer\\">\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">16</p>\\n          </div>\\n        </footer>\\n      </div>\\n    </div>\\n    <svg\\n      class=\\"cf-image-slide__bleed\\"\\n      viewBox=\\"0 0 1152 1080\\"\\n      preserveAspectRatio=\\"xMidYMid slice\\"\\n      role=\\"img\\"\\n      aria-label=\\"Home page of the storefront portal with a blue banner and 3 task cards.\\"\\n    >\\n      <rect width=\\"1152\\" height=\\"1080\\" fill=\\"#eef2f7\\" />\\n      <rect width=\\"1152\\" height=\\"108\\" fill=\\"#ffffff\\" />\\n      <rect y=\\"108\\" width=\\"1152\\" height=\\"324\\" fill=\\"#0b2a5c\\" />\\n      <rect\\n        x=\\"69.12\\"\\n        y=\\"172.8\\"\\n        width=\\"437.76\\"\\n        height=\\"64.8\\"\\n        rx=\\"6\\"\\n        fill=\\"#ffffff\\"\\n      />\\n      <rect\\n        x=\\"69.12\\"\\n        y=\\"280.8\\"\\n        width=\\"345.59999999999997\\"\\n        height=\\"32.4\\"\\n        rx=\\"6\\"\\n        fill=\\"#9fb4d6\\"\\n      />\\n      <rect\\n        x=\\"69.12\\"\\n        y=\\"345.6\\"\\n        width=\\"161.28000000000003\\"\\n        height=\\"48.6\\"\\n        rx=\\"6\\"\\n        fill=\\"#f2b705\\"\\n      />\\n      <rect\\n        x=\\"69.12\\"\\n        y=\\"561.6\\"\\n        width=\\"299.52\\"\\n        height=\\"388.8\\"\\n        rx=\\"6\\"\\n        fill=\\"#ffffff\\"\\n      />\\n      <rect\\n        x=\\"93.12\\"\\n        y=\\"585.6\\"\\n        width=\\"103.67999999999999\\"\\n        height=\\"12\\"\\n        rx=\\"6\\"\\n        fill=\\"#1f5fa8\\"\\n      />\\n      <rect\\n        x=\\"93.12\\"\\n        y=\\"615.6\\"\\n        width=\\"230.4\\"\\n        height=\\"14\\"\\n        rx=\\"6\\"\\n        fill=\\"#3a4452\\"\\n      />\\n      <rect\\n        x=\\"93.12\\"\\n        y=\\"645.6\\"\\n        width=\\"195.84\\"\\n        height=\\"10\\"\\n        rx=\\"6\\"\\n        fill=\\"#9aa5b5\\"\\n      />\\n      <rect\\n        x=\\"426.24\\"\\n        y=\\"561.6\\"\\n        width=\\"299.52\\"\\n        height=\\"388.8\\"\\n        rx=\\"6\\"\\n        fill=\\"#ffffff\\"\\n      />\\n      <rect\\n        x=\\"450.24\\"\\n        y=\\"585.6\\"\\n        width=\\"103.67999999999999\\"\\n        height=\\"12\\"\\n        rx=\\"6\\"\\n        fill=\\"#1f5fa8\\"\\n      />\\n      <rect\\n        x=\\"450.24\\"\\n        y=\\"615.6\\"\\n        width=\\"230.4\\"\\n        height=\\"14\\"\\n        rx=\\"6\\"\\n        fill=\\"#3a4452\\"\\n      />\\n      <rect\\n        x=\\"450.24\\"\\n        y=\\"645.6\\"\\n        width=\\"195.84\\"\\n        height=\\"10\\"\\n        rx=\\"6\\"\\n        fill=\\"#9aa5b5\\"\\n      />\\n      <rect\\n        x=\\"783.36\\"\\n        y=\\"561.6\\"\\n        width=\\"299.52\\"\\n        height=\\"388.8\\"\\n        rx=\\"6\\"\\n        fill=\\"#ffffff\\"\\n      />\\n      <rect\\n        x=\\"807.36\\"\\n        y=\\"585.6\\"\\n        width=\\"103.67999999999999\\"\\n        height=\\"12\\"\\n        rx=\\"6\\"\\n        fill=\\"#1f5fa8\\"\\n      />\\n      <rect\\n        x=\\"807.36\\"\\n        y=\\"615.6\\"\\n        width=\\"230.4\\"\\n        height=\\"14\\"\\n        rx=\\"6\\"\\n        fill=\\"#3a4452\\"\\n      />\\n      <rect\\n        x=\\"807.36\\"\\n        y=\\"645.6\\"\\n        width=\\"195.84\\"\\n        height=\\"10\\"\\n        rx=\\"6\\"\\n        fill=\\"#9aa5b5\\"\\n      />\\n    </svg>\\n  </div>\\n</section>"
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
  "name": "Contained image, later slide",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-image-slide\\"\\n  aria-labelledby=\\"slide-filers-use-the-same-portal-after-the-mov\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-filers-use-the-same-portal-after-the-mov\\"\\n    >\\n      Filers use the same portal after the move\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <figure class=\\"cf-image-slide__figure\\">\\n      <svg\\n        class=\\"cf-image-slide__image\\"\\n        viewBox=\\"0 0 1728 520\\"\\n        preserveAspectRatio=\\"xMidYMid slice\\"\\n        role=\\"img\\"\\n        aria-label=\\"Home page of the storefront portal with a blue banner and 3 task cards.\\"\\n      >\\n        <rect width=\\"1728\\" height=\\"520\\" fill=\\"#eef2f7\\" />\\n        <rect width=\\"1728\\" height=\\"52\\" fill=\\"#ffffff\\" />\\n        <rect y=\\"52\\" width=\\"1728\\" height=\\"156\\" fill=\\"#0b2a5c\\" />\\n        <rect\\n          x=\\"103.67999999999999\\"\\n          y=\\"83.2\\"\\n          width=\\"656.64\\"\\n          height=\\"31.2\\"\\n          rx=\\"6\\"\\n          fill=\\"#ffffff\\"\\n        />\\n        <rect\\n          x=\\"103.67999999999999\\"\\n          y=\\"135.20000000000002\\"\\n          width=\\"518.4\\"\\n          height=\\"15.6\\"\\n          rx=\\"6\\"\\n          fill=\\"#9fb4d6\\"\\n        />\\n        <rect\\n          x=\\"103.67999999999999\\"\\n          y=\\"166.4\\"\\n          width=\\"241.92000000000002\\"\\n          height=\\"23.4\\"\\n          rx=\\"6\\"\\n          fill=\\"#f2b705\\"\\n        />\\n        <rect\\n          x=\\"103.67999999999999\\"\\n          y=\\"270.40000000000003\\"\\n          width=\\"449.28000000000003\\"\\n          height=\\"187.2\\"\\n          rx=\\"6\\"\\n          fill=\\"#ffffff\\"\\n        />\\n        <rect\\n          x=\\"127.67999999999999\\"\\n          y=\\"294.40000000000003\\"\\n          width=\\"155.51999999999998\\"\\n          height=\\"12\\"\\n          rx=\\"6\\"\\n          fill=\\"#1f5fa8\\"\\n        />\\n        <rect\\n          x=\\"127.67999999999999\\"\\n          y=\\"324.40000000000003\\"\\n          width=\\"345.6\\"\\n          height=\\"14\\"\\n          rx=\\"6\\"\\n          fill=\\"#3a4452\\"\\n        />\\n        <rect\\n          x=\\"127.67999999999999\\"\\n          y=\\"354.40000000000003\\"\\n          width=\\"293.76000000000005\\"\\n          height=\\"10\\"\\n          rx=\\"6\\"\\n          fill=\\"#9aa5b5\\"\\n        />\\n        <rect\\n          x=\\"639.36\\"\\n          y=\\"270.40000000000003\\"\\n          width=\\"449.28000000000003\\"\\n          height=\\"187.2\\"\\n          rx=\\"6\\"\\n          fill=\\"#ffffff\\"\\n        />\\n        <rect\\n          x=\\"663.36\\"\\n          y=\\"294.40000000000003\\"\\n          width=\\"155.51999999999998\\"\\n          height=\\"12\\"\\n          rx=\\"6\\"\\n          fill=\\"#1f5fa8\\"\\n        />\\n        <rect\\n          x=\\"663.36\\"\\n          y=\\"324.40000000000003\\"\\n          width=\\"345.6\\"\\n          height=\\"14\\"\\n          rx=\\"6\\"\\n          fill=\\"#3a4452\\"\\n        />\\n        <rect\\n          x=\\"663.36\\"\\n          y=\\"354.40000000000003\\"\\n          width=\\"293.76000000000005\\"\\n          height=\\"10\\"\\n          rx=\\"6\\"\\n          fill=\\"#9aa5b5\\"\\n        />\\n        <rect\\n          x=\\"1175.0400000000002\\"\\n          y=\\"270.40000000000003\\"\\n          width=\\"449.28000000000003\\"\\n          height=\\"187.2\\"\\n          rx=\\"6\\"\\n          fill=\\"#ffffff\\"\\n        />\\n        <rect\\n          x=\\"1199.0400000000002\\"\\n          y=\\"294.40000000000003\\"\\n          width=\\"155.51999999999998\\"\\n          height=\\"12\\"\\n          rx=\\"6\\"\\n          fill=\\"#1f5fa8\\"\\n        />\\n        <rect\\n          x=\\"1199.0400000000002\\"\\n          y=\\"324.40000000000003\\"\\n          width=\\"345.6\\"\\n          height=\\"14\\"\\n          rx=\\"6\\"\\n          fill=\\"#3a4452\\"\\n        />\\n        <rect\\n          x=\\"1199.0400000000002\\"\\n          y=\\"354.40000000000003\\"\\n          width=\\"293.76000000000005\\"\\n          height=\\"10\\"\\n          rx=\\"6\\"\\n          fill=\\"#9aa5b5\\"\\n        />\\n      </svg>\\n      <figcaption class=\\"cf-image-slide__caption\\">\\n        Layout of the storefront portal home page in October 2026: a banner and\\n        3 task cards. Source: records team.\\n      </figcaption>\\n    </figure>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">15</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var lr=t({Sample1:()=>L,Sample2:()=>R,Sample3:()=>z,__namedExportsOrder:()=>dr,default:()=>ur}),ur,L,R,z,dr;function ei(){return(ei=e((()=>{n(),ur={render:r,title:`Components/Slides/Layer stack slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The layer stack slide shows 3 to 5 layers as horizontal bars from the most specific layer at the top to the most foundational at the bottom, with the owner of each layer.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Explain the layers of the greenfield platform: account workloads, account bootstrap, shared networking, organization policy, and cloud identity.
- Show which team owns each layer.

## When not to use

- A flow between components: use [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs).
- Three equal items with no order: use [\`three-column-slide\`](?path=/docs/components-slides-three-column-slide--docs).
- A hierarchy of people: use [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs) with \`direction="down"\`.

## Content rules

1. The title states the structure: "5 layers separate account work from platform controls".
2. Example layers, top to bottom: "Account workloads" (Applications and data; Account or vendor); "Account bootstrap" (Project, service account, and SSO mapping; Example Company support team); "Shared networking" (VPN to on-premises and shared VPC hub; Example Company support team); "Organization policy" (Folders and security rules; Example Company support team); "Cloud identity" (Directory, SSO, and billing; Example Company support team).
3. The owner column names a team. It does not name a person.
4. Layer names are nouns in sentence case with no final period.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, bars from top to bottom (name, description, owner), footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: the stack is an ordered list. The speaker notes state that the order is top (specific) to bottom (foundation).
- 1.4.1 Use of color: the focus bar carries the words "In focus" and a heavier border.
- ARIA pattern: none.

## Related items

- [\`three-column-slide\`](?path=/docs/components-slides-three-column-slide--docs): parallel items.
- [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs): flows.
- [\`phased-plan-sequence\`](?path=/docs/components-slides-phased-plan-sequence--docs): layers added across phases.`,components:{},events:[]}}},L={name:`Plain stack`,args:{innerHTML:`<section
  class="cf-slide-frame cf-layer-stack-slide"
  aria-labelledby="slide-5-layers-separate-business-unit-work-fro"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-5-layers-separate-business-unit-work-fro"
    >
      5 layers separate business unit work from platform controls
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <ol class="cf-layer-stack-slide__stack">
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Business unit workloads</p>
        <p class="cf-layer-stack-slide__description">Applications and data</p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Business unit or
          vendor
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Business unit bootstrap</p>
        <p class="cf-layer-stack-slide__description">
          Project, service account, and sign-on mapping
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Shared networking</p>
        <p class="cf-layer-stack-slide__description">
          VPN to on-premises and shared network hub
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Organization policy</p>
        <p class="cf-layer-stack-slide__description">
          Folders and security rules
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Cloud identity</p>
        <p class="cf-layer-stack-slide__description">
          Directory, sign-on, and billing
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
    </ol>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">9</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},R={name:`Stack with a layer in focus`,args:{innerHTML:`<section
  class="cf-slide-frame cf-layer-stack-slide"
  aria-labelledby="slide-shared-networking-connects-every-busines"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-shared-networking-connects-every-busines"
    >
      Shared networking connects every business unit to on-premises systems
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <ol class="cf-layer-stack-slide__stack">
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Business unit workloads</p>
        <p class="cf-layer-stack-slide__description">Applications and data</p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Business unit or
          vendor
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Business unit bootstrap</p>
        <p class="cf-layer-stack-slide__description">
          Project, service account, and sign-on mapping
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer cf-layer-stack-slide__layer--focus">
        <p class="cf-layer-stack-slide__name">
          Shared networking<span class="cf-layer-stack-slide__tag">In
          focus</span>
        </p>
        <p class="cf-layer-stack-slide__description">
          VPN to on-premises and shared network hub
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Organization policy</p>
        <p class="cf-layer-stack-slide__description">
          Folders and security rules
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Cloud identity</p>
        <p class="cf-layer-stack-slide__description">
          Directory, sign-on, and billing
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
    </ol>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">9</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},z={name:`Another layer in focus`,args:{innerHTML:`<section
  class="cf-slide-frame cf-layer-stack-slide"
  aria-labelledby="slide-organization-policy-applies-security-rul"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-organization-policy-applies-security-rul"
    >
      Organization policy applies security rules before any workload exists
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <ol class="cf-layer-stack-slide__stack">
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Business unit workloads</p>
        <p class="cf-layer-stack-slide__description">Applications and data</p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Business unit or
          vendor
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Business unit bootstrap</p>
        <p class="cf-layer-stack-slide__description">
          Project, service account, and sign-on mapping
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Shared networking</p>
        <p class="cf-layer-stack-slide__description">
          VPN to on-premises and shared network hub
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer cf-layer-stack-slide__layer--focus">
        <p class="cf-layer-stack-slide__name">
          Organization policy<span class="cf-layer-stack-slide__tag">In
          focus</span>
        </p>
        <p class="cf-layer-stack-slide__description">
          Folders and security rules
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
      <li class="cf-layer-stack-slide__layer">
        <p class="cf-layer-stack-slide__name">Cloud identity</p>
        <p class="cf-layer-stack-slide__description">
          Directory, sign-on, and billing
        </p>
        <p class="cf-layer-stack-slide__owner">
          <span class="cf-visually-hidden-text">Owner: </span>Platform team
        </p>
      </li>
    </ol>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">10</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dr=[`Sample1`,`Sample2`,`Sample3`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Plain stack",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-layer-stack-slide\\"\\n  aria-labelledby=\\"slide-5-layers-separate-business-unit-work-fro\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-5-layers-separate-business-unit-work-fro\\"\\n    >\\n      5 layers separate business unit work from platform controls\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <ol class=\\"cf-layer-stack-slide__stack\\">\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Business unit workloads</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">Applications and data</p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Business unit or\\n          vendor\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Business unit bootstrap</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          Project, service account, and sign-on mapping\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Shared networking</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          VPN to on-premises and shared network hub\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Organization policy</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          Folders and security rules\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Cloud identity</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          Directory, sign-on, and billing\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n    </ol>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">9</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Stack with a layer in focus",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-layer-stack-slide\\"\\n  aria-labelledby=\\"slide-shared-networking-connects-every-busines\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-shared-networking-connects-every-busines\\"\\n    >\\n      Shared networking connects every business unit to on-premises systems\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <ol class=\\"cf-layer-stack-slide__stack\\">\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Business unit workloads</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">Applications and data</p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Business unit or\\n          vendor\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Business unit bootstrap</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          Project, service account, and sign-on mapping\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer cf-layer-stack-slide__layer--focus\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">\\n          Shared networking<span class=\\"cf-layer-stack-slide__tag\\">In\\n          focus</span>\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          VPN to on-premises and shared network hub\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Organization policy</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          Folders and security rules\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Cloud identity</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          Directory, sign-on, and billing\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n    </ol>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">9</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Another layer in focus",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-layer-stack-slide\\"\\n  aria-labelledby=\\"slide-organization-policy-applies-security-rul\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-organization-policy-applies-security-rul\\"\\n    >\\n      Organization policy applies security rules before any workload exists\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <ol class=\\"cf-layer-stack-slide__stack\\">\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Business unit workloads</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">Applications and data</p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Business unit or\\n          vendor\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Business unit bootstrap</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          Project, service account, and sign-on mapping\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Shared networking</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          VPN to on-premises and shared network hub\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer cf-layer-stack-slide__layer--focus\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">\\n          Organization policy<span class=\\"cf-layer-stack-slide__tag\\">In\\n          focus</span>\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          Folders and security rules\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n      <li class=\\"cf-layer-stack-slide__layer\\">\\n        <p class=\\"cf-layer-stack-slide__name\\">Cloud identity</p>\\n        <p class=\\"cf-layer-stack-slide__description\\">\\n          Directory, sign-on, and billing\\n        </p>\\n        <p class=\\"cf-layer-stack-slide__owner\\">\\n          <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform team\\n        </p>\\n      </li>\\n    </ol>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">10</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...z.parameters?.docs?.source}}}})))()}var ti=t({Sample1:()=>B,Sample2:()=>V,Sample3:()=>H,__namedExportsOrder:()=>ri,default:()=>ni}),ni,B,V,H,ri;function ii(){return(ii=e((()=>{n(),ni={render:r,title:`Components/Slides/Metric slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The metric slide shows 3 to 6 key figures for one period, each with a label and a comparison, under a title that states what they add up to.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Report the headline figures of a program, such as service projects in production and spend against budget.
- Open a section with its main numbers before the detail slides.

## When not to use

- A trend over time: use [\`chart-slide\`](?path=/docs/components-slides-chart-slide--docs).
- More than 6 figures or figures with many attributes: use [\`table-slide\`](?path=/docs/components-slides-table-slide--docs).
- One number that is the whole message: use [\`quote-slide\`](?path=/docs/components-slides-quote-slide--docs) with the number as the statement.

## Content rules

1. The title states what the figures show: "Cloud adoption grew on every measure in October".
2. Cell labels name the measure: "Workloads in production", "Spend against budget", "Open critical findings".
3. Figures use digits, comma separators, and the unit symbol: "47", "$412K", "4". Percentages read "88 percent".
4. A comparison line names the direction in words: "Up 6 from September".
5. The source line reads "Source: Service billing export and Security Command Center, October 31, 2026".
6. Example set of 6: Workloads in production 47; Accounts onboarded 7 of 19; Spend against budget 88 percent; Open critical findings 4; Median project request time 3 days; Landing zone uptime 99.95 percent.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, period, cells left to right then top to bottom (label, figure, comparison), source line, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.4.1 Use of color: the comparison line carries the direction in words and the good or bad meaning in a shape.
- 1.3.1 Info and relationships: each cell is a group of label, figure, and comparison, read in that order.
- ARIA pattern: none.

## Related items

- [\`metric-strip\`](?path=/docs/components-data-display-metric-strip--docs), [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs), [\`metric-card\`](?path=/docs/components-cards-metric-card--docs): the web equivalents of a figure cell.
- [\`chart-slide\`](?path=/docs/components-slides-chart-slide--docs): the trend behind a figure.
- [\`big-number-block\`](?path=/docs/components-slides-big-number-block--docs): the large figure part.`,components:{},events:[]}}},B={name:`Six figures`,args:{innerHTML:`<section
  class="cf-slide-frame cf-metric-slide"
  aria-labelledby="slide-cloud-adoption-grew-on-every-measure-in-"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-cloud-adoption-grew-on-every-measure-in-"
    >
      Cloud adoption grew on every measure in October
    </h2>
    <p class="cf-slide-frame__lead">
      October 2026, compared with September 2026
    </p>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-metric-slide__grid cf-metric-slide__grid--6">
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Workloads in production</p>
          <p class="cf-big-number-block__value">47</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better">
            Up 6 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Business units onboarded</p>
          <p class="cf-big-number-block__value">7 of 19</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better">
            Up 1 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Spend against budget</p>
          <p class="cf-big-number-block__value">88 percent</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">
            Down 4 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Open critical findings</p>
          <p class="cf-big-number-block__value">4</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">
            Down 9 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Median project request time</p>
          <p class="cf-big-number-block__value">3 days</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">
            Down 1 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Landing zone uptime</p>
          <p class="cf-big-number-block__value">99.95 percent</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--flat">
            No change
          </p>
        </div>
      </div>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Cloud billing
      export and security findings report, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">6</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},V={name:`Three figures`,args:{innerHTML:`<section
  class="cf-slide-frame cf-metric-slide"
  aria-labelledby="slide-cloud-adoption-grew-on-every-measure-in-2"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-cloud-adoption-grew-on-every-measure-in-2"
    >
      Cloud adoption grew on every measure in October
    </h2>
    <p class="cf-slide-frame__lead">
      October 2026, compared with September 2026
    </p>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-metric-slide__grid cf-metric-slide__grid--3">
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Workloads in production</p>
          <p class="cf-big-number-block__value">47</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better">
            Up 6 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Business units onboarded</p>
          <p class="cf-big-number-block__value">7 of 19</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better">
            Up 1 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Spend against budget</p>
          <p class="cf-big-number-block__value">88 percent</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">
            Down 4 from September
          </p>
        </div>
      </div>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Cloud billing
      export, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">6</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},H={name:`Four figures with a worse change`,args:{innerHTML:`<section
  class="cf-slide-frame cf-metric-slide"
  aria-labelledby="slide-security-findings-fell-while-production-"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-security-findings-fell-while-production-"
    >
      Security findings fell while production workloads grew
    </h2>
    <p class="cf-slide-frame__lead">
      October 2026, compared with September 2026
    </p>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-metric-slide__grid cf-metric-slide__grid--4">
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Open critical findings</p>
          <p class="cf-big-number-block__value">4</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">
            Down 9 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Production workloads</p>
          <p class="cf-big-number-block__value">47</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better">
            Up 6 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">Open high findings</p>
          <p class="cf-big-number-block__value">31</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--worse">
            Up 4 from September
          </p>
        </div>
      </div>
      <div class="cf-metric-slide__cell">
        <div class="cf-big-number-block">
          <p class="cf-big-number-block__label">
            Days to close a critical finding
          </p>
          <p class="cf-big-number-block__value">5</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">
            Down 3 from September
          </p>
        </div>
      </div>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Security findings
      report and asset inventory, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">11</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ri=[`Sample1`,`Sample2`,`Sample3`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "Six figures",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-metric-slide\\"\\n  aria-labelledby=\\"slide-cloud-adoption-grew-on-every-measure-in-\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-cloud-adoption-grew-on-every-measure-in-\\"\\n    >\\n      Cloud adoption grew on every measure in October\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      October 2026, compared with September 2026\\n    </p>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-metric-slide__grid cf-metric-slide__grid--6\\">\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Workloads in production</p>\\n          <p class=\\"cf-big-number-block__value\\">47</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better\\">\\n            Up 6 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Business units onboarded</p>\\n          <p class=\\"cf-big-number-block__value\\">7 of 19</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better\\">\\n            Up 1 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Spend against budget</p>\\n          <p class=\\"cf-big-number-block__value\\">88 percent</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better\\">\\n            Down 4 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Open critical findings</p>\\n          <p class=\\"cf-big-number-block__value\\">4</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better\\">\\n            Down 9 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Median project request time</p>\\n          <p class=\\"cf-big-number-block__value\\">3 days</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better\\">\\n            Down 1 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Landing zone uptime</p>\\n          <p class=\\"cf-big-number-block__value\\">99.95 percent</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--flat\\">\\n            No change\\n          </p>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud billing\\n      export and security findings report, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">6</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Three figures",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-metric-slide\\"\\n  aria-labelledby=\\"slide-cloud-adoption-grew-on-every-measure-in-2\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-cloud-adoption-grew-on-every-measure-in-2\\"\\n    >\\n      Cloud adoption grew on every measure in October\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      October 2026, compared with September 2026\\n    </p>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-metric-slide__grid cf-metric-slide__grid--3\\">\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Workloads in production</p>\\n          <p class=\\"cf-big-number-block__value\\">47</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better\\">\\n            Up 6 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Business units onboarded</p>\\n          <p class=\\"cf-big-number-block__value\\">7 of 19</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better\\">\\n            Up 1 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Spend against budget</p>\\n          <p class=\\"cf-big-number-block__value\\">88 percent</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better\\">\\n            Down 4 from September\\n          </p>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud billing\\n      export, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">6</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Four figures with a worse change",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-metric-slide\\"\\n  aria-labelledby=\\"slide-security-findings-fell-while-production-\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-security-findings-fell-while-production-\\"\\n    >\\n      Security findings fell while production workloads grew\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      October 2026, compared with September 2026\\n    </p>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-metric-slide__grid cf-metric-slide__grid--4\\">\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Open critical findings</p>\\n          <p class=\\"cf-big-number-block__value\\">4</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better\\">\\n            Down 9 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Production workloads</p>\\n          <p class=\\"cf-big-number-block__value\\">47</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better\\">\\n            Up 6 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">Open high findings</p>\\n          <p class=\\"cf-big-number-block__value\\">31</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--worse\\">\\n            Up 4 from September\\n          </p>\\n        </div>\\n      </div>\\n      <div class=\\"cf-metric-slide__cell\\">\\n        <div class=\\"cf-big-number-block\\">\\n          <p class=\\"cf-big-number-block__label\\">\\n            Days to close a critical finding\\n          </p>\\n          <p class=\\"cf-big-number-block__value\\">5</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better\\">\\n            Down 3 from September\\n          </p>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Security findings\\n      report and asset inventory, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">11</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...H.parameters?.docs?.source}}}})))()}var ai=t({Sample1:()=>U,Sample2:()=>W,Sample3:()=>G,__namedExportsOrder:()=>si,default:()=>oi}),oi,U,W,G,si;function ci(){return(ci=e((()=>{n(),oi={render:r,title:`Components/Slides/Phased plan sequence`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The phased plan sequence is a timeline slide followed by one slide for each phase, drawn on the same structure, with the parts that are new and the parts reused from earlier phases marked.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Present a migration of an account workload in phases, such as moving Harbor Supply Company storefront system into the landing zone.
- Show how a platform grows layer by layer over a year.

## When not to use

- A single end state with no phases: use [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs).
- Milestones only: use [\`timeline-slide\`](?path=/docs/components-slides-timeline-slide--docs).

## Content rules

1. Every phase slide has the eyebrow "Phase 2 of 3" and a 1 line title that states what the phase adds: "Phase 2 replicates the storefront database to Cloud SQL".
2. A part keeps its position, size, and label on every phase slide. A part that moves or is renamed between phases is a different part. Every phase slide lays out every part of the plan: a part added in a later phase keeps its space and is not shown, and a New or Retired tag does not change the size of its part.
3. The legend on every phase slide lists "New in this phase" and "Reused from earlier phases". The legend lists "Retired" only when a part is retired.
4. Example phases for the storefront system: Phase 1 "Foundation, January to March 2027" (project, shared VPC attachment, VPN reachability); Phase 2 "Data, April to June 2027" (database replication to Cloud SQL); Phase 3 "Cutover, July to September 2027" (Cloud Run service serves traffic; on-premises application retired).
5. The final phase slide shows the end state. No part is tagged New on the plan summary.

## Accessibility

- 2.4.2 Page titled: every slide in the sequence has its own unique title.
- 1.3.2 Meaningful sequence: the slide order is the reading order, and a screen reader user reaches the slides in that order.
- 2.4.6 Headings and labels: the titles state the message of each slide, so the titles read in order as a summary of the sequence.
- 1.4.1 Use of color: New and Retired are marked by a tag with a word and by border style.
- 1.1.1 Non-text content: each diagram has alt text, and the speaker notes list the parts added and retired in the phase.
- ARIA pattern: none.

## Related items

- [\`timeline-slide\`](?path=/docs/components-slides-timeline-slide--docs), [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs), [\`layer-stack-slide\`](?path=/docs/components-slides-layer-stack-slide--docs): the layouts.`,components:{},events:[]}}},U={name:`Timeline then phase 1`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack cf-stack--loose">
    <div class="cf-stack cf-stack--tight">
      <p class="cf-caption-text">Slide 1 of 2: Timeline slide</p>
      <section
        class="cf-slide-frame cf-timeline-slide"
        aria-labelledby="slide-the-cutover-takes-3-phases-in-2027"
      >
        <header class="cf-slide-frame__header">
          <h2
            class="cf-slide-frame__title"
            id="slide-the-cutover-takes-3-phases-in-2027"
          >
            The cutover takes 3 phases in 2027
          </h2>
        </header>
        <div class="cf-slide-frame__body ">
          <ul
            class="cf-timeline-slide__phases cf-timeline-slide__phases--count-3"
            role="list"
            aria-label="Phases"
          >
            <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-1">
              Phase 1
            </li>
            <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-1">
              Phase 2
            </li>
            <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-1">
              Phase 3
            </li>
          </ul>
          <ol class="cf-timeline-slide__track cf-timeline-slide__track--count-3">
            <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--first">
              <p class="cf-timeline-slide__date">March 2027</p>
              <div class="cf-timeline-slide__marker-row">
                <span
                  class="cf-timeline-slide__marker cf-timeline-slide__marker--planned"
                  aria-hidden="true"
                ></span>
              </div>
              <p class="cf-timeline-slide__name">Foundation: network and VPN</p>
              <p class="cf-timeline-slide__status">
                <span class="cf-visually-hidden-text">Status: </span>Planned
              </p>
            </li>
            <li class="cf-timeline-slide__milestone">
              <p class="cf-timeline-slide__date">June 2027</p>
              <div class="cf-timeline-slide__marker-row">
                <span
                  class="cf-timeline-slide__marker cf-timeline-slide__marker--planned"
                  aria-hidden="true"
                ></span>
              </div>
              <p class="cf-timeline-slide__name">Data: replication</p>
              <p class="cf-timeline-slide__status">
                <span class="cf-visually-hidden-text">Status: </span>Planned
              </p>
            </li>
            <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--last">
              <p class="cf-timeline-slide__date">September 2027</p>
              <div class="cf-timeline-slide__marker-row">
                <span
                  class="cf-timeline-slide__marker cf-timeline-slide__marker--planned"
                  aria-hidden="true"
                ></span>
              </div>
              <p class="cf-timeline-slide__name">
                Cutover: container service live
              </p>
              <p class="cf-timeline-slide__status">
                <span class="cf-visually-hidden-text">Status: </span>Planned
              </p>
            </li>
          </ol>
        </div>
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">14</p>
          </div>
        </footer>
      </section>
    </div>
    <div class="cf-stack cf-stack--tight">
      <p class="cf-caption-text">
        Slide 2 of 2: Layer stack slide: phase 1 of 3
      </p>
      <section
        class="cf-slide-frame cf-layer-stack-slide"
        aria-labelledby="slide-phase-1-builds-the-base"
      >
        <header class="cf-slide-frame__header">
          <p class="cf-slide-eyebrow">
            <span class="cf-slide-eyebrow__label">Phase 1 of 3</span>
          </p>
          <h2 class="cf-slide-frame__title" id="slide-phase-1-builds-the-base">
            Phase 1 builds the base
          </h2>
        </header>
        <div class="cf-slide-frame__body ">
          <ol class="cf-phased-plan-sequence__stack">
            <li class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top">
              <p class="cf-layer-stack-slide__name">On-premises app</p>
              <p class="cf-layer-stack-slide__description">Serves to cutover</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li
              class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later"
              aria-hidden="true"
            >
              <p class="cf-layer-stack-slide__name">Container service</p>
              <p class="cf-layer-stack-slide__description">Serves traffic</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li
              class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later"
              aria-hidden="true"
            >
              <p class="cf-layer-stack-slide__name">Database</p>
              <p class="cf-layer-stack-slide__description">Database replica</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                VPN
                reachability<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">Links on-prem</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                Network
                attachment<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">Joins the hub</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                Business unit
                project<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">
                Project and account
              </p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
          </ol>
          <ul
            class="cf-phased-plan-sequence__legend"
            role="list"
            aria-label="Legend"
          >
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new" aria-hidden="true"></span>New
              in this phase
            </li>
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch" aria-hidden="true"></span>Reused
              from earlier phases
            </li>
          </ul>
        </div>
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">15</p>
          </div>
        </footer>
      </section>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W={name:`Phases 2 and 3`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack cf-stack--loose">
    <div class="cf-stack cf-stack--tight">
      <p class="cf-caption-text">
        Slide 1 of 2: Layer stack slide: phase 2 of 3
      </p>
      <section
        class="cf-slide-frame cf-layer-stack-slide"
        aria-labelledby="slide-phase-2-copies-the-data"
      >
        <header class="cf-slide-frame__header">
          <p class="cf-slide-eyebrow">
            <span class="cf-slide-eyebrow__label">Phase 2 of 3</span>
          </p>
          <h2 class="cf-slide-frame__title" id="slide-phase-2-copies-the-data">
            Phase 2 copies the data
          </h2>
        </header>
        <div class="cf-slide-frame__body ">
          <ol class="cf-phased-plan-sequence__stack">
            <li class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top">
              <p class="cf-layer-stack-slide__name">On-premises app</p>
              <p class="cf-layer-stack-slide__description">Serves to cutover</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li
              class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later"
              aria-hidden="true"
            >
              <p class="cf-layer-stack-slide__name">Container service</p>
              <p class="cf-layer-stack-slide__description">Serves traffic</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                Database<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">Database replica</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">VPN reachability</p>
              <p class="cf-layer-stack-slide__description">Links on-prem</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Network attachment</p>
              <p class="cf-layer-stack-slide__description">Joins the hub</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Business unit project</p>
              <p class="cf-layer-stack-slide__description">
                Project and account
              </p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
          </ol>
          <ul
            class="cf-phased-plan-sequence__legend"
            role="list"
            aria-label="Legend"
          >
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new" aria-hidden="true"></span>New
              in this phase
            </li>
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch" aria-hidden="true"></span>Reused
              from earlier phases
            </li>
          </ul>
        </div>
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">16</p>
          </div>
        </footer>
      </section>
    </div>
    <div class="cf-stack cf-stack--tight">
      <p class="cf-caption-text">
        Slide 2 of 2: Layer stack slide: phase 3 of 3
      </p>
      <section
        class="cf-slide-frame cf-layer-stack-slide"
        aria-labelledby="slide-phase-3-moves-traffic"
      >
        <header class="cf-slide-frame__header">
          <p class="cf-slide-eyebrow">
            <span class="cf-slide-eyebrow__label">Phase 3 of 3</span>
          </p>
          <h2 class="cf-slide-frame__title" id="slide-phase-3-moves-traffic">
            Phase 3 moves traffic
          </h2>
        </header>
        <div class="cf-slide-frame__body ">
          <ol class="cf-phased-plan-sequence__stack">
            <li class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top">
              <p class="cf-layer-stack-slide__name">
                On-premises
                app<span class="cf-phased-plan-sequence__tag">Retired</span>
              </p>
              <p class="cf-layer-stack-slide__description">Serves to cutover</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--retired"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                Container
                service<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">Serves traffic</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Database</p>
              <p class="cf-layer-stack-slide__description">Database replica</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">VPN reachability</p>
              <p class="cf-layer-stack-slide__description">Links on-prem</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Network attachment</p>
              <p class="cf-layer-stack-slide__description">Joins the hub</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Business unit project</p>
              <p class="cf-layer-stack-slide__description">
                Project and account
              </p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
          </ol>
          <ul
            class="cf-phased-plan-sequence__legend"
            role="list"
            aria-label="Legend"
          >
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new" aria-hidden="true"></span>New
              in this phase
            </li>
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch" aria-hidden="true"></span>Reused
              from earlier phases
            </li>
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--retired" aria-hidden="true"></span>Retired
            </li>
          </ul>
        </div>
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">17</p>
          </div>
        </footer>
      </section>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},G={name:`Full sequence`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack cf-stack--loose">
    <div class="cf-stack cf-stack--tight">
      <p class="cf-caption-text">Slide 1 of 5: Timeline slide</p>
      <section
        class="cf-slide-frame cf-timeline-slide"
        aria-labelledby="slide-the-cutover-takes-3-phases-in-2027-3"
      >
        <header class="cf-slide-frame__header">
          <h2
            class="cf-slide-frame__title"
            id="slide-the-cutover-takes-3-phases-in-2027-3"
          >
            The cutover takes 3 phases in 2027
          </h2>
        </header>
        <div class="cf-slide-frame__body ">
          <ul
            class="cf-timeline-slide__phases cf-timeline-slide__phases--count-3"
            role="list"
            aria-label="Phases"
          >
            <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-1">
              Phase 1
            </li>
            <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-1">
              Phase 2
            </li>
            <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-1">
              Phase 3
            </li>
          </ul>
          <ol class="cf-timeline-slide__track cf-timeline-slide__track--count-3">
            <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--first">
              <p class="cf-timeline-slide__date">March 2027</p>
              <div class="cf-timeline-slide__marker-row">
                <span
                  class="cf-timeline-slide__marker cf-timeline-slide__marker--planned"
                  aria-hidden="true"
                ></span>
              </div>
              <p class="cf-timeline-slide__name">Foundation: network and VPN</p>
              <p class="cf-timeline-slide__status">
                <span class="cf-visually-hidden-text">Status: </span>Planned
              </p>
            </li>
            <li class="cf-timeline-slide__milestone">
              <p class="cf-timeline-slide__date">June 2027</p>
              <div class="cf-timeline-slide__marker-row">
                <span
                  class="cf-timeline-slide__marker cf-timeline-slide__marker--planned"
                  aria-hidden="true"
                ></span>
              </div>
              <p class="cf-timeline-slide__name">Data: replication</p>
              <p class="cf-timeline-slide__status">
                <span class="cf-visually-hidden-text">Status: </span>Planned
              </p>
            </li>
            <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--last">
              <p class="cf-timeline-slide__date">September 2027</p>
              <div class="cf-timeline-slide__marker-row">
                <span
                  class="cf-timeline-slide__marker cf-timeline-slide__marker--planned"
                  aria-hidden="true"
                ></span>
              </div>
              <p class="cf-timeline-slide__name">
                Cutover: container service live
              </p>
              <p class="cf-timeline-slide__status">
                <span class="cf-visually-hidden-text">Status: </span>Planned
              </p>
            </li>
          </ol>
        </div>
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">14</p>
          </div>
        </footer>
      </section>
    </div>
    <div class="cf-stack cf-stack--tight">
      <p class="cf-caption-text">
        Slide 2 of 5: Layer stack slide: phase 1 of 3
      </p>
      <section
        class="cf-slide-frame cf-layer-stack-slide"
        aria-labelledby="slide-phase-1-builds-the-base-3"
      >
        <header class="cf-slide-frame__header">
          <p class="cf-slide-eyebrow">
            <span class="cf-slide-eyebrow__label">Phase 1 of 3</span>
          </p>
          <h2
            class="cf-slide-frame__title"
            id="slide-phase-1-builds-the-base-3"
          >
            Phase 1 builds the base
          </h2>
        </header>
        <div class="cf-slide-frame__body ">
          <ol class="cf-phased-plan-sequence__stack">
            <li class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top">
              <p class="cf-layer-stack-slide__name">On-premises app</p>
              <p class="cf-layer-stack-slide__description">Serves to cutover</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li
              class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later"
              aria-hidden="true"
            >
              <p class="cf-layer-stack-slide__name">Container service</p>
              <p class="cf-layer-stack-slide__description">Serves traffic</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li
              class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later"
              aria-hidden="true"
            >
              <p class="cf-layer-stack-slide__name">Database</p>
              <p class="cf-layer-stack-slide__description">Database replica</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                VPN
                reachability<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">Links on-prem</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                Network
                attachment<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">Joins the hub</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                Business unit
                project<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">
                Project and account
              </p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
          </ol>
          <ul
            class="cf-phased-plan-sequence__legend"
            role="list"
            aria-label="Legend"
          >
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new" aria-hidden="true"></span>New
              in this phase
            </li>
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch" aria-hidden="true"></span>Reused
              from earlier phases
            </li>
          </ul>
        </div>
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">15</p>
          </div>
        </footer>
      </section>
    </div>
    <div class="cf-stack cf-stack--tight">
      <p class="cf-caption-text">
        Slide 3 of 5: Layer stack slide: phase 2 of 3
      </p>
      <section
        class="cf-slide-frame cf-layer-stack-slide"
        aria-labelledby="slide-phase-2-copies-the-data-3"
      >
        <header class="cf-slide-frame__header">
          <p class="cf-slide-eyebrow">
            <span class="cf-slide-eyebrow__label">Phase 2 of 3</span>
          </p>
          <h2
            class="cf-slide-frame__title"
            id="slide-phase-2-copies-the-data-3"
          >
            Phase 2 copies the data
          </h2>
        </header>
        <div class="cf-slide-frame__body ">
          <ol class="cf-phased-plan-sequence__stack">
            <li class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top">
              <p class="cf-layer-stack-slide__name">On-premises app</p>
              <p class="cf-layer-stack-slide__description">Serves to cutover</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li
              class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later"
              aria-hidden="true"
            >
              <p class="cf-layer-stack-slide__name">Container service</p>
              <p class="cf-layer-stack-slide__description">Serves traffic</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                Database<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">Database replica</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">VPN reachability</p>
              <p class="cf-layer-stack-slide__description">Links on-prem</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Network attachment</p>
              <p class="cf-layer-stack-slide__description">Joins the hub</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Business unit project</p>
              <p class="cf-layer-stack-slide__description">
                Project and account
              </p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
          </ol>
          <ul
            class="cf-phased-plan-sequence__legend"
            role="list"
            aria-label="Legend"
          >
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new" aria-hidden="true"></span>New
              in this phase
            </li>
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch" aria-hidden="true"></span>Reused
              from earlier phases
            </li>
          </ul>
        </div>
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">16</p>
          </div>
        </footer>
      </section>
    </div>
    <div class="cf-stack cf-stack--tight">
      <p class="cf-caption-text">
        Slide 4 of 5: Layer stack slide: phase 3 of 3
      </p>
      <section
        class="cf-slide-frame cf-layer-stack-slide"
        aria-labelledby="slide-phase-3-moves-traffic-3"
      >
        <header class="cf-slide-frame__header">
          <p class="cf-slide-eyebrow">
            <span class="cf-slide-eyebrow__label">Phase 3 of 3</span>
          </p>
          <h2 class="cf-slide-frame__title" id="slide-phase-3-moves-traffic-3">
            Phase 3 moves traffic
          </h2>
        </header>
        <div class="cf-slide-frame__body ">
          <ol class="cf-phased-plan-sequence__stack">
            <li class="cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top">
              <p class="cf-layer-stack-slide__name">
                On-premises
                app<span class="cf-phased-plan-sequence__tag">Retired</span>
              </p>
              <p class="cf-layer-stack-slide__description">Serves to cutover</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--retired"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">
                Container
                service<span class="cf-phased-plan-sequence__tag">New</span>
              </p>
              <p class="cf-layer-stack-slide__description">Serves traffic</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
              <span
                class="cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new"
                aria-hidden="true"
              ></span>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Database</p>
              <p class="cf-layer-stack-slide__description">Database replica</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>App team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">VPN reachability</p>
              <p class="cf-layer-stack-slide__description">Links on-prem</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Network attachment</p>
              <p class="cf-layer-stack-slide__description">Joins the hub</p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
            <li class="cf-layer-stack-slide__layer">
              <p class="cf-layer-stack-slide__name">Business unit project</p>
              <p class="cf-layer-stack-slide__description">
                Project and account
              </p>
              <p class="cf-layer-stack-slide__owner">
                <span class="cf-visually-hidden-text">Owner: </span>Platform
                team
              </p>
            </li>
          </ol>
          <ul
            class="cf-phased-plan-sequence__legend"
            role="list"
            aria-label="Legend"
          >
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new" aria-hidden="true"></span>New
              in this phase
            </li>
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch" aria-hidden="true"></span>Reused
              from earlier phases
            </li>
            <li class="cf-phased-plan-sequence__legend-item">
              <span class="cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--retired" aria-hidden="true"></span>Retired
            </li>
          </ul>
        </div>
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">17</p>
          </div>
        </footer>
      </section>
    </div>
    <div class="cf-stack cf-stack--tight">
      <p class="cf-caption-text">
        Slide 5 of 5: Content slide: what the plan needs
      </p>
      <section
        class="cf-slide-frame cf-content-slide"
        aria-labelledby="slide-the-plan-needs-3-decisions"
      >
        <header class="cf-slide-frame__header">
          <h2
            class="cf-slide-frame__title"
            id="slide-the-plan-needs-3-decisions"
          >
            The plan needs 3 decisions
          </h2>
        </header>
        <div class="cf-slide-frame__body ">
          <ul class="cf-content-slide__list" role="list">
            <li class="cf-content-slide__item">Approve the 2027 budget.</li>
            <li class="cf-content-slide__item">
              Name an owner for each phase.
            </li>
            <li class="cf-content-slide__item">Confirm the cutover window.</li>
          </ul>
        </div>
        <footer class="cf-slide-footer">
          <p class="cf-slide-footer__name">
            Cloud platform briefing, October 2026
          </p>
          <div class="cf-slide-footer__number">
            <p class="cf-slide-number">18</p>
          </div>
        </footer>
      </section>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},si=[`Sample1`,`Sample2`,`Sample3`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Timeline then phase 1",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-caption-text\\">Slide 1 of 2: Timeline slide</p>\\n      <section\\n        class=\\"cf-slide-frame cf-timeline-slide\\"\\n        aria-labelledby=\\"slide-the-cutover-takes-3-phases-in-2027\\"\\n      >\\n        <header class=\\"cf-slide-frame__header\\">\\n          <h2\\n            class=\\"cf-slide-frame__title\\"\\n            id=\\"slide-the-cutover-takes-3-phases-in-2027\\"\\n          >\\n            The cutover takes 3 phases in 2027\\n          </h2>\\n        </header>\\n        <div class=\\"cf-slide-frame__body \\">\\n          <ul\\n            class=\\"cf-timeline-slide__phases cf-timeline-slide__phases--count-3\\"\\n            role=\\"list\\"\\n            aria-label=\\"Phases\\"\\n          >\\n            <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-1\\">\\n              Phase 1\\n            </li>\\n            <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-1\\">\\n              Phase 2\\n            </li>\\n            <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-1\\">\\n              Phase 3\\n            </li>\\n          </ul>\\n          <ol class=\\"cf-timeline-slide__track cf-timeline-slide__track--count-3\\">\\n            <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--first\\">\\n              <p class=\\"cf-timeline-slide__date\\">March 2027</p>\\n              <div class=\\"cf-timeline-slide__marker-row\\">\\n                <span\\n                  class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--planned\\"\\n                  aria-hidden=\\"true\\"\\n                ></span>\\n              </div>\\n              <p class=\\"cf-timeline-slide__name\\">Foundation: network and VPN</p>\\n              <p class=\\"cf-timeline-slide__status\\">\\n                <span class=\\"cf-visually-hidden-text\\">Status: </span>Planned\\n              </p>\\n            </li>\\n            <li class=\\"cf-timeline-slide__milestone\\">\\n              <p class=\\"cf-timeline-slide__date\\">June 2027</p>\\n              <div class=\\"cf-timeline-slide__marker-row\\">\\n                <span\\n                  class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--planned\\"\\n                  aria-hidden=\\"true\\"\\n                ></span>\\n              </div>\\n              <p class=\\"cf-timeline-slide__name\\">Data: replication</p>\\n              <p class=\\"cf-timeline-slide__status\\">\\n                <span class=\\"cf-visually-hidden-text\\">Status: </span>Planned\\n              </p>\\n            </li>\\n            <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--last\\">\\n              <p class=\\"cf-timeline-slide__date\\">September 2027</p>\\n              <div class=\\"cf-timeline-slide__marker-row\\">\\n                <span\\n                  class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--planned\\"\\n                  aria-hidden=\\"true\\"\\n                ></span>\\n              </div>\\n              <p class=\\"cf-timeline-slide__name\\">\\n                Cutover: container service live\\n              </p>\\n              <p class=\\"cf-timeline-slide__status\\">\\n                <span class=\\"cf-visually-hidden-text\\">Status: </span>Planned\\n              </p>\\n            </li>\\n          </ol>\\n        </div>\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">14</p>\\n          </div>\\n        </footer>\\n      </section>\\n    </div>\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-caption-text\\">\\n        Slide 2 of 2: Layer stack slide: phase 1 of 3\\n      </p>\\n      <section\\n        class=\\"cf-slide-frame cf-layer-stack-slide\\"\\n        aria-labelledby=\\"slide-phase-1-builds-the-base\\"\\n      >\\n        <header class=\\"cf-slide-frame__header\\">\\n          <p class=\\"cf-slide-eyebrow\\">\\n            <span class=\\"cf-slide-eyebrow__label\\">Phase 1 of 3</span>\\n          </p>\\n          <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-phase-1-builds-the-base\\">\\n            Phase 1 builds the base\\n          </h2>\\n        </header>\\n        <div class=\\"cf-slide-frame__body \\">\\n          <ol class=\\"cf-phased-plan-sequence__stack\\">\\n            <li class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">On-premises app</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves to cutover</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li\\n              class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <p class=\\"cf-layer-stack-slide__name\\">Container service</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves traffic</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li\\n              class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <p class=\\"cf-layer-stack-slide__name\\">Database</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Database replica</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                VPN\\n                reachability<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Links on-prem</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                Network\\n                attachment<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Joins the hub</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                Business unit\\n                project<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">\\n                Project and account\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n          </ol>\\n          <ul\\n            class=\\"cf-phased-plan-sequence__legend\\"\\n            role=\\"list\\"\\n            aria-label=\\"Legend\\"\\n          >\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new\\" aria-hidden=\\"true\\"></span>New\\n              in this phase\\n            </li>\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch\\" aria-hidden=\\"true\\"></span>Reused\\n              from earlier phases\\n            </li>\\n          </ul>\\n        </div>\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">15</p>\\n          </div>\\n        </footer>\\n      </section>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Phases 2 and 3",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-caption-text\\">\\n        Slide 1 of 2: Layer stack slide: phase 2 of 3\\n      </p>\\n      <section\\n        class=\\"cf-slide-frame cf-layer-stack-slide\\"\\n        aria-labelledby=\\"slide-phase-2-copies-the-data\\"\\n      >\\n        <header class=\\"cf-slide-frame__header\\">\\n          <p class=\\"cf-slide-eyebrow\\">\\n            <span class=\\"cf-slide-eyebrow__label\\">Phase 2 of 3</span>\\n          </p>\\n          <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-phase-2-copies-the-data\\">\\n            Phase 2 copies the data\\n          </h2>\\n        </header>\\n        <div class=\\"cf-slide-frame__body \\">\\n          <ol class=\\"cf-phased-plan-sequence__stack\\">\\n            <li class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">On-premises app</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves to cutover</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li\\n              class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <p class=\\"cf-layer-stack-slide__name\\">Container service</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves traffic</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                Database<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Database replica</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">VPN reachability</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Links on-prem</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Network attachment</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Joins the hub</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Business unit project</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">\\n                Project and account\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n          </ol>\\n          <ul\\n            class=\\"cf-phased-plan-sequence__legend\\"\\n            role=\\"list\\"\\n            aria-label=\\"Legend\\"\\n          >\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new\\" aria-hidden=\\"true\\"></span>New\\n              in this phase\\n            </li>\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch\\" aria-hidden=\\"true\\"></span>Reused\\n              from earlier phases\\n            </li>\\n          </ul>\\n        </div>\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">16</p>\\n          </div>\\n        </footer>\\n      </section>\\n    </div>\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-caption-text\\">\\n        Slide 2 of 2: Layer stack slide: phase 3 of 3\\n      </p>\\n      <section\\n        class=\\"cf-slide-frame cf-layer-stack-slide\\"\\n        aria-labelledby=\\"slide-phase-3-moves-traffic\\"\\n      >\\n        <header class=\\"cf-slide-frame__header\\">\\n          <p class=\\"cf-slide-eyebrow\\">\\n            <span class=\\"cf-slide-eyebrow__label\\">Phase 3 of 3</span>\\n          </p>\\n          <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-phase-3-moves-traffic\\">\\n            Phase 3 moves traffic\\n          </h2>\\n        </header>\\n        <div class=\\"cf-slide-frame__body \\">\\n          <ol class=\\"cf-phased-plan-sequence__stack\\">\\n            <li class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                On-premises\\n                app<span class=\\"cf-phased-plan-sequence__tag\\">Retired</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves to cutover</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--retired\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                Container\\n                service<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves traffic</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Database</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Database replica</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">VPN reachability</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Links on-prem</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Network attachment</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Joins the hub</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Business unit project</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">\\n                Project and account\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n          </ol>\\n          <ul\\n            class=\\"cf-phased-plan-sequence__legend\\"\\n            role=\\"list\\"\\n            aria-label=\\"Legend\\"\\n          >\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new\\" aria-hidden=\\"true\\"></span>New\\n              in this phase\\n            </li>\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch\\" aria-hidden=\\"true\\"></span>Reused\\n              from earlier phases\\n            </li>\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--retired\\" aria-hidden=\\"true\\"></span>Retired\\n            </li>\\n          </ul>\\n        </div>\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">17</p>\\n          </div>\\n        </footer>\\n      </section>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Full sequence",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-caption-text\\">Slide 1 of 5: Timeline slide</p>\\n      <section\\n        class=\\"cf-slide-frame cf-timeline-slide\\"\\n        aria-labelledby=\\"slide-the-cutover-takes-3-phases-in-2027-3\\"\\n      >\\n        <header class=\\"cf-slide-frame__header\\">\\n          <h2\\n            class=\\"cf-slide-frame__title\\"\\n            id=\\"slide-the-cutover-takes-3-phases-in-2027-3\\"\\n          >\\n            The cutover takes 3 phases in 2027\\n          </h2>\\n        </header>\\n        <div class=\\"cf-slide-frame__body \\">\\n          <ul\\n            class=\\"cf-timeline-slide__phases cf-timeline-slide__phases--count-3\\"\\n            role=\\"list\\"\\n            aria-label=\\"Phases\\"\\n          >\\n            <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-1\\">\\n              Phase 1\\n            </li>\\n            <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-1\\">\\n              Phase 2\\n            </li>\\n            <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-1\\">\\n              Phase 3\\n            </li>\\n          </ul>\\n          <ol class=\\"cf-timeline-slide__track cf-timeline-slide__track--count-3\\">\\n            <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--first\\">\\n              <p class=\\"cf-timeline-slide__date\\">March 2027</p>\\n              <div class=\\"cf-timeline-slide__marker-row\\">\\n                <span\\n                  class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--planned\\"\\n                  aria-hidden=\\"true\\"\\n                ></span>\\n              </div>\\n              <p class=\\"cf-timeline-slide__name\\">Foundation: network and VPN</p>\\n              <p class=\\"cf-timeline-slide__status\\">\\n                <span class=\\"cf-visually-hidden-text\\">Status: </span>Planned\\n              </p>\\n            </li>\\n            <li class=\\"cf-timeline-slide__milestone\\">\\n              <p class=\\"cf-timeline-slide__date\\">June 2027</p>\\n              <div class=\\"cf-timeline-slide__marker-row\\">\\n                <span\\n                  class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--planned\\"\\n                  aria-hidden=\\"true\\"\\n                ></span>\\n              </div>\\n              <p class=\\"cf-timeline-slide__name\\">Data: replication</p>\\n              <p class=\\"cf-timeline-slide__status\\">\\n                <span class=\\"cf-visually-hidden-text\\">Status: </span>Planned\\n              </p>\\n            </li>\\n            <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--last\\">\\n              <p class=\\"cf-timeline-slide__date\\">September 2027</p>\\n              <div class=\\"cf-timeline-slide__marker-row\\">\\n                <span\\n                  class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--planned\\"\\n                  aria-hidden=\\"true\\"\\n                ></span>\\n              </div>\\n              <p class=\\"cf-timeline-slide__name\\">\\n                Cutover: container service live\\n              </p>\\n              <p class=\\"cf-timeline-slide__status\\">\\n                <span class=\\"cf-visually-hidden-text\\">Status: </span>Planned\\n              </p>\\n            </li>\\n          </ol>\\n        </div>\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">14</p>\\n          </div>\\n        </footer>\\n      </section>\\n    </div>\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-caption-text\\">\\n        Slide 2 of 5: Layer stack slide: phase 1 of 3\\n      </p>\\n      <section\\n        class=\\"cf-slide-frame cf-layer-stack-slide\\"\\n        aria-labelledby=\\"slide-phase-1-builds-the-base-3\\"\\n      >\\n        <header class=\\"cf-slide-frame__header\\">\\n          <p class=\\"cf-slide-eyebrow\\">\\n            <span class=\\"cf-slide-eyebrow__label\\">Phase 1 of 3</span>\\n          </p>\\n          <h2\\n            class=\\"cf-slide-frame__title\\"\\n            id=\\"slide-phase-1-builds-the-base-3\\"\\n          >\\n            Phase 1 builds the base\\n          </h2>\\n        </header>\\n        <div class=\\"cf-slide-frame__body \\">\\n          <ol class=\\"cf-phased-plan-sequence__stack\\">\\n            <li class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">On-premises app</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves to cutover</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li\\n              class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <p class=\\"cf-layer-stack-slide__name\\">Container service</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves traffic</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li\\n              class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <p class=\\"cf-layer-stack-slide__name\\">Database</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Database replica</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                VPN\\n                reachability<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Links on-prem</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                Network\\n                attachment<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Joins the hub</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                Business unit\\n                project<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">\\n                Project and account\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n          </ol>\\n          <ul\\n            class=\\"cf-phased-plan-sequence__legend\\"\\n            role=\\"list\\"\\n            aria-label=\\"Legend\\"\\n          >\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new\\" aria-hidden=\\"true\\"></span>New\\n              in this phase\\n            </li>\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch\\" aria-hidden=\\"true\\"></span>Reused\\n              from earlier phases\\n            </li>\\n          </ul>\\n        </div>\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">15</p>\\n          </div>\\n        </footer>\\n      </section>\\n    </div>\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-caption-text\\">\\n        Slide 3 of 5: Layer stack slide: phase 2 of 3\\n      </p>\\n      <section\\n        class=\\"cf-slide-frame cf-layer-stack-slide\\"\\n        aria-labelledby=\\"slide-phase-2-copies-the-data-3\\"\\n      >\\n        <header class=\\"cf-slide-frame__header\\">\\n          <p class=\\"cf-slide-eyebrow\\">\\n            <span class=\\"cf-slide-eyebrow__label\\">Phase 2 of 3</span>\\n          </p>\\n          <h2\\n            class=\\"cf-slide-frame__title\\"\\n            id=\\"slide-phase-2-copies-the-data-3\\"\\n          >\\n            Phase 2 copies the data\\n          </h2>\\n        </header>\\n        <div class=\\"cf-slide-frame__body \\">\\n          <ol class=\\"cf-phased-plan-sequence__stack\\">\\n            <li class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">On-premises app</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves to cutover</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li\\n              class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--later\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <p class=\\"cf-layer-stack-slide__name\\">Container service</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves traffic</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                Database<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Database replica</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">VPN reachability</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Links on-prem</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Network attachment</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Joins the hub</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Business unit project</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">\\n                Project and account\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n          </ol>\\n          <ul\\n            class=\\"cf-phased-plan-sequence__legend\\"\\n            role=\\"list\\"\\n            aria-label=\\"Legend\\"\\n          >\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new\\" aria-hidden=\\"true\\"></span>New\\n              in this phase\\n            </li>\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch\\" aria-hidden=\\"true\\"></span>Reused\\n              from earlier phases\\n            </li>\\n          </ul>\\n        </div>\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">16</p>\\n          </div>\\n        </footer>\\n      </section>\\n    </div>\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-caption-text\\">\\n        Slide 4 of 5: Layer stack slide: phase 3 of 3\\n      </p>\\n      <section\\n        class=\\"cf-slide-frame cf-layer-stack-slide\\"\\n        aria-labelledby=\\"slide-phase-3-moves-traffic-3\\"\\n      >\\n        <header class=\\"cf-slide-frame__header\\">\\n          <p class=\\"cf-slide-eyebrow\\">\\n            <span class=\\"cf-slide-eyebrow__label\\">Phase 3 of 3</span>\\n          </p>\\n          <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-phase-3-moves-traffic-3\\">\\n            Phase 3 moves traffic\\n          </h2>\\n        </header>\\n        <div class=\\"cf-slide-frame__body \\">\\n          <ol class=\\"cf-phased-plan-sequence__stack\\">\\n            <li class=\\"cf-layer-stack-slide__layer cf-phased-plan-sequence__part--top\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                On-premises\\n                app<span class=\\"cf-phased-plan-sequence__tag\\">Retired</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves to cutover</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--retired\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">\\n                Container\\n                service<span class=\\"cf-phased-plan-sequence__tag\\">New</span>\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Serves traffic</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n              <span\\n                class=\\"cf-phased-plan-sequence__outline cf-phased-plan-sequence__outline--new\\"\\n                aria-hidden=\\"true\\"\\n              ></span>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Database</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Database replica</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>App team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">VPN reachability</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Links on-prem</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Network attachment</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">Joins the hub</p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n            <li class=\\"cf-layer-stack-slide__layer\\">\\n              <p class=\\"cf-layer-stack-slide__name\\">Business unit project</p>\\n              <p class=\\"cf-layer-stack-slide__description\\">\\n                Project and account\\n              </p>\\n              <p class=\\"cf-layer-stack-slide__owner\\">\\n                <span class=\\"cf-visually-hidden-text\\">Owner: </span>Platform\\n                team\\n              </p>\\n            </li>\\n          </ol>\\n          <ul\\n            class=\\"cf-phased-plan-sequence__legend\\"\\n            role=\\"list\\"\\n            aria-label=\\"Legend\\"\\n          >\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--new\\" aria-hidden=\\"true\\"></span>New\\n              in this phase\\n            </li>\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch\\" aria-hidden=\\"true\\"></span>Reused\\n              from earlier phases\\n            </li>\\n            <li class=\\"cf-phased-plan-sequence__legend-item\\">\\n              <span class=\\"cf-phased-plan-sequence__swatch cf-phased-plan-sequence__swatch--retired\\" aria-hidden=\\"true\\"></span>Retired\\n            </li>\\n          </ul>\\n        </div>\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">17</p>\\n          </div>\\n        </footer>\\n      </section>\\n    </div>\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-caption-text\\">\\n        Slide 5 of 5: Content slide: what the plan needs\\n      </p>\\n      <section\\n        class=\\"cf-slide-frame cf-content-slide\\"\\n        aria-labelledby=\\"slide-the-plan-needs-3-decisions\\"\\n      >\\n        <header class=\\"cf-slide-frame__header\\">\\n          <h2\\n            class=\\"cf-slide-frame__title\\"\\n            id=\\"slide-the-plan-needs-3-decisions\\"\\n          >\\n            The plan needs 3 decisions\\n          </h2>\\n        </header>\\n        <div class=\\"cf-slide-frame__body \\">\\n          <ul class=\\"cf-content-slide__list\\" role=\\"list\\">\\n            <li class=\\"cf-content-slide__item\\">Approve the 2027 budget.</li>\\n            <li class=\\"cf-content-slide__item\\">\\n              Name an owner for each phase.\\n            </li>\\n            <li class=\\"cf-content-slide__item\\">Confirm the cutover window.</li>\\n          </ul>\\n        </div>\\n        <footer class=\\"cf-slide-footer\\">\\n          <p class=\\"cf-slide-footer__name\\">\\n            Cloud platform briefing, October 2026\\n          </p>\\n          <div class=\\"cf-slide-footer__number\\">\\n            <p class=\\"cf-slide-number\\">18</p>\\n          </div>\\n        </footer>\\n      </section>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...G.parameters?.docs?.source}}}})))()}var li=t({Sample1:()=>K,Sample2:()=>q,Sample3:()=>J,__namedExportsOrder:()=>di,default:()=>ui}),ui,K,q,J,di;function ea(){return(ea=e((()=>{n(),ui={render:r,title:`Components/Slides/Quote slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The quote slide shows one statement in large type, either a key message of the deck or a quotation with its speaker.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Give the one sentence the audience must remember, such as "Every account workload runs inside the same security controls."
- Quote a customer, an account leader, or an official source with attribution.

## When not to use

- A statement that needs evidence on the same slide: use [\`content-slide\`](?path=/docs/components-slides-content-slide--docs).
- A number: use [\`metric-slide\`](?path=/docs/components-slides-metric-slide--docs).
- More than one statement: use one quote slide for each.

## Content rules

1. The key message is a complete sentence in sentence case: "Every account workload runs inside the same security controls."
2. A quotation uses straight quotation marks and the exact words. Example: "The landing zone gave us a production environment in 6 weeks." Attribution: Chief Technology Officer, Harbor Supply Company.
3. The attribution names the role and the organization. It does not use a dash before the name.
4. The statement is not a slogan or a tagline.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is statement, attribution, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 1.4.1 Use of color: no meaning rests on color alone. Status words and shapes accompany any color.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: the statement is the slide title, so the slide has a title for navigation.
- ARIA pattern: none.

## Related items

- [\`content-slide\`](?path=/docs/components-slides-content-slide--docs): a statement with support.`,components:{},events:[]}}},K={name:`Key message`,args:{innerHTML:`<section class="cf-slide-frame cf-quote-slide" aria-label="Quote slide">
  <div class="cf-slide-frame__body cf-quote-slide__body">
    <figure class="cf-quote-slide__quote">
      <h2 class="cf-quote-slide__statement">
        Every business unit workload runs inside the same security controls.
      </h2>
    </figure>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">17</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},q={name:`Quotation without attribution`,args:{innerHTML:`<section class="cf-slide-frame cf-quote-slide" aria-label="Quote slide">
  <div class="cf-slide-frame__body cf-quote-slide__body">
    <figure class="cf-quote-slide__quote">
      <h2 class="cf-quote-slide__statement">
        "The landing zone gave us a production environment in 6 weeks."
      </h2>
    </figure>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">17</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},J={name:`Quotation with attribution`,args:{innerHTML:`<section class="cf-slide-frame cf-quote-slide" aria-label="Quote slide">
  <div class="cf-slide-frame__body cf-quote-slide__body">
    <figure class="cf-quote-slide__quote">
      <h2 class="cf-quote-slide__statement">
        "The first cutover took one weekend, and filers noticed nothing."
      </h2>
      <figcaption class="cf-quote-slide__attribution">
        Director of Information Technology, Records team
      </figcaption>
    </figure>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">12</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},di=[`Sample1`,`Sample2`,`Sample3`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Key message",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame cf-quote-slide\\" aria-label=\\"Quote slide\\">\\n  <div class=\\"cf-slide-frame__body cf-quote-slide__body\\">\\n    <figure class=\\"cf-quote-slide__quote\\">\\n      <h2 class=\\"cf-quote-slide__statement\\">\\n        Every business unit workload runs inside the same security controls.\\n      </h2>\\n    </figure>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">17</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Quotation without attribution",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame cf-quote-slide\\" aria-label=\\"Quote slide\\">\\n  <div class=\\"cf-slide-frame__body cf-quote-slide__body\\">\\n    <figure class=\\"cf-quote-slide__quote\\">\\n      <h2 class=\\"cf-quote-slide__statement\\">\\n        \\"The landing zone gave us a production environment in 6 weeks.\\"\\n      </h2>\\n    </figure>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">17</p>\\n    </div>\\n  </footer>\\n</section>"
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
  "name": "Quotation with attribution",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame cf-quote-slide\\" aria-label=\\"Quote slide\\">\\n  <div class=\\"cf-slide-frame__body cf-quote-slide__body\\">\\n    <figure class=\\"cf-quote-slide__quote\\">\\n      <h2 class=\\"cf-quote-slide__statement\\">\\n        \\"The first cutover took one weekend, and filers noticed nothing.\\"\\n      </h2>\\n      <figcaption class=\\"cf-quote-slide__attribution\\">\\n        Director of Information Technology, Records team\\n      </figcaption>\\n    </figure>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">12</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...J.parameters?.docs?.source}}}})))()}var ta=t({Sample1:()=>ra,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>ia,default:()=>na}),na,ra,Y,X,ia;function aa(){return(aa=e((()=>{n(),na={render:r,title:`Components/Slides/Slide eyebrow`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A slide eyebrow is the small label above a slide title that names the section or the audience.

\`.cf-slide-eyebrow\``},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Name the section above a slide title in a long deck.
- Name the briefing above the title of a title slide.

## When not to use

- A label inside the slide body: use a text style.
- A document eyebrow: use [\`eyebrow-label\`](?path=/docs/components-text-styles-eyebrow-label--docs).
- A tag with a status: use [\`status-pill\`](?path=/docs/components-status-status-pill--docs).

## Content rules

1. The label is 1 to 4 words.
2. The label is the same as the section slide title that opens the section.
3. The index is 2 digits, such as "02".
4. With an eyebrow, the title of the slide fits in 1 line.

## Accessibility

- 1.3.1 Info and relationships: the eyebrow is a \`p\` before the heading. The text is typed in sentence case and the uppercase comes from the style.
- 1.4.3 Contrast (minimum): [\`color.text.brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all), and [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all), in both modes.
- ARIA pattern: none.

## Related items

- [\`slide-title\`](?path=/docs/components-slides-slide-title--docs): the title the eyebrow sits above.
- [\`eyebrow-label\`](?path=/docs/components-text-styles-eyebrow-label--docs): the equivalent for a web page.
- [\`agenda-item\`](?path=/docs/components-slides-agenda-item--docs): the section names it repeats.`,components:{},events:[]}}},ra={name:`Label only`,args:{innerHTML:`<p class="cf-slide-eyebrow">
  <span class="cf-slide-eyebrow__label">Adoption</span>
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y={name:`With index and rule`,args:{innerHTML:`<p class="cf-slide-eyebrow cf-slide-eyebrow--ruled">
  <span class="cf-slide-eyebrow__index">02</span><span class="cf-slide-eyebrow__label">Where
  we are</span>
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},X={name:`On a brand strip`,args:{innerHTML:`<div class="cf-page-header-block">
  <div class="cf-page-header-block__bar">
    <div class="cf-container">
      <p class="cf-slide-eyebrow cf-slide-eyebrow--ruled cf-slide-eyebrow--on-brand">
        <span class="cf-slide-eyebrow__index">03</span><span class="cf-slide-eyebrow__label">Security</span>
      </p>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ia=[`Sample1`,`Sample2`,`Sample3`],ra.parameters={...ra.parameters,docs:{...ra.parameters?.docs,source:{originalSource:`{
  "name": "Label only",
  "args": {
    "innerHTML": "<p class=\\"cf-slide-eyebrow\\">\\n  <span class=\\"cf-slide-eyebrow__label\\">Adoption</span>\\n</p>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ra.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "With index and rule",
  "args": {
    "innerHTML": "<p class=\\"cf-slide-eyebrow cf-slide-eyebrow--ruled\\">\\n  <span class=\\"cf-slide-eyebrow__index\\">02</span><span class=\\"cf-slide-eyebrow__label\\">Where\\n  we are</span>\\n</p>"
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
  "name": "On a brand strip",
  "args": {
    "innerHTML": "<div class=\\"cf-page-header-block\\">\\n  <div class=\\"cf-page-header-block__bar\\">\\n    <div class=\\"cf-container\\">\\n      <p class=\\"cf-slide-eyebrow cf-slide-eyebrow--ruled cf-slide-eyebrow--on-brand\\">\\n        <span class=\\"cf-slide-eyebrow__index\\">03</span><span class=\\"cf-slide-eyebrow__label\\">Security</span>\\n      </p>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var oa=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ca,default:()=>sa}),sa,Z,Q,$,ca;function la(){return(la=e((()=>{n(),sa={render:r,title:`Components/Slides/Slide footer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A slide footer is the line at the bottom of a slide that holds the logo slot, the deck name, and the slide number.

\`.cf-slide-footer\``},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Close every slide of a deck after the title slide.
- Identify the deck on a slide that is shared as a single image.

## When not to use

- The title slide, which has no footer.
- The source of a figure: use [\`slide-source-line\`](?path=/docs/components-slides-slide-source-line--docs).
- The footer of a web page: use [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs).

## Content rules

1. The deck name is at most 40 characters and is the same on every slide.
2. The footer shows the logo slot, the deck name, and the number, in this order.
3. The closing slide has no footer logo, because its logo slot sits above.
4. The footer text is 14 pt and holds nothing the audience needs to read.

## Accessibility

- 1.3.2 Meaningful sequence: the footer is last in the reading order of the slide.
- 1.4.3 Contrast (minimum): [\`color.text.secondary\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all), and [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all), in both modes.
- 1.1.1 Non-text content: the logo has the alternative text supplied with the file.
- ARIA pattern: none.

## Related items

- [\`slide-number\`](?path=/docs/components-slides-slide-number--docs): the number at the end.
- [\`slide-source-line\`](?path=/docs/components-slides-slide-source-line--docs): the line above the footer.
- [\`slide-title\`](?path=/docs/components-slides-slide-title--docs): the title area at the top.`,components:{},events:[]}}},Z={name:`Footer with name and number`,args:{innerHTML:`<footer class="cf-slide-footer">
  <p class="cf-slide-footer__name">Cloud security posture, October 2026</p>
  <div class="cf-slide-footer__number">
    <p class="cf-slide-number">12</p>
  </div>
</footer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Q={name:`Footer with a long name`,args:{innerHTML:`<footer class="cf-slide-footer">
  <p class="cf-slide-footer__name">
    Greenfield cloud platform: 2026 progress report for the steering committee
  </p>
  <div class="cf-slide-footer__number">
    <p class="cf-slide-number">4</p>
  </div>
</footer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},$={name:`Footer on a brand strip`,args:{innerHTML:`<div class="cf-page-header-block">
  <div class="cf-page-header-block__bar">
    <div class="cf-container">
      <footer class="cf-slide-footer cf-slide-footer--on-brand">
        <p class="cf-slide-footer__name">
          Cloud security posture, October 2026
        </p>
        <div class="cf-slide-footer__number">
          <p class="cf-slide-number cf-slide-number--on-brand">12</p>
        </div>
      </footer>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ca=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Footer with name and number",
  "args": {
    "innerHTML": "<footer class=\\"cf-slide-footer\\">\\n  <p class=\\"cf-slide-footer__name\\">Cloud security posture, October 2026</p>\\n  <div class=\\"cf-slide-footer__number\\">\\n    <p class=\\"cf-slide-number\\">12</p>\\n  </div>\\n</footer>"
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
  "name": "Footer with a long name",
  "args": {
    "innerHTML": "<footer class=\\"cf-slide-footer\\">\\n  <p class=\\"cf-slide-footer__name\\">\\n    Greenfield cloud platform: 2026 progress report for the steering committee\\n  </p>\\n  <div class=\\"cf-slide-footer__number\\">\\n    <p class=\\"cf-slide-number\\">4</p>\\n  </div>\\n</footer>"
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
  "name": "Footer on a brand strip",
  "args": {
    "innerHTML": "<div class=\\"cf-page-header-block\\">\\n  <div class=\\"cf-page-header-block__bar\\">\\n    <div class=\\"cf-container\\">\\n      <footer class=\\"cf-slide-footer cf-slide-footer--on-brand\\">\\n        <p class=\\"cf-slide-footer__name\\">\\n          Cloud security posture, October 2026\\n        </p>\\n        <div class=\\"cf-slide-footer__number\\">\\n          <p class=\\"cf-slide-number cf-slide-number--on-brand\\">12</p>\\n        </div>\\n      </footer>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}var ua=t({Sample1:()=>eo,Sample2:()=>to,Sample3:()=>no,__namedExportsOrder:()=>ro,default:()=>da}),da,eo,to,no,ro;function io(){return(io=e((()=>{n(),da={render:r,title:`Components/Slides/Slide frame`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A slide frame is the 16:9 canvas of one slide, with a brand band, a header, a body, a source line, and a footer.

\`.cf-slide-frame\``},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Draw every slide layout. Each slide layout adds its own classes to the frame and arranges only its body.
- Show a slide on screen, in an HTML slide deck, or in a print export.

## When not to use

- A web page or a report page: use the page layouts and [\`document-title-block\`](?path=/docs/examples-document-title-block--docs).
- A single title area with no canvas: use [\`slide-title\`](?path=/docs/components-slides-slide-title--docs).
- A footer alone: use [\`slide-footer\`](?path=/docs/components-slides-slide-footer--docs).

## Content rules

1. The title states the point of the slide in sentence case, with no final period and at most 10 words.
2. The eyebrow is 1 to 4 words. The lead is one sentence of 20 words or fewer.
3. The band is on every frame, at the top edge, and nowhere else on the slide.
4. A slide has one title. A slide with an eyebrow has a title of 1 line.
5. Body text is 18 px or larger. The source line and the footer are smaller and hold nothing the audience needs.

## Accessibility

- 1.3.1 Info and relationships: the frame is a \`section\` that is labelled by its title. The title is an \`h2\` in a deck page that has its own \`h1\`.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on its surface in both modes, including the Brand variant.
- 1.4.4 Resize text: the body text stays readable at 200 percent because the frame grows taller below 800 px.
- 1.1.1 Non-text content: the brand band is decoration and carries \`aria-hidden="true"\`.
- ARIA pattern: none.

## Related items

- [\`slide-title\`](?path=/docs/components-slides-slide-title--docs): the title area, shown on its own.
- [\`slide-footer\`](?path=/docs/components-slides-slide-footer--docs): the footer row of the frame.
- [\`slide-eyebrow\`](?path=/docs/components-slides-slide-eyebrow--docs), [\`slide-source-line\`](?path=/docs/components-slides-slide-source-line--docs), [\`slide-number\`](?path=/docs/components-slides-slide-number--docs): the small parts of the frame.
- [\`divider\`](?path=/docs/components-content-divider--docs): its brand look is the band at the top edge.`,components:{},events:[]}}},eo={name:`Light frame with figures`,args:{innerHTML:`<section
  class="cf-slide-frame"
  aria-labelledby="slide-production-workloads-grew-from-6-to-47-i"
>
  <header class="cf-slide-frame__header">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Adoption</span>
    </p>
    <h2
      class="cf-slide-frame__title"
      id="slide-production-workloads-grew-from-6-to-47-i"
    >
      Production workloads grew from 6 to 47 in 2026
    </h2>
    <p class="cf-slide-frame__lead">
      Seven of 19 business units now run production systems in the landing zone.
    </p>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-grid cf-grid--cols-3">
      <div class="cf-stat-block">
        <p class="cf-stat-block__label">Workloads in production</p>
        <p class="cf-stat-block__value">47</p>
      </div>
      <div class="cf-stat-block">
        <p class="cf-stat-block__label">Business units onboarded</p>
        <p class="cf-stat-block__value">7 of 19</p>
      </div>
      <div class="cf-stat-block">
        <p class="cf-stat-block__label">Spend against budget</p>
        <p class="cf-stat-block__value">88 percent</p>
      </div>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Cloud billing
      export, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">7</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},to={name:`Brand frame with centered header`,args:{innerHTML:`<section
  class="cf-slide-frame cf-slide-frame--brand"
  aria-labelledby="slide-the-greenfield-landing-zone"
>
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <p class="cf-slide-eyebrow cf-slide-eyebrow--on-brand">
      <span class="cf-slide-eyebrow__label">Section 2 of 4</span>
    </p>
    <h2 class="cf-slide-frame__title" id="slide-the-greenfield-landing-zone">
      The greenfield landing zone
    </h2>
    <p class="cf-slide-frame__lead">
      How the organization, folders, shared network, and VPN fit together.
    </p>
  </header>
  <footer class="cf-slide-footer cf-slide-footer--on-brand">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number cf-slide-number--on-brand">9</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},no={name:`Centered title with no footer`,args:{innerHTML:`<section
  class="cf-slide-frame"
  aria-labelledby="slide-cloud-adoption-at-the-agency"
>
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Executive briefing</span>
    </p>
    <h2 class="cf-slide-frame__title" id="slide-cloud-adoption-at-the-agency">
      Cloud adoption at the agency
    </h2>
    <p class="cf-slide-frame__lead">
      The greenfield landing zone and the decisions needed for 2027.
    </p>
  </header>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ro=[`Sample1`,`Sample2`,`Sample3`],eo.parameters={...eo.parameters,docs:{...eo.parameters?.docs,source:{originalSource:`{
  "name": "Light frame with figures",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame\\"\\n  aria-labelledby=\\"slide-production-workloads-grew-from-6-to-47-i\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Adoption</span>\\n    </p>\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-production-workloads-grew-from-6-to-47-i\\"\\n    >\\n      Production workloads grew from 6 to 47 in 2026\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      Seven of 19 business units now run production systems in the landing zone.\\n    </p>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-grid cf-grid--cols-3\\">\\n      <div class=\\"cf-stat-block\\">\\n        <p class=\\"cf-stat-block__label\\">Workloads in production</p>\\n        <p class=\\"cf-stat-block__value\\">47</p>\\n      </div>\\n      <div class=\\"cf-stat-block\\">\\n        <p class=\\"cf-stat-block__label\\">Business units onboarded</p>\\n        <p class=\\"cf-stat-block__value\\">7 of 19</p>\\n      </div>\\n      <div class=\\"cf-stat-block\\">\\n        <p class=\\"cf-stat-block__label\\">Spend against budget</p>\\n        <p class=\\"cf-stat-block__value\\">88 percent</p>\\n      </div>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud billing\\n      export, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">7</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...eo.parameters?.docs?.source}}},to.parameters={...to.parameters,docs:{...to.parameters?.docs,source:{originalSource:`{
  "name": "Brand frame with centered header",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-slide-frame--brand\\"\\n  aria-labelledby=\\"slide-the-greenfield-landing-zone\\"\\n>\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <p class=\\"cf-slide-eyebrow cf-slide-eyebrow--on-brand\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Section 2 of 4</span>\\n    </p>\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-the-greenfield-landing-zone\\">\\n      The greenfield landing zone\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      How the organization, folders, shared network, and VPN fit together.\\n    </p>\\n  </header>\\n  <footer class=\\"cf-slide-footer cf-slide-footer--on-brand\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number cf-slide-number--on-brand\\">9</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...to.parameters?.docs?.source}}},no.parameters={...no.parameters,docs:{...no.parameters?.docs,source:{originalSource:`{
  "name": "Centered title with no footer",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame\\"\\n  aria-labelledby=\\"slide-cloud-adoption-at-the-agency\\"\\n>\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Executive briefing</span>\\n    </p>\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-cloud-adoption-at-the-agency\\">\\n      Cloud adoption at the agency\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      The greenfield landing zone and the decisions needed for 2027.\\n    </p>\\n  </header>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...no.parameters?.docs?.source}}}})))()}var ao=t({Sample1:()=>so,Sample2:()=>co,Sample3:()=>lo,__namedExportsOrder:()=>uo,default:()=>oo}),oo,so,co,lo,uo;function es(){return(es=e((()=>{n(),oo={render:r,title:`Components/Slides/Slide number`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A slide number shows the position of a slide in the deck, at the end of the footer line.

\`.cf-slide-number\``},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Number every slide of a deck after the title slide.
- Place it at the end of the slide footer.

## When not to use

- The page of a printed document: use [\`page-number\`](?path=/docs/components-document-page-number--docs).
- The number of a section: use [\`section-number\`](?path=/docs/components-document-section-number--docs).
- The title slide: it shows no number.

## Content rules

1. Numbering starts at 2 on the slide after the title slide.
2. The short form is the number alone. The form with a total reads "7 of 24".
3. The number is right aligned at the right edge of the safe area, 224 px wide at most.

## Accessibility

- 1.4.3 Contrast (minimum): [\`color.text.secondary\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all), and [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all), in both modes.
- 1.4.4 Resize text: not applicable to the fixed canvas.
- The form with a total reads as a sentence: "7 of 24".
- ARIA pattern: none.

## Related items

- [\`slide-footer\`](?path=/docs/components-slides-slide-footer--docs): holds the number.
- [\`page-number\`](?path=/docs/components-document-page-number--docs): the equivalent for a printed page.
- [\`content-slide\`](?path=/docs/components-slides-content-slide--docs), [\`metric-slide\`](?path=/docs/components-slides-metric-slide--docs): layouts that place it.`,components:{},events:[]}}},so={name:`Short number`,args:{innerHTML:`<footer class="cf-slide-footer">
  <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
  <div class="cf-slide-footer__number">
    <p class="cf-slide-number">
      <span class="cf-slide-number__current">7</span>
    </p>
  </div>
</footer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},co={name:`Number with total`,args:{innerHTML:`<footer class="cf-slide-footer">
  <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
  <div class="cf-slide-footer__number">
    <p class="cf-slide-number">
      <span class="cf-slide-number__current">7</span><span class="cf-slide-number__separator">
      of </span><span class="cf-slide-number__total">24</span>
    </p>
  </div>
</footer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},lo={name:`On a brand strip`,args:{innerHTML:`<div class="cf-page-header-block">
  <div class="cf-page-header-block__bar">
    <div class="cf-container">
      <div class="cf-cluster">
        <p class="cf-slide-number cf-slide-number--on-brand">
          <span class="cf-slide-number__current">12</span><span class="cf-slide-number__separator">
          of </span><span class="cf-slide-number__total">24</span>
        </p>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},uo=[`Sample1`,`Sample2`,`Sample3`],so.parameters={...so.parameters,docs:{...so.parameters?.docs,source:{originalSource:`{
  "name": "Short number",
  "args": {
    "innerHTML": "<footer class=\\"cf-slide-footer\\">\\n  <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n  <div class=\\"cf-slide-footer__number\\">\\n    <p class=\\"cf-slide-number\\">\\n      <span class=\\"cf-slide-number__current\\">7</span>\\n    </p>\\n  </div>\\n</footer>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...so.parameters?.docs?.source}}},co.parameters={...co.parameters,docs:{...co.parameters?.docs,source:{originalSource:`{
  "name": "Number with total",
  "args": {
    "innerHTML": "<footer class=\\"cf-slide-footer\\">\\n  <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n  <div class=\\"cf-slide-footer__number\\">\\n    <p class=\\"cf-slide-number\\">\\n      <span class=\\"cf-slide-number__current\\">7</span><span class=\\"cf-slide-number__separator\\">\\n      of </span><span class=\\"cf-slide-number__total\\">24</span>\\n    </p>\\n  </div>\\n</footer>"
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
  "name": "On a brand strip",
  "args": {
    "innerHTML": "<div class=\\"cf-page-header-block\\">\\n  <div class=\\"cf-page-header-block__bar\\">\\n    <div class=\\"cf-container\\">\\n      <div class=\\"cf-cluster\\">\\n        <p class=\\"cf-slide-number cf-slide-number--on-brand\\">\\n          <span class=\\"cf-slide-number__current\\">12</span><span class=\\"cf-slide-number__separator\\">\\n          of </span><span class=\\"cf-slide-number__total\\">24</span>\\n        </p>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...lo.parameters?.docs?.source}}}})))()}var ts=t({Sample1:()=>rs,Sample2:()=>is,Sample3:()=>as,__namedExportsOrder:()=>os,default:()=>ns}),ns,rs,is,as,os;function ss(){return(ss=e((()=>{n(),ns={render:r,title:`Components/Slides/Slide source line`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A slide source line is a small line at the bottom of a slide that names the source and the date of its figures.

\`.cf-slide-source-line\``},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Cite the system and the date behind a figure on a slide.
- End every slide that shows a number or a chart.

## When not to use

- The source of a figure in a document: use [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs).
- A list of sources: use [\`citation-reference\`](?path=/docs/components-document-citation-reference--docs).
- The deck name: use [\`slide-footer\`](?path=/docs/components-slides-slide-footer--docs).

## Content rules

1. The line reads "Source: Service billing export and Security Command Center, October 31, 2026".
2. The line names the system and the date. It has 1 line.
3. Every slide that shows a figure has a source line.
4. The line holds nothing that the audience needs to read from a distance.

## Accessibility

- 1.4.3 Contrast (minimum): [\`color.text.secondary\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all), and [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all), in both modes.
- 1.3.2 Meaningful sequence: the line is read after the content it cites.
- ARIA pattern: none.

## Related items

- [\`slide-footer\`](?path=/docs/components-slides-slide-footer--docs): the line under the source line.
- [\`big-number-block\`](?path=/docs/components-slides-big-number-block--docs): a figure that needs a source.
- [\`citation-reference\`](?path=/docs/components-document-citation-reference--docs): the equivalent in a document.`,components:{},events:[]}}},rs={name:`Source with a date`,args:{innerHTML:`<p class="cf-slide-source-line">
  <span class="cf-slide-source-line__label">Source:</span> Cloud billing export,
  October 31, 2026
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},is={name:`Two sources`,args:{innerHTML:`<p class="cf-slide-source-line">
  <span class="cf-slide-source-line__label">Source:</span> Cloud billing export
  and security findings report, October 31, 2026
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},as={name:`Note label on a brand strip`,args:{innerHTML:`<div class="cf-page-header-block">
  <div class="cf-page-header-block__bar">
    <div class="cf-container">
      <p class="cf-slide-source-line cf-slide-source-line--on-brand">
        <span class="cf-slide-source-line__label">Note:</span> Figures are
        rounded to the nearest thousand.
      </p>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},os=[`Sample1`,`Sample2`,`Sample3`],rs.parameters={...rs.parameters,docs:{...rs.parameters?.docs,source:{originalSource:`{
  "name": "Source with a date",
  "args": {
    "innerHTML": "<p class=\\"cf-slide-source-line\\">\\n  <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud billing export,\\n  October 31, 2026\\n</p>"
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
  "name": "Two sources",
  "args": {
    "innerHTML": "<p class=\\"cf-slide-source-line\\">\\n  <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud billing export\\n  and security findings report, October 31, 2026\\n</p>"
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
  "name": "Note label on a brand strip",
  "args": {
    "innerHTML": "<div class=\\"cf-page-header-block\\">\\n  <div class=\\"cf-page-header-block__bar\\">\\n    <div class=\\"cf-container\\">\\n      <p class=\\"cf-slide-source-line cf-slide-source-line--on-brand\\">\\n        <span class=\\"cf-slide-source-line__label\\">Note:</span> Figures are\\n        rounded to the nearest thousand.\\n      </p>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...as.parameters?.docs?.source}}}})))()}var cs=t({Sample1:()=>us,Sample2:()=>ds,Sample3:()=>ec,__namedExportsOrder:()=>tc,default:()=>ls}),ls,us,ds,ec,tc;function nc(){return(nc=e((()=>{n(),ls={render:r,title:`Components/Slides/Slide title`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A slide title is the title area of a slide on a 16:9 canvas that shows the brand band, an optional eyebrow, the title, and an optional subtitle.

\`.cf-slide-title\``},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Title every slide of a deck with one heading.
- Open a deck with the title slide, which adds a subtitle and a larger share of the canvas.

## When not to use

- The title of a printed report cover: use [\`document-title-block\`](?path=/docs/examples-document-title-block--docs).
- The top of a web page: use [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs).
- A caption or label inside the slide body: use a text style.

## Content rules

1. The title states the point of the slide in sentence case, with no final period and at most 10 words.
2. The eyebrow is 1 to 4 words. The subtitle is one sentence.
3. A slide has one title. The title slide has a subtitle and no body.
4. The band is on every slide that has this item, at the top edge, and nowhere else on the slide.

## Accessibility

- 1.3.1 Info and relationships: the title is the heading of the slide (\`h1\` in the first slide, \`h2\` in a deck page that has its own \`h1\`).
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.4 Resize text: not applicable to the fixed canvas. The deck scales as one unit.
- 1.1.1 Non-text content: the brand band is decoration and carries \`aria-hidden="true"\`.
- ARIA pattern: none.

## Related items

- [\`divider\`](?path=/docs/components-content-divider--docs): its brand look is the thick band at the top edge.
- [\`document-title-block\`](?path=/docs/examples-document-title-block--docs): the equivalent for a report cover.
- [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs): the equivalent for a web page.`,components:{},events:[]}}},us={name:`Title slide heading`,args:{innerHTML:`<section class="cf-slide-title cf-slide-title--title-slide cf-slide-title--preview">
  <div class="cf-slide-title__heading">
    <p class="cf-slide-title__eyebrow">Records team</p>
    <h1 class="cf-slide-title__title">
      Greenfield cloud platform: 2026 progress
    </h1>
    <p class="cf-slide-title__subtitle">
      What 19 business units have moved, what remains, and the plan for 2027.
    </p>
  </div>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ds={name:`Section slide heading`,args:{innerHTML:`<section class="cf-slide-title cf-slide-title--section-slide cf-slide-title--preview">
  <div class="cf-slide-title__heading">
    <p class="cf-slide-title__eyebrow">Section 2 of 4</p>
    <h1 class="cf-slide-title__title">The greenfield landing zone</h1>
    <p class="cf-slide-title__subtitle">
      How the organization, folders, shared network, and VPN fit together.
    </p>
  </div>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ec={name:`Content slide heading with figures`,args:{innerHTML:`<section class="cf-slide-title cf-slide-title--preview">
  <div class="cf-slide-title__heading">
    <p class="cf-slide-title__eyebrow">Adoption</p>
    <h2 class="cf-slide-title__title">
      Business units moved 1,284 projects to greenfield
    </h2>
  </div>
  <div class="cf-slide-title__body">
    <div class="cf-grid cf-grid--cols-3">
      <div class="cf-stat-block">
        <p class="cf-stat-block__label">Business units on the landing zone</p>
        <p class="cf-stat-block__value">19</p>
      </div>
      <div class="cf-stat-block">
        <p class="cf-stat-block__label">Active cloud projects</p>
        <p class="cf-stat-block__value">1,284</p>
      </div>
      <div class="cf-stat-block">
        <p class="cf-stat-block__label">Median time to provision</p>
        <p class="cf-stat-block__value">3.5 hours</p>
      </div>
    </div>
  </div>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},tc=[`Sample1`,`Sample2`,`Sample3`],us.parameters={...us.parameters,docs:{...us.parameters?.docs,source:{originalSource:`{
  "name": "Title slide heading",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-title cf-slide-title--title-slide cf-slide-title--preview\\">\\n  <div class=\\"cf-slide-title__heading\\">\\n    <p class=\\"cf-slide-title__eyebrow\\">Records team</p>\\n    <h1 class=\\"cf-slide-title__title\\">\\n      Greenfield cloud platform: 2026 progress\\n    </h1>\\n    <p class=\\"cf-slide-title__subtitle\\">\\n      What 19 business units have moved, what remains, and the plan for 2027.\\n    </p>\\n  </div>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...us.parameters?.docs?.source}}},ds.parameters={...ds.parameters,docs:{...ds.parameters?.docs,source:{originalSource:`{
  "name": "Section slide heading",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-title cf-slide-title--section-slide cf-slide-title--preview\\">\\n  <div class=\\"cf-slide-title__heading\\">\\n    <p class=\\"cf-slide-title__eyebrow\\">Section 2 of 4</p>\\n    <h1 class=\\"cf-slide-title__title\\">The greenfield landing zone</h1>\\n    <p class=\\"cf-slide-title__subtitle\\">\\n      How the organization, folders, shared network, and VPN fit together.\\n    </p>\\n  </div>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ds.parameters?.docs?.source}}},ec.parameters={...ec.parameters,docs:{...ec.parameters?.docs,source:{originalSource:`{
  "name": "Content slide heading with figures",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-title cf-slide-title--preview\\">\\n  <div class=\\"cf-slide-title__heading\\">\\n    <p class=\\"cf-slide-title__eyebrow\\">Adoption</p>\\n    <h2 class=\\"cf-slide-title__title\\">\\n      Business units moved 1,284 projects to greenfield\\n    </h2>\\n  </div>\\n  <div class=\\"cf-slide-title__body\\">\\n    <div class=\\"cf-grid cf-grid--cols-3\\">\\n      <div class=\\"cf-stat-block\\">\\n        <p class=\\"cf-stat-block__label\\">Business units on the landing zone</p>\\n        <p class=\\"cf-stat-block__value\\">19</p>\\n      </div>\\n      <div class=\\"cf-stat-block\\">\\n        <p class=\\"cf-stat-block__label\\">Active cloud projects</p>\\n        <p class=\\"cf-stat-block__value\\">1,284</p>\\n      </div>\\n      <div class=\\"cf-stat-block\\">\\n        <p class=\\"cf-stat-block__label\\">Median time to provision</p>\\n        <p class=\\"cf-stat-block__value\\">3.5 hours</p>\\n      </div>\\n    </div>\\n  </div>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ec.parameters?.docs?.source}}}})))()}var rc=t({Sample1:()=>ac,Sample2:()=>oc,Sample3:()=>sc,__namedExportsOrder:()=>cc,default:()=>ic}),ic,ac,oc,sc,cc;function lc(){return(lc=e((()=>{n(),ic={render:r,title:`Components/Slides/Speaker notes style`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The speaker notes style is the text style of the notes that accompany a slide and that the audience does not see.

\`.cf-speaker-notes-style\``},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Write the detail that a presenter says about a slide.
- Show the notes beside the slide in a presenter view.

## When not to use

- Text the audience must read: put it on the slide.
- A handout: use a report page.
- A comment from a reviewer: use the comment feature of the medium.

## Content rules

1. Write the notes as sentences the presenter can say aloud.
2. Keep the notes to 150 words for each slide.
3. Put the detail that does not fit on the slide in the notes, such as a sub-point.
4. Write a cue in 1 to 3 words.
5. The notes carry no information the audience needs and cannot get elsewhere.

## Accessibility

- 1.4.3 Contrast (minimum): [\`color.text.primary\`](?path=/story/tokens-colors--all) and [\`color.text.brand\`](?path=/story/tokens-colors--all) meet 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.8 Visual presentation: the line length is 66 characters at most and the line height is 1.5.
- The notes are the text alternative for slide content that is a chart or an image, where the slide has no other alternative.
- ARIA pattern: none.

## Related items

- [\`content-slide\`](?path=/docs/components-slides-content-slide--docs), [\`metric-slide\`](?path=/docs/components-slides-metric-slide--docs): layouts whose notes use this style.
- [\`body-text\`](?path=/docs/components-text-styles-body-text--docs): the text style it follows.
- [\`slide-title\`](?path=/docs/components-slides-slide-title--docs): the slide the notes belong to.`,components:{},events:[]}}},ac={name:`Notes with heading`,args:{innerHTML:`<div class="cf-speaker-notes-style">
  <p class="cf-speaker-notes-style__heading">Speaker notes</p>
  <p class="cf-speaker-notes-style__paragraph">
    State the title first: cloud spend fell 8 percent in October. Spend was
    $412K, down from $450K in September.
  </p>
  <p class="cf-speaker-notes-style__paragraph">
    <span class="cf-speaker-notes-style__cue">Pause</span>The drop comes from
    the records team moving its batch jobs to a managed pipeline, which finished
    40 percent faster at lower cost.
  </p>
  <p class="cf-speaker-notes-style__paragraph">
    <span class="cf-speaker-notes-style__cue">Next slide</span>Open critical
    findings, which fell from 13 to 4.
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},oc={name:`Large notes`,args:{innerHTML:`<div class="cf-speaker-notes-style cf-speaker-notes-style--large">
  <p class="cf-speaker-notes-style__heading">Speaker notes</p>
  <p class="cf-speaker-notes-style__paragraph">
    State the title first: cloud spend fell 8 percent in October. Spend was
    $412K, down from $450K in September.
  </p>
  <p class="cf-speaker-notes-style__paragraph">
    <span class="cf-speaker-notes-style__cue">Pause</span>The drop comes from
    the records team moving its batch jobs to a managed pipeline, which finished
    40 percent faster at lower cost.
  </p>
  <p class="cf-speaker-notes-style__paragraph">
    <span class="cf-speaker-notes-style__cue">Next slide</span>Open critical
    findings, which fell from 13 to 4.
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},sc={name:`Notes beside their slide`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
  <div>
    <section class="cf-slide-title cf-slide-title--preview">
      <div class="cf-slide-title__heading">
        <p class="cf-slide-title__eyebrow">Cost</p>
        <h2 class="cf-slide-title__title">
          Cloud spend fell 8 percent in October
        </h2>
      </div>
      <div class="cf-slide-title__body"></div>
    </section>
  </div>
  <div>
    <div class="cf-speaker-notes-style">
      <p class="cf-speaker-notes-style__heading">Notes for slide 4</p>
      <p class="cf-speaker-notes-style__paragraph">
        State the title first: cloud spend fell 8 percent in October. Spend was
        $412K, down from $450K in September.
      </p>
      <p class="cf-speaker-notes-style__paragraph">
        <span class="cf-speaker-notes-style__cue">Pause</span>The drop comes
        from the records team moving its batch jobs to a managed pipeline, which
        finished 40 percent faster at lower cost.
      </p>
      <p class="cf-speaker-notes-style__paragraph">
        <span class="cf-speaker-notes-style__cue">Next slide</span>Open critical
        findings, which fell from 13 to 4.
      </p>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cc=[`Sample1`,`Sample2`,`Sample3`],ac.parameters={...ac.parameters,docs:{...ac.parameters?.docs,source:{originalSource:`{
  "name": "Notes with heading",
  "args": {
    "innerHTML": "<div class=\\"cf-speaker-notes-style\\">\\n  <p class=\\"cf-speaker-notes-style__heading\\">Speaker notes</p>\\n  <p class=\\"cf-speaker-notes-style__paragraph\\">\\n    State the title first: cloud spend fell 8 percent in October. Spend was\\n    $412K, down from $450K in September.\\n  </p>\\n  <p class=\\"cf-speaker-notes-style__paragraph\\">\\n    <span class=\\"cf-speaker-notes-style__cue\\">Pause</span>The drop comes from\\n    the records team moving its batch jobs to a managed pipeline, which finished\\n    40 percent faster at lower cost.\\n  </p>\\n  <p class=\\"cf-speaker-notes-style__paragraph\\">\\n    <span class=\\"cf-speaker-notes-style__cue\\">Next slide</span>Open critical\\n    findings, which fell from 13 to 4.\\n  </p>\\n</div>"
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
  "name": "Large notes",
  "args": {
    "innerHTML": "<div class=\\"cf-speaker-notes-style cf-speaker-notes-style--large\\">\\n  <p class=\\"cf-speaker-notes-style__heading\\">Speaker notes</p>\\n  <p class=\\"cf-speaker-notes-style__paragraph\\">\\n    State the title first: cloud spend fell 8 percent in October. Spend was\\n    $412K, down from $450K in September.\\n  </p>\\n  <p class=\\"cf-speaker-notes-style__paragraph\\">\\n    <span class=\\"cf-speaker-notes-style__cue\\">Pause</span>The drop comes from\\n    the records team moving its batch jobs to a managed pipeline, which finished\\n    40 percent faster at lower cost.\\n  </p>\\n  <p class=\\"cf-speaker-notes-style__paragraph\\">\\n    <span class=\\"cf-speaker-notes-style__cue\\">Next slide</span>Open critical\\n    findings, which fell from 13 to 4.\\n  </p>\\n</div>"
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
  "name": "Notes beside their slide",
  "args": {
    "innerHTML": "<div class=\\"cf-grid cf-grid--cols-2\\">\\n  <div>\\n    <section class=\\"cf-slide-title cf-slide-title--preview\\">\\n      <div class=\\"cf-slide-title__heading\\">\\n        <p class=\\"cf-slide-title__eyebrow\\">Cost</p>\\n        <h2 class=\\"cf-slide-title__title\\">\\n          Cloud spend fell 8 percent in October\\n        </h2>\\n      </div>\\n      <div class=\\"cf-slide-title__body\\"></div>\\n    </section>\\n  </div>\\n  <div>\\n    <div class=\\"cf-speaker-notes-style\\">\\n      <p class=\\"cf-speaker-notes-style__heading\\">Notes for slide 4</p>\\n      <p class=\\"cf-speaker-notes-style__paragraph\\">\\n        State the title first: cloud spend fell 8 percent in October. Spend was\\n        $412K, down from $450K in September.\\n      </p>\\n      <p class=\\"cf-speaker-notes-style__paragraph\\">\\n        <span class=\\"cf-speaker-notes-style__cue\\">Pause</span>The drop comes\\n        from the records team moving its batch jobs to a managed pipeline, which\\n        finished 40 percent faster at lower cost.\\n      </p>\\n      <p class=\\"cf-speaker-notes-style__paragraph\\">\\n        <span class=\\"cf-speaker-notes-style__cue\\">Next slide</span>Open critical\\n        findings, which fell from 13 to 4.\\n      </p>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...sc.parameters?.docs?.source}}}})))()}var uc=t({Sample1:()=>el,Sample2:()=>tl,Sample3:()=>nl,__namedExportsOrder:()=>rl,default:()=>dc}),dc,el,tl,nl,rl;function il(){return(il=e((()=>{n(),dc={render:r,title:`Components/Slides/Table slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The table slide presents one table of up to 6 rows and 5 columns under a title that states what the table shows.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Compare accounts or workloads on the same attributes, such as readiness for production cutover.
- Show exact values the audience needs to read.

## When not to use

- More than 6 rows: show the 6 that matter and place the full table in an [\`appendix-slide\`](?path=/docs/components-slides-appendix-slide--docs).
- Options judged against criteria: use [\`comparison-slide\`](?path=/docs/components-slides-comparison-slide--docs).
- A trend: use [\`chart-slide\`](?path=/docs/components-slides-chart-slide--docs).

## Content rules

1. The title states the point: "4 account workloads are ready for production cutover".
2. Example columns: Account; Workload; Environment; Critical findings; Status. Example row: "Harbor Supply Company", "Storefront portal", "Production", "0", "Ready".
3. Another example row: "Northgate Clinic", "Booking intake", "Production", "2", "Blocked". The status is a word with a shape.
4. Column headers are nouns in sentence case with the unit when there is one: "Spend (USD)".
5. The note names what to do with the table: "Resolve the 2 critical findings before the cutover on December 8, 2026."

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, header row, rows top to bottom and cells left to right, note, source line, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: the table has a real header row, with \`scope\` set on each header cell.
- 1.4.1 Use of color: a status cell carries a word and a shape.
- ARIA pattern: none.

## Related items

- [\`appendix-slide\`](?path=/docs/components-slides-appendix-slide--docs): holds full tables.
- [\`comparison-slide\`](?path=/docs/components-slides-comparison-slide--docs): options and criteria.
- [\`table\`](?path=/docs/components-data-display-table--docs), [\`status-pill\`](?path=/docs/components-status-status-pill--docs), [\`numeric-cell\`](?path=/docs/components-data-display-numeric-cell--docs): the parts.`,components:{},events:[]}}},el={name:`Table with note`,args:{innerHTML:`<section
  class="cf-slide-frame cf-table-slide"
  aria-labelledby="slide-2-of-4-business-unit-workloads-are-ready"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-2-of-4-business-unit-workloads-are-ready"
    >
      2 of 4 business unit workloads are ready for production cutover
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div
      class="cf-table__wrapper"
      tabindex="0"
      role="region"
      aria-label="2 of 4 business unit workloads are ready for production cutover"
    >
      <table
        class="cf-table cf-table--stacked cf-table-slide__table"
        role="table"
      >
        <thead class="cf-table__head" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Business unit
            </th>
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Workload
            </th>
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Environment
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-numeric-cell"
              role="columnheader"
            >
              Critical findings
            </th>
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Status
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Records team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Storefront portal
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              0
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill cf-status-pill--success">Ready</span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Permits team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Booking intake
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              2
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill cf-status-pill--error">Blocked</span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Analytics team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Records data lake
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              0
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill cf-status-pill--success">Ready</span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Finance team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Storefront API
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              0
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill cf-status-pill--warning">
                At risk
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-table-slide__note">
      Resolve the 2 critical findings before the cutover on December 8, 2026.
    </p>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Security findings
      report and platform team inventory, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">13</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},tl={name:`Table with a focus row`,args:{innerHTML:`<section
  class="cf-slide-frame cf-table-slide"
  aria-labelledby="slide-permits-team-booking-intake-is-blocked-b"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-permits-team-booking-intake-is-blocked-b"
    >
      Permits team booking intake is blocked by 2 findings
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div
      class="cf-table__wrapper"
      tabindex="0"
      role="region"
      aria-label="Permits team booking intake is blocked by 2 findings"
    >
      <table
        class="cf-table cf-table--stacked cf-table-slide__table"
        role="table"
      >
        <thead class="cf-table__head" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Business unit
            </th>
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Workload
            </th>
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Environment
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-numeric-cell"
              role="columnheader"
            >
              Critical findings
            </th>
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Status
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Records team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Storefront portal
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              0
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill cf-status-pill--success">Ready</span>
            </td>
          </tr>
          <tr class="cf-table__row cf-table-slide__row--focus" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              <span class="cf-table-slide__focus-tag">Focus</span> Permits team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Booking intake
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              2
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill cf-status-pill--error">Blocked</span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Analytics team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Records data lake
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              0
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill cf-status-pill--success">Ready</span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Finance team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Storefront API
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              0
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill cf-status-pill--warning">
                At risk
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-table-slide__note">
      Resolve the 2 critical findings before the cutover on December 8, 2026.
    </p>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Security findings
      report, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">14</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},nl={name:`Table without a note`,args:{innerHTML:`<section
  class="cf-slide-frame cf-table-slide"
  aria-labelledby="slide-four-workloads-are-scheduled-for-cutover"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-four-workloads-are-scheduled-for-cutover"
    >
      Four workloads are scheduled for cutover
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div
      class="cf-table__wrapper"
      tabindex="0"
      role="region"
      aria-label="Four workloads are scheduled for cutover"
    >
      <table
        class="cf-table cf-table--stacked cf-table-slide__table"
        role="table"
      >
        <thead class="cf-table__head" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Business unit
            </th>
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Workload
            </th>
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Environment
            </th>
            <th
              scope="col"
              class="cf-table__header-cell cf-numeric-cell"
              role="columnheader"
            >
              Critical findings
            </th>
            <th scope="col" class="cf-table__header-cell" role="columnheader">
              Status
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body" role="rowgroup">
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Records team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Storefront portal
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              0
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill">Scheduled</span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Permits team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Booking intake
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              2
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill">Scheduled</span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Analytics team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Records data lake
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              0
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill">Scheduled</span>
            </td>
          </tr>
          <tr class="cf-table__row" role="row">
            <th
              scope="row"
              class="cf-table__cell cf-table__cell--row-header"
              role="rowheader"
            >
              Finance team
            </th>
            <td class="cf-table__cell" data-label="Workload" role="cell">
              Storefront API
            </td>
            <td class="cf-table__cell" data-label="Environment" role="cell">
              Production
            </td>
            <td
              class="cf-table__cell cf-numeric-cell"
              data-label="Critical findings"
              role="cell"
            >
              0
            </td>
            <td class="cf-table__cell" data-label="Status" role="cell">
              <span class="cf-status-pill">Scheduled</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Platform team
      inventory, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">15</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rl=[`Sample1`,`Sample2`,`Sample3`],el.parameters={...el.parameters,docs:{...el.parameters?.docs,source:{originalSource:`{
  "name": "Table with note",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-table-slide\\"\\n  aria-labelledby=\\"slide-2-of-4-business-unit-workloads-are-ready\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-2-of-4-business-unit-workloads-are-ready\\"\\n    >\\n      2 of 4 business unit workloads are ready for production cutover\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div\\n      class=\\"cf-table__wrapper\\"\\n      tabindex=\\"0\\"\\n      role=\\"region\\"\\n      aria-label=\\"2 of 4 business unit workloads are ready for production cutover\\"\\n    >\\n      <table\\n        class=\\"cf-table cf-table--stacked cf-table-slide__table\\"\\n        role=\\"table\\"\\n      >\\n        <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Business unit\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Workload\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Environment\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-numeric-cell\\"\\n              role=\\"columnheader\\"\\n            >\\n              Critical findings\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Status\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Records team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Storefront portal\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              0\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill cf-status-pill--success\\">Ready</span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Permits team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Booking intake\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              2\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill cf-status-pill--error\\">Blocked</span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Analytics team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Records data lake\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              0\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill cf-status-pill--success\\">Ready</span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Finance team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Storefront API\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              0\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill cf-status-pill--warning\\">\\n                At risk\\n              </span>\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <p class=\\"cf-table-slide__note\\">\\n      Resolve the 2 critical findings before the cutover on December 8, 2026.\\n    </p>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Security findings\\n      report and platform team inventory, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">13</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...el.parameters?.docs?.source}}},tl.parameters={...tl.parameters,docs:{...tl.parameters?.docs,source:{originalSource:`{
  "name": "Table with a focus row",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-table-slide\\"\\n  aria-labelledby=\\"slide-permits-team-booking-intake-is-blocked-b\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-permits-team-booking-intake-is-blocked-b\\"\\n    >\\n      Permits team booking intake is blocked by 2 findings\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div\\n      class=\\"cf-table__wrapper\\"\\n      tabindex=\\"0\\"\\n      role=\\"region\\"\\n      aria-label=\\"Permits team booking intake is blocked by 2 findings\\"\\n    >\\n      <table\\n        class=\\"cf-table cf-table--stacked cf-table-slide__table\\"\\n        role=\\"table\\"\\n      >\\n        <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Business unit\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Workload\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Environment\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-numeric-cell\\"\\n              role=\\"columnheader\\"\\n            >\\n              Critical findings\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Status\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Records team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Storefront portal\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              0\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill cf-status-pill--success\\">Ready</span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row cf-table-slide__row--focus\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              <span class=\\"cf-table-slide__focus-tag\\">Focus</span> Permits team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Booking intake\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              2\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill cf-status-pill--error\\">Blocked</span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Analytics team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Records data lake\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              0\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill cf-status-pill--success\\">Ready</span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Finance team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Storefront API\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              0\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill cf-status-pill--warning\\">\\n                At risk\\n              </span>\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <p class=\\"cf-table-slide__note\\">\\n      Resolve the 2 critical findings before the cutover on December 8, 2026.\\n    </p>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Security findings\\n      report, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">14</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...tl.parameters?.docs?.source}}},nl.parameters={...nl.parameters,docs:{...nl.parameters?.docs,source:{originalSource:`{
  "name": "Table without a note",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-table-slide\\"\\n  aria-labelledby=\\"slide-four-workloads-are-scheduled-for-cutover\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-four-workloads-are-scheduled-for-cutover\\"\\n    >\\n      Four workloads are scheduled for cutover\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div\\n      class=\\"cf-table__wrapper\\"\\n      tabindex=\\"0\\"\\n      role=\\"region\\"\\n      aria-label=\\"Four workloads are scheduled for cutover\\"\\n    >\\n      <table\\n        class=\\"cf-table cf-table--stacked cf-table-slide__table\\"\\n        role=\\"table\\"\\n      >\\n        <thead class=\\"cf-table__head\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Business unit\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Workload\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Environment\\n            </th>\\n            <th\\n              scope=\\"col\\"\\n              class=\\"cf-table__header-cell cf-numeric-cell\\"\\n              role=\\"columnheader\\"\\n            >\\n              Critical findings\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\" role=\\"columnheader\\">\\n              Status\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\" role=\\"rowgroup\\">\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Records team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Storefront portal\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              0\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill\\">Scheduled</span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Permits team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Booking intake\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              2\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill\\">Scheduled</span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Analytics team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Records data lake\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              0\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill\\">Scheduled</span>\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\" role=\\"row\\">\\n            <th\\n              scope=\\"row\\"\\n              class=\\"cf-table__cell cf-table__cell--row-header\\"\\n              role=\\"rowheader\\"\\n            >\\n              Finance team\\n            </th>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Workload\\" role=\\"cell\\">\\n              Storefront API\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Environment\\" role=\\"cell\\">\\n              Production\\n            </td>\\n            <td\\n              class=\\"cf-table__cell cf-numeric-cell\\"\\n              data-label=\\"Critical findings\\"\\n              role=\\"cell\\"\\n            >\\n              0\\n            </td>\\n            <td class=\\"cf-table__cell\\" data-label=\\"Status\\" role=\\"cell\\">\\n              <span class=\\"cf-status-pill\\">Scheduled</span>\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Platform team\\n      inventory, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">15</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...nl.parameters?.docs?.source}}}})))()}var al=t({Sample1:()=>sl,Sample2:()=>cl,Sample3:()=>ll,__namedExportsOrder:()=>ul,default:()=>ol}),ol,sl,cl,ll,ul;function dl(){return(dl=e((()=>{n(),ol={render:r,title:`Components/Slides/Three-column slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The three-column slide presents 3 parallel items, each with a heading and a short description, under one title.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Present 3 layers, 3 principles, 3 phases, or 3 services that have equal weight.
- Summarize a structure before the slides that explain each part.

## When not to use

- 2 items: use [\`two-column-slide\`](?path=/docs/components-slides-two-column-slide--docs). 4 or more items: use [\`capability-map-slide\`](?path=/docs/components-slides-capability-map-slide--docs) or [\`table-slide\`](?path=/docs/components-slides-table-slide--docs).
- Options judged on shared criteria: use [\`comparison-slide\`](?path=/docs/components-slides-comparison-slide--docs).
- Steps in order over time: use [\`timeline-slide\`](?path=/docs/components-slides-timeline-slide--docs).

## Content rules

1. The title states the structure: "The landing zone has 3 layers that accounts reuse".
2. Example cards: "Organization policy" with "Security rules apply to every project before an account adds a workload."; "Folders per account" with "Each account has a folder, and each workload has a project in it."; "Shared VPC and VPN" with "Account networks connect to on-premises through one hub."
3. Card text is a full sentence with a period when it has a verb. Headings have no period.
4. The numbers on the cards do not imply priority unless the title says so.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, card 1 (heading, text), card 2, card 3, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 1.4.1 Use of color: no meaning rests on color alone. Status words and shapes accompany any color.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: each card is a group with its heading first. The marker is decorative when it repeats the order.
- 1.1.1 Non-text content: an icon marker is decorative and the heading carries the meaning.
- ARIA pattern: none.

## Related items

- [\`two-column-slide\`](?path=/docs/components-slides-two-column-slide--docs), [\`comparison-slide\`](?path=/docs/components-slides-comparison-slide--docs): other multi-column layouts.
- [\`layer-stack-slide\`](?path=/docs/components-slides-layer-stack-slide--docs): layers shown as a stack.
- [\`card\`](?path=/docs/components-cards-card--docs): the card element.`,components:{},events:[]}}},sl={name:`Numbered cards`,args:{innerHTML:`<section
  class="cf-slide-frame cf-three-column-slide"
  aria-labelledby="slide-the-landing-zone-has-3-layers-that-busin"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-the-landing-zone-has-3-layers-that-busin"
    >
      The landing zone has 3 layers that business units reuse
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-three-column-slide__cards">
      <article class="cf-card cf-three-column-slide__card">
        <div class="cf-card__content">
          <span class="cf-three-column-slide__marker" aria-hidden="true">
            1
          </span>
          <h3 class="cf-three-column-slide__heading">Organization policy</h3>
          <p class="cf-three-column-slide__text">
            Security rules apply to every project before a business unit adds a
            workload.
          </p>
        </div>
      </article>
      <article class="cf-card cf-three-column-slide__card">
        <div class="cf-card__content">
          <span class="cf-three-column-slide__marker" aria-hidden="true">
            2
          </span>
          <h3 class="cf-three-column-slide__heading">
            Folders per business unit
          </h3>
          <p class="cf-three-column-slide__text">
            Each business unit has a folder, and each workload has a project in
            it.
          </p>
        </div>
      </article>
      <article class="cf-card cf-three-column-slide__card">
        <div class="cf-card__content">
          <span class="cf-three-column-slide__marker" aria-hidden="true">
            3
          </span>
          <h3 class="cf-three-column-slide__heading">Shared network and VPN</h3>
          <p class="cf-three-column-slide__text">
            Business unit networks connect to on-premises through one hub.
          </p>
        </div>
      </article>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">10</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cl={name:`Cards with icons`,args:{innerHTML:`<section
  class="cf-slide-frame cf-three-column-slide"
  aria-labelledby="slide-every-new-workload-follows-3-steps-to-pr"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-every-new-workload-follows-3-steps-to-pr"
    >
      Every new workload follows 3 steps to production
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-three-column-slide__cards">
      <article class="cf-card cf-three-column-slide__card">
        <div class="cf-card__content">
          <span class="cf-three-column-slide__marker" aria-hidden="true">
            <svg
              class="cf-three-column-slide__icon"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              aria-hidden="true"
            >
              <path
                d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
          <h3 class="cf-three-column-slide__heading">Request a project</h3>
          <p class="cf-three-column-slide__text">
            The business unit submits one form, and the platform team approves
            it within 2 business days.
          </p>
        </div>
      </article>
      <article class="cf-card cf-three-column-slide__card">
        <div class="cf-card__content">
          <span class="cf-three-column-slide__marker" aria-hidden="true">
            <svg
              class="cf-three-column-slide__icon"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              aria-hidden="true"
            >
              <path
                d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
          <h3 class="cf-three-column-slide__heading">Review security</h3>
          <p class="cf-three-column-slide__text">
            The security team reviews the design before any data moves.
          </p>
        </div>
      </article>
      <article class="cf-card cf-three-column-slide__card">
        <div class="cf-card__content">
          <span class="cf-three-column-slide__marker" aria-hidden="true">
            <svg
              class="cf-three-column-slide__icon"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              aria-hidden="true"
            >
              <path
                d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
          <h3 class="cf-three-column-slide__heading">Deploy with code</h3>
          <p class="cf-three-column-slide__text">
            The pipeline creates the project and its controls, and the business
            unit starts work.
          </p>
        </div>
      </article>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">15</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ll={name:`Plain cards`,args:{innerHTML:`<section
  class="cf-slide-frame cf-three-column-slide"
  aria-labelledby="slide-the-landing-zone-has-3-layers-that-busin-3"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-the-landing-zone-has-3-layers-that-busin-3"
    >
      The landing zone has 3 layers that business units reuse
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-three-column-slide__cards">
      <article class="cf-card cf-three-column-slide__card">
        <div class="cf-card__content">
          <h3 class="cf-three-column-slide__heading">Organization policy</h3>
          <p class="cf-three-column-slide__text">
            Security rules apply to every project before a business unit adds a
            workload.
          </p>
        </div>
      </article>
      <article class="cf-card cf-three-column-slide__card">
        <div class="cf-card__content">
          <h3 class="cf-three-column-slide__heading">
            Folders per business unit
          </h3>
          <p class="cf-three-column-slide__text">
            Each business unit has a folder, and each workload has a project in
            it.
          </p>
        </div>
      </article>
      <article class="cf-card cf-three-column-slide__card">
        <div class="cf-card__content">
          <h3 class="cf-three-column-slide__heading">Shared network and VPN</h3>
          <p class="cf-three-column-slide__text">
            Business unit networks connect to on-premises through one hub.
          </p>
        </div>
      </article>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">11</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ul=[`Sample1`,`Sample2`,`Sample3`],sl.parameters={...sl.parameters,docs:{...sl.parameters?.docs,source:{originalSource:`{
  "name": "Numbered cards",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-three-column-slide\\"\\n  aria-labelledby=\\"slide-the-landing-zone-has-3-layers-that-busin\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-the-landing-zone-has-3-layers-that-busin\\"\\n    >\\n      The landing zone has 3 layers that business units reuse\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-three-column-slide__cards\\">\\n      <article class=\\"cf-card cf-three-column-slide__card\\">\\n        <div class=\\"cf-card__content\\">\\n          <span class=\\"cf-three-column-slide__marker\\" aria-hidden=\\"true\\">\\n            1\\n          </span>\\n          <h3 class=\\"cf-three-column-slide__heading\\">Organization policy</h3>\\n          <p class=\\"cf-three-column-slide__text\\">\\n            Security rules apply to every project before a business unit adds a\\n            workload.\\n          </p>\\n        </div>\\n      </article>\\n      <article class=\\"cf-card cf-three-column-slide__card\\">\\n        <div class=\\"cf-card__content\\">\\n          <span class=\\"cf-three-column-slide__marker\\" aria-hidden=\\"true\\">\\n            2\\n          </span>\\n          <h3 class=\\"cf-three-column-slide__heading\\">\\n            Folders per business unit\\n          </h3>\\n          <p class=\\"cf-three-column-slide__text\\">\\n            Each business unit has a folder, and each workload has a project in\\n            it.\\n          </p>\\n        </div>\\n      </article>\\n      <article class=\\"cf-card cf-three-column-slide__card\\">\\n        <div class=\\"cf-card__content\\">\\n          <span class=\\"cf-three-column-slide__marker\\" aria-hidden=\\"true\\">\\n            3\\n          </span>\\n          <h3 class=\\"cf-three-column-slide__heading\\">Shared network and VPN</h3>\\n          <p class=\\"cf-three-column-slide__text\\">\\n            Business unit networks connect to on-premises through one hub.\\n          </p>\\n        </div>\\n      </article>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">10</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...sl.parameters?.docs?.source}}},cl.parameters={...cl.parameters,docs:{...cl.parameters?.docs,source:{originalSource:`{
  "name": "Cards with icons",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-three-column-slide\\"\\n  aria-labelledby=\\"slide-every-new-workload-follows-3-steps-to-pr\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-every-new-workload-follows-3-steps-to-pr\\"\\n    >\\n      Every new workload follows 3 steps to production\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-three-column-slide__cards\\">\\n      <article class=\\"cf-card cf-three-column-slide__card\\">\\n        <div class=\\"cf-card__content\\">\\n          <span class=\\"cf-three-column-slide__marker\\" aria-hidden=\\"true\\">\\n            <svg\\n              class=\\"cf-three-column-slide__icon\\"\\n              viewBox=\\"0 0 24 24\\"\\n              width=\\"24\\"\\n              height=\\"24\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n          <h3 class=\\"cf-three-column-slide__heading\\">Request a project</h3>\\n          <p class=\\"cf-three-column-slide__text\\">\\n            The business unit submits one form, and the platform team approves\\n            it within 2 business days.\\n          </p>\\n        </div>\\n      </article>\\n      <article class=\\"cf-card cf-three-column-slide__card\\">\\n        <div class=\\"cf-card__content\\">\\n          <span class=\\"cf-three-column-slide__marker\\" aria-hidden=\\"true\\">\\n            <svg\\n              class=\\"cf-three-column-slide__icon\\"\\n              viewBox=\\"0 0 24 24\\"\\n              width=\\"24\\"\\n              height=\\"24\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n          <h3 class=\\"cf-three-column-slide__heading\\">Review security</h3>\\n          <p class=\\"cf-three-column-slide__text\\">\\n            The security team reviews the design before any data moves.\\n          </p>\\n        </div>\\n      </article>\\n      <article class=\\"cf-card cf-three-column-slide__card\\">\\n        <div class=\\"cf-card__content\\">\\n          <span class=\\"cf-three-column-slide__marker\\" aria-hidden=\\"true\\">\\n            <svg\\n              class=\\"cf-three-column-slide__icon\\"\\n              viewBox=\\"0 0 24 24\\"\\n              width=\\"24\\"\\n              height=\\"24\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n          <h3 class=\\"cf-three-column-slide__heading\\">Deploy with code</h3>\\n          <p class=\\"cf-three-column-slide__text\\">\\n            The pipeline creates the project and its controls, and the business\\n            unit starts work.\\n          </p>\\n        </div>\\n      </article>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">15</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...cl.parameters?.docs?.source}}},ll.parameters={...ll.parameters,docs:{...ll.parameters?.docs,source:{originalSource:`{
  "name": "Plain cards",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-three-column-slide\\"\\n  aria-labelledby=\\"slide-the-landing-zone-has-3-layers-that-busin-3\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-the-landing-zone-has-3-layers-that-busin-3\\"\\n    >\\n      The landing zone has 3 layers that business units reuse\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-three-column-slide__cards\\">\\n      <article class=\\"cf-card cf-three-column-slide__card\\">\\n        <div class=\\"cf-card__content\\">\\n          <h3 class=\\"cf-three-column-slide__heading\\">Organization policy</h3>\\n          <p class=\\"cf-three-column-slide__text\\">\\n            Security rules apply to every project before a business unit adds a\\n            workload.\\n          </p>\\n        </div>\\n      </article>\\n      <article class=\\"cf-card cf-three-column-slide__card\\">\\n        <div class=\\"cf-card__content\\">\\n          <h3 class=\\"cf-three-column-slide__heading\\">\\n            Folders per business unit\\n          </h3>\\n          <p class=\\"cf-three-column-slide__text\\">\\n            Each business unit has a folder, and each workload has a project in\\n            it.\\n          </p>\\n        </div>\\n      </article>\\n      <article class=\\"cf-card cf-three-column-slide__card\\">\\n        <div class=\\"cf-card__content\\">\\n          <h3 class=\\"cf-three-column-slide__heading\\">Shared network and VPN</h3>\\n          <p class=\\"cf-three-column-slide__text\\">\\n            Business unit networks connect to on-premises through one hub.\\n          </p>\\n        </div>\\n      </article>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">11</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ll.parameters?.docs?.source}}}})))()}var eu=t({Sample1:()=>nu,Sample2:()=>ru,Sample3:()=>iu,__namedExportsOrder:()=>au,default:()=>tu}),tu,nu,ru,iu,au;function ou(){return(ou=e((()=>{n(),tu={render:r,title:`Components/Slides/Timeline slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The timeline slide shows 3 to 6 milestones along one horizontal time axis, each with a date, a name, and a status.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Show the 2026 and 2027 milestones of the landing zone program.
- Introduce the phases of a migration plan before the [\`phased-plan-sequence\`](?path=/docs/components-slides-phased-plan-sequence--docs).

## When not to use

- More than 6 milestones: group them into phases and show the phases.
- Parallel tracks owned by different teams: use [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs) with \`lanes\` on an [\`appendix-slide\`](?path=/docs/components-slides-appendix-slide--docs).
- Dependencies between tasks: use [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs).

## Content rules

1. The title states the message: "The first 3 accounts reach production by June 2027".
2. Example milestones: "March 2026, Organization and folders in place"; "May 2026, Shared VPC and VPN live"; "July 2026, Northgate Clinic in production"; "October 2026, Harbor Supply Company storefront cutover"; "February 2027, Ridgeline Outfitters in production".
3. Time runs from left to right. The earliest milestone is at the left.
4. The status word appears under every milestone. A status is never shown by color alone.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, phase bands, milestones from left to right, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: milestones are an ordered list in time order, each with its date, name, and status.
- 1.4.1 Use of color: each status has a distinct shape and a word.
- ARIA pattern: none.

## Related items

- [\`phased-plan-sequence\`](?path=/docs/components-slides-phased-plan-sequence--docs): the slides that follow a phase overview.
- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): parallel tracks.
- [\`capability-map-slide\`](?path=/docs/components-slides-capability-map-slide--docs): status by capability.`,components:{},events:[]}}},nu={name:`Six milestones with phases and report date`,args:{innerHTML:`<section
  class="cf-slide-frame cf-timeline-slide"
  aria-labelledby="slide-the-first-3-business-units-reach-product"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-the-first-3-business-units-reach-product"
    >
      The first 3 business units reach production by February 2027
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <ul
      class="cf-timeline-slide__phases cf-timeline-slide__phases--count-6"
      role="list"
      aria-label="Phases"
    >
      <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-2">
        Foundation
      </li>
      <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-4">
        Business unit moves
      </li>
    </ul>
    <ol class="cf-timeline-slide__track cf-timeline-slide__track--count-6">
      <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--first">
        <p class="cf-timeline-slide__date">March 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--complete"
            aria-hidden="true"
          >
            <svg
              class="cf-timeline-slide__check"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M3 8.5l3.2 3L13 4.5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
        </div>
        <p class="cf-timeline-slide__name">Organization and folders in place</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Complete
        </p>
      </li>
      <li class="cf-timeline-slide__milestone">
        <p class="cf-timeline-slide__date">May 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--complete"
            aria-hidden="true"
          >
            <svg
              class="cf-timeline-slide__check"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M3 8.5l3.2 3L13 4.5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
        </div>
        <p class="cf-timeline-slide__name">Shared network and VPN live</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Complete
        </p>
      </li>
      <li class="cf-timeline-slide__milestone">
        <p class="cf-timeline-slide__date">July 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--complete"
            aria-hidden="true"
          >
            <svg
              class="cf-timeline-slide__check"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M3 8.5l3.2 3L13 4.5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
        </div>
        <p class="cf-timeline-slide__name">Permits team in production</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Complete
        </p>
      </li>
      <li class="cf-timeline-slide__milestone">
        <span class="cf-timeline-slide__report">
          <span>Report date</span><span>October 31, 2026</span>
        </span>
        <p class="cf-timeline-slide__date">October 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--in-progress"
            aria-hidden="true"
          ></span>
        </div>
        <p class="cf-timeline-slide__name">Records team storefront cutover</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>In progress
        </p>
      </li>
      <li class="cf-timeline-slide__milestone">
        <p class="cf-timeline-slide__date">February 2027</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--planned"
            aria-hidden="true"
          ></span>
        </div>
        <p class="cf-timeline-slide__name">Analytics team in production</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Planned
        </p>
      </li>
      <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--last">
        <p class="cf-timeline-slide__date">June 2027</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--at-risk"
            aria-hidden="true"
          ></span>
        </div>
        <p class="cf-timeline-slide__name">Finance team in production</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>At risk
        </p>
      </li>
    </ol>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">14</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ru={name:`Four milestones, no phase bands`,args:{innerHTML:`<section
  class="cf-slide-frame cf-timeline-slide"
  aria-labelledby="slide-the-storefront-cutover-is-on-track-for-o"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-the-storefront-cutover-is-on-track-for-o"
    >
      The storefront cutover is on track for October 2026
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <ol class="cf-timeline-slide__track cf-timeline-slide__track--count-4">
      <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--first">
        <p class="cf-timeline-slide__date">March 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--complete"
            aria-hidden="true"
          >
            <svg
              class="cf-timeline-slide__check"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M3 8.5l3.2 3L13 4.5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
        </div>
        <p class="cf-timeline-slide__name">Organization and folders in place</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Complete
        </p>
      </li>
      <li class="cf-timeline-slide__milestone">
        <p class="cf-timeline-slide__date">May 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--complete"
            aria-hidden="true"
          >
            <svg
              class="cf-timeline-slide__check"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M3 8.5l3.2 3L13 4.5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
        </div>
        <p class="cf-timeline-slide__name">Shared network and VPN live</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Complete
        </p>
      </li>
      <li class="cf-timeline-slide__milestone">
        <p class="cf-timeline-slide__date">July 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--complete"
            aria-hidden="true"
          >
            <svg
              class="cf-timeline-slide__check"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M3 8.5l3.2 3L13 4.5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
        </div>
        <p class="cf-timeline-slide__name">Permits team in production</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Complete
        </p>
      </li>
      <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--last">
        <p class="cf-timeline-slide__date">October 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--in-progress"
            aria-hidden="true"
          ></span>
        </div>
        <p class="cf-timeline-slide__name">Records team storefront cutover</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>In progress
        </p>
      </li>
    </ol>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">14</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},iu={name:`Five milestones with phases`,args:{innerHTML:`<section
  class="cf-slide-frame cf-timeline-slide"
  aria-labelledby="slide-foundation-work-finished-and-business-un"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-foundation-work-finished-and-business-un"
    >
      Foundation work finished and business unit moves run through 2027
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <ul
      class="cf-timeline-slide__phases cf-timeline-slide__phases--count-5"
      role="list"
      aria-label="Phases"
    >
      <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-2">
        Foundation
      </li>
      <li class="cf-timeline-slide__phase cf-timeline-slide__phase--span-3">
        Business unit moves
      </li>
    </ul>
    <ol class="cf-timeline-slide__track cf-timeline-slide__track--count-5">
      <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--first">
        <p class="cf-timeline-slide__date">March 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--complete"
            aria-hidden="true"
          >
            <svg
              class="cf-timeline-slide__check"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M3 8.5l3.2 3L13 4.5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
        </div>
        <p class="cf-timeline-slide__name">Organization and folders in place</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Complete
        </p>
      </li>
      <li class="cf-timeline-slide__milestone">
        <p class="cf-timeline-slide__date">May 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--complete"
            aria-hidden="true"
          >
            <svg
              class="cf-timeline-slide__check"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M3 8.5l3.2 3L13 4.5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
        </div>
        <p class="cf-timeline-slide__name">Shared network and VPN live</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Complete
        </p>
      </li>
      <li class="cf-timeline-slide__milestone">
        <p class="cf-timeline-slide__date">July 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--complete"
            aria-hidden="true"
          >
            <svg
              class="cf-timeline-slide__check"
              viewBox="0 0 16 16"
              width="12"
              height="12"
              aria-hidden="true"
            >
              <path
                d="M3 8.5l3.2 3L13 4.5"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              />
            </svg>
          </span>
        </div>
        <p class="cf-timeline-slide__name">Permits team in production</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Complete
        </p>
      </li>
      <li class="cf-timeline-slide__milestone">
        <p class="cf-timeline-slide__date">October 2026</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--in-progress"
            aria-hidden="true"
          ></span>
        </div>
        <p class="cf-timeline-slide__name">Records team storefront cutover</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>In progress
        </p>
      </li>
      <li class="cf-timeline-slide__milestone cf-timeline-slide__milestone--last">
        <p class="cf-timeline-slide__date">February 2027</p>
        <div class="cf-timeline-slide__marker-row">
          <span
            class="cf-timeline-slide__marker cf-timeline-slide__marker--planned"
            aria-hidden="true"
          ></span>
        </div>
        <p class="cf-timeline-slide__name">Analytics team in production</p>
        <p class="cf-timeline-slide__status">
          <span class="cf-visually-hidden-text">Status: </span>Planned
        </p>
      </li>
    </ol>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">13</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},au=[`Sample1`,`Sample2`,`Sample3`],nu.parameters={...nu.parameters,docs:{...nu.parameters?.docs,source:{originalSource:`{
  "name": "Six milestones with phases and report date",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-timeline-slide\\"\\n  aria-labelledby=\\"slide-the-first-3-business-units-reach-product\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-the-first-3-business-units-reach-product\\"\\n    >\\n      The first 3 business units reach production by February 2027\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <ul\\n      class=\\"cf-timeline-slide__phases cf-timeline-slide__phases--count-6\\"\\n      role=\\"list\\"\\n      aria-label=\\"Phases\\"\\n    >\\n      <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-2\\">\\n        Foundation\\n      </li>\\n      <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-4\\">\\n        Business unit moves\\n      </li>\\n    </ul>\\n    <ol class=\\"cf-timeline-slide__track cf-timeline-slide__track--count-6\\">\\n      <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--first\\">\\n        <p class=\\"cf-timeline-slide__date\\">March 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--complete\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <svg\\n              class=\\"cf-timeline-slide__check\\"\\n              viewBox=\\"0 0 16 16\\"\\n              width=\\"12\\"\\n              height=\\"12\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M3 8.5l3.2 3L13 4.5\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Organization and folders in place</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Complete\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone\\">\\n        <p class=\\"cf-timeline-slide__date\\">May 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--complete\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <svg\\n              class=\\"cf-timeline-slide__check\\"\\n              viewBox=\\"0 0 16 16\\"\\n              width=\\"12\\"\\n              height=\\"12\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M3 8.5l3.2 3L13 4.5\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Shared network and VPN live</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Complete\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone\\">\\n        <p class=\\"cf-timeline-slide__date\\">July 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--complete\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <svg\\n              class=\\"cf-timeline-slide__check\\"\\n              viewBox=\\"0 0 16 16\\"\\n              width=\\"12\\"\\n              height=\\"12\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M3 8.5l3.2 3L13 4.5\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Permits team in production</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Complete\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone\\">\\n        <span class=\\"cf-timeline-slide__report\\">\\n          <span>Report date</span><span>October 31, 2026</span>\\n        </span>\\n        <p class=\\"cf-timeline-slide__date\\">October 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--in-progress\\"\\n            aria-hidden=\\"true\\"\\n          ></span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Records team storefront cutover</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>In progress\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone\\">\\n        <p class=\\"cf-timeline-slide__date\\">February 2027</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--planned\\"\\n            aria-hidden=\\"true\\"\\n          ></span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Analytics team in production</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Planned\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--last\\">\\n        <p class=\\"cf-timeline-slide__date\\">June 2027</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--at-risk\\"\\n            aria-hidden=\\"true\\"\\n          ></span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Finance team in production</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>At risk\\n        </p>\\n      </li>\\n    </ol>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">14</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...nu.parameters?.docs?.source}}},ru.parameters={...ru.parameters,docs:{...ru.parameters?.docs,source:{originalSource:`{
  "name": "Four milestones, no phase bands",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-timeline-slide\\"\\n  aria-labelledby=\\"slide-the-storefront-cutover-is-on-track-for-o\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-the-storefront-cutover-is-on-track-for-o\\"\\n    >\\n      The storefront cutover is on track for October 2026\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <ol class=\\"cf-timeline-slide__track cf-timeline-slide__track--count-4\\">\\n      <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--first\\">\\n        <p class=\\"cf-timeline-slide__date\\">March 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--complete\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <svg\\n              class=\\"cf-timeline-slide__check\\"\\n              viewBox=\\"0 0 16 16\\"\\n              width=\\"12\\"\\n              height=\\"12\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M3 8.5l3.2 3L13 4.5\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Organization and folders in place</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Complete\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone\\">\\n        <p class=\\"cf-timeline-slide__date\\">May 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--complete\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <svg\\n              class=\\"cf-timeline-slide__check\\"\\n              viewBox=\\"0 0 16 16\\"\\n              width=\\"12\\"\\n              height=\\"12\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M3 8.5l3.2 3L13 4.5\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Shared network and VPN live</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Complete\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone\\">\\n        <p class=\\"cf-timeline-slide__date\\">July 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--complete\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <svg\\n              class=\\"cf-timeline-slide__check\\"\\n              viewBox=\\"0 0 16 16\\"\\n              width=\\"12\\"\\n              height=\\"12\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M3 8.5l3.2 3L13 4.5\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Permits team in production</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Complete\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--last\\">\\n        <p class=\\"cf-timeline-slide__date\\">October 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--in-progress\\"\\n            aria-hidden=\\"true\\"\\n          ></span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Records team storefront cutover</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>In progress\\n        </p>\\n      </li>\\n    </ol>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">14</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ru.parameters?.docs?.source}}},iu.parameters={...iu.parameters,docs:{...iu.parameters?.docs,source:{originalSource:`{
  "name": "Five milestones with phases",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-timeline-slide\\"\\n  aria-labelledby=\\"slide-foundation-work-finished-and-business-un\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-foundation-work-finished-and-business-un\\"\\n    >\\n      Foundation work finished and business unit moves run through 2027\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <ul\\n      class=\\"cf-timeline-slide__phases cf-timeline-slide__phases--count-5\\"\\n      role=\\"list\\"\\n      aria-label=\\"Phases\\"\\n    >\\n      <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-2\\">\\n        Foundation\\n      </li>\\n      <li class=\\"cf-timeline-slide__phase cf-timeline-slide__phase--span-3\\">\\n        Business unit moves\\n      </li>\\n    </ul>\\n    <ol class=\\"cf-timeline-slide__track cf-timeline-slide__track--count-5\\">\\n      <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--first\\">\\n        <p class=\\"cf-timeline-slide__date\\">March 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--complete\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <svg\\n              class=\\"cf-timeline-slide__check\\"\\n              viewBox=\\"0 0 16 16\\"\\n              width=\\"12\\"\\n              height=\\"12\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M3 8.5l3.2 3L13 4.5\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Organization and folders in place</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Complete\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone\\">\\n        <p class=\\"cf-timeline-slide__date\\">May 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--complete\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <svg\\n              class=\\"cf-timeline-slide__check\\"\\n              viewBox=\\"0 0 16 16\\"\\n              width=\\"12\\"\\n              height=\\"12\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M3 8.5l3.2 3L13 4.5\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Shared network and VPN live</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Complete\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone\\">\\n        <p class=\\"cf-timeline-slide__date\\">July 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--complete\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <svg\\n              class=\\"cf-timeline-slide__check\\"\\n              viewBox=\\"0 0 16 16\\"\\n              width=\\"12\\"\\n              height=\\"12\\"\\n              aria-hidden=\\"true\\"\\n            >\\n              <path\\n                d=\\"M3 8.5l3.2 3L13 4.5\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                stroke-width=\\"2\\"\\n              />\\n            </svg>\\n          </span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Permits team in production</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Complete\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone\\">\\n        <p class=\\"cf-timeline-slide__date\\">October 2026</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--in-progress\\"\\n            aria-hidden=\\"true\\"\\n          ></span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Records team storefront cutover</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>In progress\\n        </p>\\n      </li>\\n      <li class=\\"cf-timeline-slide__milestone cf-timeline-slide__milestone--last\\">\\n        <p class=\\"cf-timeline-slide__date\\">February 2027</p>\\n        <div class=\\"cf-timeline-slide__marker-row\\">\\n          <span\\n            class=\\"cf-timeline-slide__marker cf-timeline-slide__marker--planned\\"\\n            aria-hidden=\\"true\\"\\n          ></span>\\n        </div>\\n        <p class=\\"cf-timeline-slide__name\\">Analytics team in production</p>\\n        <p class=\\"cf-timeline-slide__status\\">\\n          <span class=\\"cf-visually-hidden-text\\">Status: </span>Planned\\n        </p>\\n      </li>\\n    </ol>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">13</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...iu.parameters?.docs?.source}}}})))()}var su=t({Sample1:()=>lu,Sample2:()=>uu,Sample3:()=>du,__namedExportsOrder:()=>ed,default:()=>cu}),cu,lu,uu,du,ed;function td(){return(td=e((()=>{n(),cu={render:r,title:`Components/Slides/Title slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The title slide is the first slide of a deck and states the deck title, a one-sentence description, the presenter, the date, and the status of the deck.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Open every deck, as slide 1. A deck has exactly 1 title slide.
- Open a briefing to the company CTO, an account steering committee, or a working group.

## When not to use

- The last slide of a deck: use [\`closing-slide\`](?path=/docs/components-slides-closing-slide--docs).
- A report cover: use [\`document-title-block\`](?path=/docs/examples-document-title-block--docs).

## Content rules

1. The title names the subject and the organization it concerns: "Service adoption at the Example Company". It has no final period.
2. The subtitle says what the deck covers and what it asks for: "The greenfield landing zone, the accounts that moved in 2026, and the decisions needed for 2027."
3. The eyebrow names the audience or the kind of briefing: "company CTO briefing". It is 1 to 4 words.
4. The meta line reads "Riley Morgan, Example Company support team | November 12, 2026". It uses a vertical bar and spaces between the presenter and the date.
5. The status tag uses one word from the status list. A final deck still shows "Final".
6. The title slide never contains a slogan, a tagline, or a picture of people.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is logo, status tag, eyebrow, title, subtitle, meta line.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.1.1 Non-text content: the logo has alt text "Example Company" or the account name. The band is decorative.
- 1.4.1 Use of color: the status tag uses no color to carry its state. The word carries it.
- ARIA pattern: none.

## Related items

- [\`closing-slide\`](?path=/docs/components-slides-closing-slide--docs): ends the deck.
- [\`divider\`](?path=/docs/components-content-divider--docs), [\`status-pill\`](?path=/docs/components-status-status-pill--docs), [\`slide-title\`](?path=/docs/components-slides-slide-title--docs): the parts.`,components:{},events:[]}}},lu={name:`Light title slide, final`,args:{innerHTML:`<section
  class="cf-slide-frame cf-title-slide"
  aria-labelledby="slide-cloud-adoption-at-the-agency"
>
  <div class="cf-title-slide__top">
    <span class="cf-status-pill">Final</span>
  </div>
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Executive briefing</span>
    </p>
    <h1
      class="cf-slide-frame__title cf-slide-frame__title--display-md"
      id="slide-cloud-adoption-at-the-agency"
    >
      Cloud adoption at the agency
    </h1>
    <p class="cf-slide-frame__lead">
      The greenfield landing zone, the business units that moved in 2026, and
      the decisions needed for 2027.
    </p>
  </header>
  <p class="cf-title-slide__meta">
    Alex Morgan, Platform team | November 12, 2026
  </p>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},uu={name:`Brand title slide, draft`,args:{innerHTML:`<section
  class="cf-slide-frame cf-slide-frame--brand cf-title-slide cf-title-slide--brand"
  aria-labelledby="slide-cloud-adoption-at-the-agency-2"
>
  <div class="cf-title-slide__top">
    <span class="cf-status-pill">Draft</span>
  </div>
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <p class="cf-slide-eyebrow cf-slide-eyebrow--on-brand">
      <span class="cf-slide-eyebrow__label">Executive briefing</span>
    </p>
    <h1
      class="cf-slide-frame__title cf-slide-frame__title--display-md"
      id="slide-cloud-adoption-at-the-agency-2"
    >
      Cloud adoption at the agency
    </h1>
    <p class="cf-slide-frame__lead">
      The greenfield landing zone, the business units that moved in 2026, and
      the decisions needed for 2027.
    </p>
  </header>
  <p class="cf-title-slide__meta">
    Alex Morgan, Platform team | November 12, 2026
  </p>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},du={name:`Title slide for review`,args:{innerHTML:`<section
  class="cf-slide-frame cf-title-slide"
  aria-labelledby="slide-storefront-platform-migration-review"
>
  <div class="cf-title-slide__top">
    <span class="cf-status-pill">For review</span>
  </div>
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Records team</span>
    </p>
    <h1
      class="cf-slide-frame__title cf-slide-frame__title--display-md"
      id="slide-storefront-platform-migration-review"
    >
      Storefront platform migration review
    </h1>
    <p class="cf-slide-frame__lead">
      Results of the October 14, 2026 production move and the decisions needed
      to retire the on-premises system.
    </p>
  </header>
  <p class="cf-title-slide__meta">
    Alex Morgan, Platform team | October 30, 2026
  </p>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ed=[`Sample1`,`Sample2`,`Sample3`],lu.parameters={...lu.parameters,docs:{...lu.parameters?.docs,source:{originalSource:`{
  "name": "Light title slide, final",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-title-slide\\"\\n  aria-labelledby=\\"slide-cloud-adoption-at-the-agency\\"\\n>\\n  <div class=\\"cf-title-slide__top\\">\\n    <span class=\\"cf-status-pill\\">Final</span>\\n  </div>\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Executive briefing</span>\\n    </p>\\n    <h1\\n      class=\\"cf-slide-frame__title cf-slide-frame__title--display-md\\"\\n      id=\\"slide-cloud-adoption-at-the-agency\\"\\n    >\\n      Cloud adoption at the agency\\n    </h1>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      The greenfield landing zone, the business units that moved in 2026, and\\n      the decisions needed for 2027.\\n    </p>\\n  </header>\\n  <p class=\\"cf-title-slide__meta\\">\\n    Alex Morgan, Platform team | November 12, 2026\\n  </p>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...lu.parameters?.docs?.source}}},uu.parameters={...uu.parameters,docs:{...uu.parameters?.docs,source:{originalSource:`{
  "name": "Brand title slide, draft",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-slide-frame--brand cf-title-slide cf-title-slide--brand\\"\\n  aria-labelledby=\\"slide-cloud-adoption-at-the-agency-2\\"\\n>\\n  <div class=\\"cf-title-slide__top\\">\\n    <span class=\\"cf-status-pill\\">Draft</span>\\n  </div>\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <p class=\\"cf-slide-eyebrow cf-slide-eyebrow--on-brand\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Executive briefing</span>\\n    </p>\\n    <h1\\n      class=\\"cf-slide-frame__title cf-slide-frame__title--display-md\\"\\n      id=\\"slide-cloud-adoption-at-the-agency-2\\"\\n    >\\n      Cloud adoption at the agency\\n    </h1>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      The greenfield landing zone, the business units that moved in 2026, and\\n      the decisions needed for 2027.\\n    </p>\\n  </header>\\n  <p class=\\"cf-title-slide__meta\\">\\n    Alex Morgan, Platform team | November 12, 2026\\n  </p>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...uu.parameters?.docs?.source}}},du.parameters={...du.parameters,docs:{...du.parameters?.docs,source:{originalSource:`{
  "name": "Title slide for review",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-title-slide\\"\\n  aria-labelledby=\\"slide-storefront-platform-migration-review\\"\\n>\\n  <div class=\\"cf-title-slide__top\\">\\n    <span class=\\"cf-status-pill\\">For review</span>\\n  </div>\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Records team</span>\\n    </p>\\n    <h1\\n      class=\\"cf-slide-frame__title cf-slide-frame__title--display-md\\"\\n      id=\\"slide-storefront-platform-migration-review\\"\\n    >\\n      Storefront platform migration review\\n    </h1>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      Results of the October 14, 2026 production move and the decisions needed\\n      to retire the on-premises system.\\n    </p>\\n  </header>\\n  <p class=\\"cf-title-slide__meta\\">\\n    Alex Morgan, Platform team | October 30, 2026\\n  </p>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...du.parameters?.docs?.source}}}})))()}var nd=t({Sample1:()=>id,Sample2:()=>ad,Sample3:()=>od,__namedExportsOrder:()=>sd,default:()=>rd}),rd,id,ad,od,sd;function cd(){return(cd=e((()=>{n(),rd={render:r,title:`Components/Slides/Two-column slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`The two-column slide sets two related groups of content side by side under one title, each with a heading.`},story:{inline:!1,height:`560px`}},confection:{guidance:`## When to use

- Show two halves of one idea, such as what accounts get and what accounts provide.
- Pair a short explanation with a figure, a chart, or an image.

## When not to use

- Options that are judged on the same criteria: use [\`comparison-slide\`](?path=/docs/components-slides-comparison-slide--docs).
- Three parallel items: use [\`three-column-slide\`](?path=/docs/components-slides-three-column-slide--docs).
- Two groups where one is far longer than the other: use [\`content-slide\`](?path=/docs/components-slides-content-slide--docs).

## Content rules

1. The title states the relationship: "Accounts and the support team each have defined responsibilities".
2. Example headings: "What accounts get" and "What accounts provide".
3. Example left items: "A project for each environment in the account folder"; "Security controls applied at the organization"; "A shared VPC connected to on-premises by VPN".
4. Example right items: "A named technical owner"; "A cost center for billing"; "An architecture review before production".
5. Items in both columns use parallel form, so that the audience compares them line by line.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, left heading, left body, right heading, right body, source line, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 1.4.1 Use of color: no meaning rests on color alone. Status words and shapes accompany any color.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: each column heading is a heading level below the slide title.
- 1.1.1 Non-text content: a figure in a column has alt text that states its finding.
- ARIA pattern: none.

## Related items

- [\`three-column-slide\`](?path=/docs/components-slides-three-column-slide--docs), [\`comparison-slide\`](?path=/docs/components-slides-comparison-slide--docs): other multi-column layouts.
- [\`chart-slide\`](?path=/docs/components-slides-chart-slide--docs), [\`image-slide\`](?path=/docs/components-slides-image-slide--docs): a figure that fills the slide.`,components:{},events:[]}}},id={name:`Text and text`,args:{innerHTML:`<section
  class="cf-slide-frame cf-two-column-slide"
  aria-labelledby="slide-business-units-and-the-platform-team-eac"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-business-units-and-the-platform-team-eac"
    >
      Business units and the platform team each have defined responsibilities
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-two-column-slide__columns">
      <section
        class="cf-two-column-slide__column"
        aria-label="What business units get"
      >
        <h3 class="cf-two-column-slide__heading">What business units get</h3>
        <ul class="cf-two-column-slide__list" role="list">
          <li class="cf-two-column-slide__item">
            A project for each environment in the business unit folder
          </li>
          <li class="cf-two-column-slide__item">
            Security controls applied at the organization
          </li>
          <li class="cf-two-column-slide__item">
            A shared network connected to on-premises by VPN
          </li>
        </ul>
      </section>
      <section
        class="cf-two-column-slide__column"
        aria-label="What business units provide"
      >
        <h3 class="cf-two-column-slide__heading">
          What business units provide
        </h3>
        <ol class="cf-two-column-slide__list cf-two-column-slide__list--numbered">
          <li class="cf-two-column-slide__item">A named technical owner</li>
          <li class="cf-two-column-slide__item">A cost center for billing</li>
          <li class="cf-two-column-slide__item">
            An architecture review before production
          </li>
        </ol>
      </section>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">8</p>
    </div>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ad={name:`Text and chart`,args:{innerHTML:`<section
  class="cf-slide-frame cf-two-column-slide"
  aria-labelledby="slide-production-workloads-grew-every-month-of"
>
  <header class="cf-slide-frame__header">
    <h2
      class="cf-slide-frame__title"
      id="slide-production-workloads-grew-every-month-of"
    >
      Production workloads grew every month of 2026
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-two-column-slide__columns">
      <section class="cf-two-column-slide__column" aria-label="What changed">
        <h3 class="cf-two-column-slide__heading">What changed</h3>
        <ul class="cf-two-column-slide__list" role="list">
          <li class="cf-two-column-slide__item">
            The permits team moved 12 workloads in June and July.
          </li>
          <li class="cf-two-column-slide__item">
            The records team moved the storefront portal in October.
          </li>
          <li class="cf-two-column-slide__item">
            Every new workload starts in the landing zone.
          </li>
        </ul>
      </section>
      <section
        class="cf-two-column-slide__column"
        aria-label="Workloads in production"
      >
        <h3 class="cf-two-column-slide__heading">Workloads in production</h3>
        <figure class="cf-two-column-slide__figure">
          <cf-column-chart
            data-inner="workloads"
            label="Workloads in production by month, 2026"
            size="md"
            hide-table
            category-label="Month, 2026"
            value-label="Workloads in production"
            summary="Production workloads grew from 6 in January to 47 in October 2026."
          ></cf-column-chart>
        </figure>
      </section>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Cloud project
      inventory, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">8</p>
    </div>
  </footer>
</section>`,innerSettings:{workloads:{data:[{label:`Jan`,value:6},{label:`Feb`,value:9},{label:`Mar`,value:13},{label:`Apr`,value:18},{label:`May`,value:22},{label:`Jun`,value:29},{label:`Jul`,value:34},{label:`Aug`,value:38},{label:`Sep`,value:43},{label:`Oct`,value:47}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},od={name:`Chart and text with eyebrow`,args:{innerHTML:`<section
  class="cf-slide-frame cf-two-column-slide"
  aria-labelledby="slide-production-workloads-grew-every-month-of-3"
>
  <header class="cf-slide-frame__header">
    <p class="cf-slide-eyebrow">
      <span class="cf-slide-eyebrow__label">Responsibilities</span>
    </p>
    <h2
      class="cf-slide-frame__title"
      id="slide-production-workloads-grew-every-month-of-3"
    >
      Production workloads grew every month of 2026
    </h2>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-two-column-slide__columns">
      <section
        class="cf-two-column-slide__column"
        aria-label="Workloads in production"
      >
        <h3 class="cf-two-column-slide__heading">Workloads in production</h3>
        <figure class="cf-two-column-slide__figure">
          <cf-column-chart
            data-inner="workloads"
            label="Workloads in production by month, 2026"
            size="md"
            hide-table
            category-label="Month, 2026"
            value-label="Workloads in production"
            summary="Production workloads grew from 6 in January to 47 in October 2026."
          ></cf-column-chart>
        </figure>
      </section>
      <section class="cf-two-column-slide__column" aria-label="What changed">
        <h3 class="cf-two-column-slide__heading">What changed</h3>
        <ul class="cf-two-column-slide__list" role="list">
          <li class="cf-two-column-slide__item">
            The permits team moved 12 workloads in June and July.
          </li>
          <li class="cf-two-column-slide__item">
            The records team moved the storefront portal in October.
          </li>
          <li class="cf-two-column-slide__item">
            Every new workload starts in the landing zone.
          </li>
        </ul>
      </section>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-slide-source-line">
      <span class="cf-slide-source-line__label">Source:</span> Cloud project
      inventory, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <div class="cf-slide-footer__number">
      <p class="cf-slide-number">7</p>
    </div>
  </footer>
</section>`,innerSettings:{workloads:{data:[{label:`Jan`,value:6},{label:`Feb`,value:9},{label:`Mar`,value:13},{label:`Apr`,value:18},{label:`May`,value:22},{label:`Jun`,value:29},{label:`Jul`,value:34},{label:`Aug`,value:38},{label:`Sep`,value:43},{label:`Oct`,value:47}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},sd=[`Sample1`,`Sample2`,`Sample3`],id.parameters={...id.parameters,docs:{...id.parameters?.docs,source:{originalSource:`{
  "name": "Text and text",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-two-column-slide\\"\\n  aria-labelledby=\\"slide-business-units-and-the-platform-team-eac\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-business-units-and-the-platform-team-eac\\"\\n    >\\n      Business units and the platform team each have defined responsibilities\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-two-column-slide__columns\\">\\n      <section\\n        class=\\"cf-two-column-slide__column\\"\\n        aria-label=\\"What business units get\\"\\n      >\\n        <h3 class=\\"cf-two-column-slide__heading\\">What business units get</h3>\\n        <ul class=\\"cf-two-column-slide__list\\" role=\\"list\\">\\n          <li class=\\"cf-two-column-slide__item\\">\\n            A project for each environment in the business unit folder\\n          </li>\\n          <li class=\\"cf-two-column-slide__item\\">\\n            Security controls applied at the organization\\n          </li>\\n          <li class=\\"cf-two-column-slide__item\\">\\n            A shared network connected to on-premises by VPN\\n          </li>\\n        </ul>\\n      </section>\\n      <section\\n        class=\\"cf-two-column-slide__column\\"\\n        aria-label=\\"What business units provide\\"\\n      >\\n        <h3 class=\\"cf-two-column-slide__heading\\">\\n          What business units provide\\n        </h3>\\n        <ol class=\\"cf-two-column-slide__list cf-two-column-slide__list--numbered\\">\\n          <li class=\\"cf-two-column-slide__item\\">A named technical owner</li>\\n          <li class=\\"cf-two-column-slide__item\\">A cost center for billing</li>\\n          <li class=\\"cf-two-column-slide__item\\">\\n            An architecture review before production\\n          </li>\\n        </ol>\\n      </section>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">8</p>\\n    </div>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...id.parameters?.docs?.source}}},ad.parameters={...ad.parameters,docs:{...ad.parameters?.docs,source:{originalSource:`{
  "name": "Text and chart",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-two-column-slide\\"\\n  aria-labelledby=\\"slide-production-workloads-grew-every-month-of\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-production-workloads-grew-every-month-of\\"\\n    >\\n      Production workloads grew every month of 2026\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-two-column-slide__columns\\">\\n      <section class=\\"cf-two-column-slide__column\\" aria-label=\\"What changed\\">\\n        <h3 class=\\"cf-two-column-slide__heading\\">What changed</h3>\\n        <ul class=\\"cf-two-column-slide__list\\" role=\\"list\\">\\n          <li class=\\"cf-two-column-slide__item\\">\\n            The permits team moved 12 workloads in June and July.\\n          </li>\\n          <li class=\\"cf-two-column-slide__item\\">\\n            The records team moved the storefront portal in October.\\n          </li>\\n          <li class=\\"cf-two-column-slide__item\\">\\n            Every new workload starts in the landing zone.\\n          </li>\\n        </ul>\\n      </section>\\n      <section\\n        class=\\"cf-two-column-slide__column\\"\\n        aria-label=\\"Workloads in production\\"\\n      >\\n        <h3 class=\\"cf-two-column-slide__heading\\">Workloads in production</h3>\\n        <figure class=\\"cf-two-column-slide__figure\\">\\n          <cf-column-chart\\n            data-inner=\\"workloads\\"\\n            label=\\"Workloads in production by month, 2026\\"\\n            size=\\"md\\"\\n            hide-table\\n            category-label=\\"Month, 2026\\"\\n            value-label=\\"Workloads in production\\"\\n            summary=\\"Production workloads grew from 6 in January to 47 in October 2026.\\"\\n          ></cf-column-chart>\\n        </figure>\\n      </section>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud project\\n      inventory, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">8</p>\\n    </div>\\n  </footer>\\n</section>",
    "innerSettings": {
      "workloads": {
        "data": [
          {
            "label": "Jan",
            "value": 6
          },
          {
            "label": "Feb",
            "value": 9
          },
          {
            "label": "Mar",
            "value": 13
          },
          {
            "label": "Apr",
            "value": 18
          },
          {
            "label": "May",
            "value": 22
          },
          {
            "label": "Jun",
            "value": 29
          },
          {
            "label": "Jul",
            "value": 34
          },
          {
            "label": "Aug",
            "value": 38
          },
          {
            "label": "Sep",
            "value": 43
          },
          {
            "label": "Oct",
            "value": 47
          }
        ]
      }
    }
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ad.parameters?.docs?.source}}},od.parameters={...od.parameters,docs:{...od.parameters?.docs,source:{originalSource:`{
  "name": "Chart and text with eyebrow",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-two-column-slide\\"\\n  aria-labelledby=\\"slide-production-workloads-grew-every-month-of-3\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-slide-eyebrow\\">\\n      <span class=\\"cf-slide-eyebrow__label\\">Responsibilities</span>\\n    </p>\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-production-workloads-grew-every-month-of-3\\"\\n    >\\n      Production workloads grew every month of 2026\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-two-column-slide__columns\\">\\n      <section\\n        class=\\"cf-two-column-slide__column\\"\\n        aria-label=\\"Workloads in production\\"\\n      >\\n        <h3 class=\\"cf-two-column-slide__heading\\">Workloads in production</h3>\\n        <figure class=\\"cf-two-column-slide__figure\\">\\n          <cf-column-chart\\n            data-inner=\\"workloads\\"\\n            label=\\"Workloads in production by month, 2026\\"\\n            size=\\"md\\"\\n            hide-table\\n            category-label=\\"Month, 2026\\"\\n            value-label=\\"Workloads in production\\"\\n            summary=\\"Production workloads grew from 6 in January to 47 in October 2026.\\"\\n          ></cf-column-chart>\\n        </figure>\\n      </section>\\n      <section class=\\"cf-two-column-slide__column\\" aria-label=\\"What changed\\">\\n        <h3 class=\\"cf-two-column-slide__heading\\">What changed</h3>\\n        <ul class=\\"cf-two-column-slide__list\\" role=\\"list\\">\\n          <li class=\\"cf-two-column-slide__item\\">\\n            The permits team moved 12 workloads in June and July.\\n          </li>\\n          <li class=\\"cf-two-column-slide__item\\">\\n            The records team moved the storefront portal in October.\\n          </li>\\n          <li class=\\"cf-two-column-slide__item\\">\\n            Every new workload starts in the landing zone.\\n          </li>\\n        </ul>\\n      </section>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-slide-source-line\\">\\n      <span class=\\"cf-slide-source-line__label\\">Source:</span> Cloud project\\n      inventory, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <div class=\\"cf-slide-footer__number\\">\\n      <p class=\\"cf-slide-number\\">7</p>\\n    </div>\\n  </footer>\\n</section>",
    "innerSettings": {
      "workloads": {
        "data": [
          {
            "label": "Jan",
            "value": 6
          },
          {
            "label": "Feb",
            "value": 9
          },
          {
            "label": "Mar",
            "value": 13
          },
          {
            "label": "Apr",
            "value": 18
          },
          {
            "label": "May",
            "value": 22
          },
          {
            "label": "Jun",
            "value": 29
          },
          {
            "label": "Jul",
            "value": 34
          },
          {
            "label": "Aug",
            "value": 38
          },
          {
            "label": "Sep",
            "value": 43
          },
          {
            "label": "Oct",
            "value": 47
          }
        ]
      }
    }
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...od.parameters?.docs?.source}}}})))()}export{ee as agenda_item_stories_exports,ie as agenda_slide_stories_exports,ce as appendix_slide_stories_exports,et as architecture_diagram_slide_stories_exports,it as big_number_block_stories_exports,ct as capability_map_slide_stories_exports,en as chart_slide_stories_exports,an as closing_slide_stories_exports,ln as comparison_slide_stories_exports,tr as content_slide_stories_exports,ar as image_slide_stories_exports,re as init_agenda_item_stories,se as init_agenda_slide_stories,de as init_appendix_slide_stories,rt as init_architecture_diagram_slide_stories,st as init_big_number_block_stories,dt as init_capability_map_slide_stories,rn as init_chart_slide_stories,cn as init_closing_slide_stories,er as init_comparison_slide_stories,ir as init_content_slide_stories,cr as init_image_slide_stories,ei as init_layer_stack_slide_stories,ii as init_metric_slide_stories,ci as init_phased_plan_sequence_stories,ea as init_quote_slide_stories,aa as init_slide_eyebrow_stories,la as init_slide_footer_stories,io as init_slide_frame_stories,es as init_slide_number_stories,ss as init_slide_source_line_stories,nc as init_slide_title_stories,lc as init_speaker_notes_style_stories,il as init_table_slide_stories,dl as init_three_column_slide_stories,ou as init_timeline_slide_stories,td as init_title_slide_stories,cd as init_two_column_slide_stories,lr as layer_stack_slide_stories_exports,ti as metric_slide_stories_exports,ai as phased_plan_sequence_stories_exports,li as quote_slide_stories_exports,ta as slide_eyebrow_stories_exports,oa as slide_footer_stories_exports,ua as slide_frame_stories_exports,ao as slide_number_stories_exports,ts as slide_source_line_stories_exports,cs as slide_title_stories_exports,rc as speaker_notes_style_stories_exports,uc as table_slide_stories_exports,al as three_column_slide_stories_exports,eu as timeline_slide_stories_exports,su as title_slide_stories_exports,nd as two_column_slide_stories_exports};