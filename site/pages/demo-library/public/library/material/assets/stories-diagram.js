import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>a,Sample2:()=>o,Sample3:()=>s,__namedExportsOrder:()=>c,default:()=>i}),i,a,o,s,c;function l(){return(l=e((()=>{n(),i={render:r,title:`Components/Diagram/Annotation note`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An annotation note is a short note attached to part of a diagram.

\`.cf-annotation-note\``}},confection:{guidance:`## When to use

- State an assumption, a constraint, or an open question about a part of the diagram.

## When not to use

- The meaning of a symbol: use [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs).
- A step in the flow: use the numbered list.

## Content rules

1. One note states one point, in 1 or 2 sentences.
2. Show up to 5 notes on a sheet.

## Accessibility

- 1.1.1 Non-text content: the drawing has \`role="img"\` and an \`aria-label\` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes. Node borders use [\`color.border.default\`](?path=/story/tokens-colors--all); the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): the drawing that a note is about.`,components:{},events:[]}}},a={name:`Note with a leader line`,args:{innerHTML:`<svg
  viewBox="0 0 300 150"
  width="450"
  height="225"
  role="img"
  aria-label="Annotation note: Note 1"
  focusable="false"
>
  <g class="cf-annotation-note">
    <path class="cf-annotation-note__leader" d="M50 60 L20 60"></path>
    <circle class="cf-annotation-note__dot" cx="20" cy="60" r="3"></circle>
    <path class="cf-annotation-note__shape" d="M50 20 H256 L270 34 V97 H50 Z"></path>
    <path class="cf-annotation-note__fold" d="M256 20 V34 H270 Z"></path>
    <text class="cf-annotation-note__index" x="60" y="36">Note 1</text>
    <text class="cf-annotation-note__text" x="60" y="54">
      Each team folder holds one
    </text>
    <text class="cf-annotation-note__text" x="60" y="69">
      project for each workload and
    </text>
    <text class="cf-annotation-note__text" x="60" y="84">environment.</text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},o={name:`Note without a leader`,args:{innerHTML:`<svg
  viewBox="0 0 300 150"
  width="450"
  height="225"
  role="img"
  aria-label="Annotation note: Note 2"
  focusable="false"
>
  <g class="cf-annotation-note">
    <path class="cf-annotation-note__shape" d="M50 20 H256 L270 34 V97 H50 Z"></path>
    <path class="cf-annotation-note__fold" d="M256 20 V34 H270 Z"></path>
    <text class="cf-annotation-note__index" x="60" y="36">Note 2</text>
    <text class="cf-annotation-note__text" x="60" y="54">
      Peering is created from the
    </text>
    <text class="cf-annotation-note__text" x="60" y="69">
      project request by the
    </text>
    <text class="cf-annotation-note__text" x="60" y="84">
      provisioning pipeline.
    </text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s={name:`Note beside a data store`,args:{innerHTML:`<figure class="cf-figure-and-caption">
  <div
    class="cf-figure-and-caption__media"
    role="region"
    tabindex="0"
    aria-label="Diagram"
  >
    <svg
      class="cf-annotation-note__canvas"
      viewBox="0 0 640 220"
      role="img"
      aria-label="The Booking service reads the Booking database. Note 1 states that the database is a regional instance with a standby in a second zone."
    >
      <defs>
        <marker
          id="nt3-flow"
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
          id="nt3-event"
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
          id="nt3-dep"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path class="cf-connector__arrowhead" d="M1 1L9 5L1 9"></path>
        </marker>
        <marker
          id="nt3-bidir"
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
          d="M170 90 L250 90"
          marker-start="url(#nt3-bidir)"
          marker-end="url(#nt3-bidir)"
        ></path>
      </g>
      <g class="cf-connector">
        <rect
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
          x="20"
          y="58"
          width="150"
          height="64"
        ></rect>
        <text class="cf-connector__label" x="95" y="82.5">Booking service</text>
        <text
          class="cf-connector__label"
          style="fill: var(--cf-color-text-secondary)"
          x="95"
          y="98.5"
        >
          Container service
        </text>
      </g>
      <g class="cf-connector">
        <path
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
          d="M250 61 A75 9 0 0 1 400 61 V119 A75 9 0 0 1 250 119 Z"
        ></path>
        <path
          style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
          d="M250 61 A75 9 0 0 0 400 61"
        ></path>
        <text class="cf-connector__label" x="325" y="87.5">
          Booking database
        </text>
        <text
          class="cf-connector__label"
          style="fill: var(--cf-color-text-secondary)"
          x="325"
          y="103.5"
        >
          Database service
        </text>
      </g>
      <g class="cf-annotation-note">
        <path class="cf-annotation-note__leader" d="M440 90 L400 90"></path>
        <circle class="cf-annotation-note__dot" cx="400" cy="90" r="3"></circle>
        <path
          class="cf-annotation-note__shape"
          d="M440 54 H616 L630 68 V116 H440 Z"
        ></path>
        <path class="cf-annotation-note__fold" d="M616 54 V68 H630 Z"></path>
        <text class="cf-annotation-note__index" x="450" y="70">Note 1</text>
        <text class="cf-annotation-note__text" x="450" y="88">
          Regional instance with a
        </text>
        <text class="cf-annotation-note__text" x="450" y="103">
          standby in a second zone.
        </text>
      </g>
    </svg>
  </div>
  <figcaption class="cf-figure-and-caption__caption cf-caption-text">
    The Booking service reads and writes the Booking database. Note 1 states
    that the database is a regional instance with a standby in a second zone.
  </figcaption>
</figure>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c=[`Sample1`,`Sample2`,`Sample3`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "Note with a leader line",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 300 150\\"\\n  width=\\"450\\"\\n  height=\\"225\\"\\n  role=\\"img\\"\\n  aria-label=\\"Annotation note: Note 1\\"\\n  focusable=\\"false\\"\\n>\\n  <g class=\\"cf-annotation-note\\">\\n    <path class=\\"cf-annotation-note__leader\\" d=\\"M50 60 L20 60\\"></path>\\n    <circle class=\\"cf-annotation-note__dot\\" cx=\\"20\\" cy=\\"60\\" r=\\"3\\"></circle>\\n    <path class=\\"cf-annotation-note__shape\\" d=\\"M50 20 H256 L270 34 V97 H50 Z\\"></path>\\n    <path class=\\"cf-annotation-note__fold\\" d=\\"M256 20 V34 H270 Z\\"></path>\\n    <text class=\\"cf-annotation-note__index\\" x=\\"60\\" y=\\"36\\">Note 1</text>\\n    <text class=\\"cf-annotation-note__text\\" x=\\"60\\" y=\\"54\\">\\n      Each team folder holds one\\n    </text>\\n    <text class=\\"cf-annotation-note__text\\" x=\\"60\\" y=\\"69\\">\\n      project for each workload and\\n    </text>\\n    <text class=\\"cf-annotation-note__text\\" x=\\"60\\" y=\\"84\\">environment.</text>\\n  </g>\\n</svg>"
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
  "name": "Note without a leader",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 300 150\\"\\n  width=\\"450\\"\\n  height=\\"225\\"\\n  role=\\"img\\"\\n  aria-label=\\"Annotation note: Note 2\\"\\n  focusable=\\"false\\"\\n>\\n  <g class=\\"cf-annotation-note\\">\\n    <path class=\\"cf-annotation-note__shape\\" d=\\"M50 20 H256 L270 34 V97 H50 Z\\"></path>\\n    <path class=\\"cf-annotation-note__fold\\" d=\\"M256 20 V34 H270 Z\\"></path>\\n    <text class=\\"cf-annotation-note__index\\" x=\\"60\\" y=\\"36\\">Note 2</text>\\n    <text class=\\"cf-annotation-note__text\\" x=\\"60\\" y=\\"54\\">\\n      Peering is created from the\\n    </text>\\n    <text class=\\"cf-annotation-note__text\\" x=\\"60\\" y=\\"69\\">\\n      project request by the\\n    </text>\\n    <text class=\\"cf-annotation-note__text\\" x=\\"60\\" y=\\"84\\">\\n      provisioning pipeline.\\n    </text>\\n  </g>\\n</svg>"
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
  "name": "Note beside a data store",
  "args": {
    "innerHTML": "<figure class=\\"cf-figure-and-caption\\">\\n  <div\\n    class=\\"cf-figure-and-caption__media\\"\\n    role=\\"region\\"\\n    tabindex=\\"0\\"\\n    aria-label=\\"Diagram\\"\\n  >\\n    <svg\\n      class=\\"cf-annotation-note__canvas\\"\\n      viewBox=\\"0 0 640 220\\"\\n      role=\\"img\\"\\n      aria-label=\\"The Booking service reads the Booking database. Note 1 states that the database is a regional instance with a standby in a second zone.\\"\\n    >\\n      <defs>\\n        <marker\\n          id=\\"nt3-flow\\"\\n          viewBox=\\"0 0 10 10\\"\\n          refX=\\"9\\"\\n          refY=\\"5\\"\\n          markerWidth=\\"7\\"\\n          markerHeight=\\"7\\"\\n          orient=\\"auto-start-reverse\\"\\n        >\\n          <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n        </marker>\\n        <marker\\n          id=\\"nt3-event\\"\\n          viewBox=\\"0 0 10 10\\"\\n          refX=\\"9\\"\\n          refY=\\"5\\"\\n          markerWidth=\\"7\\"\\n          markerHeight=\\"7\\"\\n          orient=\\"auto-start-reverse\\"\\n        >\\n          <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n        </marker>\\n        <marker\\n          id=\\"nt3-dep\\"\\n          viewBox=\\"0 0 10 10\\"\\n          refX=\\"9\\"\\n          refY=\\"5\\"\\n          markerWidth=\\"7\\"\\n          markerHeight=\\"7\\"\\n          orient=\\"auto-start-reverse\\"\\n        >\\n          <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n        </marker>\\n        <marker\\n          id=\\"nt3-bidir\\"\\n          viewBox=\\"0 0 10 10\\"\\n          refX=\\"9\\"\\n          refY=\\"5\\"\\n          markerWidth=\\"7\\"\\n          markerHeight=\\"7\\"\\n          orient=\\"auto-start-reverse\\"\\n        >\\n          <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n        </marker>\\n      </defs>\\n      <g class=\\"cf-connector\\">\\n        <path\\n          class=\\"cf-connector__line\\"\\n          d=\\"M170 90 L250 90\\"\\n          marker-start=\\"url(#nt3-bidir)\\"\\n          marker-end=\\"url(#nt3-bidir)\\"\\n        ></path>\\n      </g>\\n      <g class=\\"cf-connector\\">\\n        <rect\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n          x=\\"20\\"\\n          y=\\"58\\"\\n          width=\\"150\\"\\n          height=\\"64\\"\\n        ></rect>\\n        <text class=\\"cf-connector__label\\" x=\\"95\\" y=\\"82.5\\">Booking service</text>\\n        <text\\n          class=\\"cf-connector__label\\"\\n          style=\\"fill: var(--cf-color-text-secondary)\\"\\n          x=\\"95\\"\\n          y=\\"98.5\\"\\n        >\\n          Container service\\n        </text>\\n      </g>\\n      <g class=\\"cf-connector\\">\\n        <path\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n          d=\\"M250 61 A75 9 0 0 1 400 61 V119 A75 9 0 0 1 250 119 Z\\"\\n        ></path>\\n        <path\\n          style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n          d=\\"M250 61 A75 9 0 0 0 400 61\\"\\n        ></path>\\n        <text class=\\"cf-connector__label\\" x=\\"325\\" y=\\"87.5\\">\\n          Booking database\\n        </text>\\n        <text\\n          class=\\"cf-connector__label\\"\\n          style=\\"fill: var(--cf-color-text-secondary)\\"\\n          x=\\"325\\"\\n          y=\\"103.5\\"\\n        >\\n          Database service\\n        </text>\\n      </g>\\n      <g class=\\"cf-annotation-note\\">\\n        <path class=\\"cf-annotation-note__leader\\" d=\\"M440 90 L400 90\\"></path>\\n        <circle class=\\"cf-annotation-note__dot\\" cx=\\"400\\" cy=\\"90\\" r=\\"3\\"></circle>\\n        <path\\n          class=\\"cf-annotation-note__shape\\"\\n          d=\\"M440 54 H616 L630 68 V116 H440 Z\\"\\n        ></path>\\n        <path class=\\"cf-annotation-note__fold\\" d=\\"M616 54 V68 H630 Z\\"></path>\\n        <text class=\\"cf-annotation-note__index\\" x=\\"450\\" y=\\"70\\">Note 1</text>\\n        <text class=\\"cf-annotation-note__text\\" x=\\"450\\" y=\\"88\\">\\n          Regional instance with a\\n        </text>\\n        <text class=\\"cf-annotation-note__text\\" x=\\"450\\" y=\\"103\\">\\n          standby in a second zone.\\n        </text>\\n      </g>\\n    </svg>\\n  </div>\\n  <figcaption class=\\"cf-figure-and-caption__caption cf-caption-text\\">\\n    The Booking service reads and writes the Booking database. Note 1 states\\n    that the database is a regional instance with a standby in a second zone.\\n  </figcaption>\\n</figure>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...s.parameters?.docs?.source}}}})))()}var te=t({Sample1:()=>d,Sample2:()=>f,Sample3:()=>p,__namedExportsOrder:()=>m,default:()=>u}),u,d,f,p,m;function h(){return(h=e((()=>{n(),u={render:r,title:`Components/Diagram/Connector`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},arrows:{control:`select`,options:[`end`,`start`,`both`,`none`],name:`arrows`,description:`Which ends have an arrowhead.`,table:{category:`Settings`,type:{summary:`'end' | 'start' | 'both' | 'none'`},defaultValue:{summary:`"end"`}}},color:{control:`number`,name:`color`,description:`The color of the line: 0 for neutral, or 1 to 8 for a chart color of the brand.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},from:{control:`text`,name:`from`,description:`The id of the element where the connector starts.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},fromSide:{control:`select`,options:[`auto`,`top`,`end`,`bottom`,`start`],name:`fromSide`,description:`The side of the first element where the connector leaves. Without it the connector picks the side.`,table:{category:`Settings`,type:{summary:`NamedSide`,detail:`export type NamedSide = 'auto' | 'top' | 'end' | 'bottom' | 'start';`},defaultValue:{summary:`"auto"`}}},label:{control:`text`,name:`label`,description:`The text on the line.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},line:{control:`select`,options:[`solid`,`dashed`,`dotted`],name:`line`,description:`The line: solid, such as for data that moves; dashed, such as for an event; dotted, such as for a dependency.`,table:{category:`Settings`,type:{summary:`'solid' | 'dashed' | 'dotted'`},defaultValue:{summary:`"solid"`}}},state:{control:`select`,options:[`open`,`closed`,`broken`],name:`state`,description:`Whether the path carries anything: open, closed on purpose, or broken.`,table:{category:`Settings`,type:{summary:`'open' | 'closed' | 'broken'`},defaultValue:{summary:`"open"`}}},step:{control:`number`,name:`step`,description:`The number of a step, in a circle on the line.`,table:{category:`Settings`,type:{summary:`number`}}},to:{control:`text`,name:`to`,description:`The id of the element where the connector ends.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},toSide:{control:`select`,options:[`auto`,`top`,`end`,`bottom`,`start`],name:`toSide`,description:`The side of the second element where the connector arrives. Without it the connector picks the side.`,table:{category:`Settings`,type:{summary:`NamedSide`,detail:`export type NamedSide = 'auto' | 'top' | 'end' | 'bottom' | 'start';`},defaultValue:{summary:`"auto"`}}}},parameters:{docs:{description:{component:"A connector joins two elements of a drawing by their ids: `from` and `to`. An end can be any element, such as a node, a card or a group. The connector finds its path by itself. It bends around every other element that a connector beside it joins, and it is drawn again when an end moves or changes its size. Put the connectors beside the elements they join, in one parent. The nearest box around them that has a `position` is the area they are drawn in. A screen reader hears each connector as one sentence with the names of its ends, its label and its state.\n\n`<cf-connector>`"}},confection:{guidance:`## When to use

- Show that something goes from one element to another: data, a request, an order, money.
- Show that one element needs or starts another, or that two are linked.
- Join any elements of a page: the nodes of a diagram, cards, or groups.

## When not to use

- The elements are steps in one row: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs) or [\`process-list\`](?path=/docs/components-content-process-list--docs).
- The amounts that flow matter: use \`sankey-diagram\`.
- The order of messages between systems over time matters: use [\`sequence-diagram-canvas\`](?path=/docs/components-diagram-sequence-diagram-canvas--docs).

## Content rules

1. Give each kind of line one meaning in a drawing, and say it in a [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs): solid for data, dashed for an event, dotted for a dependency.
2. The label says what goes along the line, in 1 to 4 words: "Order accepted".
3. A step number matches an entry in a numbered list beside the drawing.
4. \`state="closed"\` is for a path that somebody closed on purpose, and \`state="broken"\` for one that failed. The label says why or since when.
5. Leave the sides to the connector. Set \`from-side\` or \`to-side\` only where the drawing has a direction of its own.

## Accessibility

- 1.1.1 Non-text content: each connector is one image with a name made of its step, the names of its ends, its label and its state: "Step 1, Shop to Orders, Order".
- 1.4.1 Use of color: the line, the arrowheads, the mark and the label carry the meaning. Color never carries it alone.
- 1.4.3 Contrast (minimum): the label meets 4.5:1 on the surfaces of the library in both modes.
- 1.4.11 Non-text contrast: every line color meets 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- ARIA pattern: none.

## Related items

- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): places the ends by itself.
- [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs): explains the lines of a drawing.
- [\`card\`](?path=/docs/components-cards-card--docs): an end of a connector outside a diagram.`,components:{"cf-connector":{attributes:{arrows:`arrows`,color:`color`,from:`from`,fromSide:`from-side`,label:`label`,line:`line`,state:`state`,step:`step`,to:`to`,toSide:`to-side`},defaults:{arrows:`end`,color:0,from:``,fromSide:`auto`,label:``,line:`solid`,state:`open`,to:``,toSide:`auto`}}},events:[]}}},d={name:`The path of an order, in steps`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem">
  <cf-card
    id="order-shop"
    heading="Shop"
    style="inline-size: 10rem; grid-area: 1 / 1;"
  ></cf-card>
  <cf-card
    id="order-service"
    heading="Orders"
    style="inline-size: 10rem; grid-area: 1 / 2;"
  ></cf-card>
  <cf-card
    id="order-store"
    heading="Stock"
    style="inline-size: 10rem; grid-area: 1 / 3;"
  ></cf-card>
  <cf-card
    id="order-mail"
    heading="Mail"
    style="inline-size: 10rem; grid-area: 2 / 2;"
  ></cf-card>
  <cf-card
    id="order-carrier"
    heading="Carrier"
    style="inline-size: 10rem; grid-area: 2 / 3;"
  ></cf-card>
  <cf-connector from="order-shop" to="order-service" step="1" label="Order"></cf-connector>
  <cf-connector from="order-service" to="order-store" step="2" arrows="both"></cf-connector>
  <cf-connector
    from="order-service"
    to="order-mail"
    step="3"
    line="dashed"
    label="Order accepted"
  ></cf-connector>
  <cf-connector
    from="order-store"
    to="order-carrier"
    step="4"
    line="dashed"
    label="Ready to ship"
  ></cf-connector>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},f={name:`Around a box that is in the way, in colors of the brand`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem">
  <cf-card
    id="data-app"
    heading="App"
    style="inline-size: 10rem; grid-area: 1 / 1;"
  ></cf-card>
  <cf-card
    id="data-cache"
    heading="Cache"
    style="inline-size: 10rem; grid-area: 1 / 2;"
  ></cf-card>
  <cf-card
    id="data-base"
    heading="Database"
    style="inline-size: 10rem; grid-area: 1 / 3;"
  ></cf-card>
  <cf-card
    id="data-report"
    heading="Reports"
    style="inline-size: 10rem; grid-area: 2 / 2;"
  ></cf-card>
  <cf-connector from="data-app" to="data-cache" color="1" label="Read"></cf-connector>
  <cf-connector from="data-app" to="data-base" color="2" label="Write"></cf-connector>
  <cf-connector
    from="data-base"
    to="data-report"
    color="3"
    line="dotted"
    label="Every night"
  ></cf-connector>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},p={name:`Paths that are closed or broken`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(2, 1fr); min-inline-size: 36rem; row-gap: 4rem">
  <cf-card id="line-office" heading="Office" style="inline-size: 10rem;"></cf-card>
  <cf-card id="line-cloud" heading="Cloud" style="inline-size: 10rem;"></cf-card>
  <cf-card id="line-plant" heading="Plant" style="inline-size: 10rem;"></cf-card>
  <cf-card id="line-backup" heading="Backup site" style="inline-size: 10rem;"></cf-card>
  <cf-connector
    from="line-office"
    to="line-cloud"
    arrows="both"
    state="broken"
    label="No signal since 9:40"
  ></cf-connector>
  <cf-connector
    from="line-plant"
    to="line-backup"
    arrows="none"
    state="closed"
    label="Closed for maintenance"
  ></cf-connector>
  <cf-connector from="line-office" to="line-plant" arrows="both"></cf-connector>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m=[`Sample1`,`Sample2`,`Sample3`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "The path of an order, in steps",
  "args": {
    "innerHTML": "<div style=\\"position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem\\">\\n  <cf-card\\n    id=\\"order-shop\\"\\n    heading=\\"Shop\\"\\n    style=\\"inline-size: 10rem; grid-area: 1 / 1;\\"\\n  ></cf-card>\\n  <cf-card\\n    id=\\"order-service\\"\\n    heading=\\"Orders\\"\\n    style=\\"inline-size: 10rem; grid-area: 1 / 2;\\"\\n  ></cf-card>\\n  <cf-card\\n    id=\\"order-store\\"\\n    heading=\\"Stock\\"\\n    style=\\"inline-size: 10rem; grid-area: 1 / 3;\\"\\n  ></cf-card>\\n  <cf-card\\n    id=\\"order-mail\\"\\n    heading=\\"Mail\\"\\n    style=\\"inline-size: 10rem; grid-area: 2 / 2;\\"\\n  ></cf-card>\\n  <cf-card\\n    id=\\"order-carrier\\"\\n    heading=\\"Carrier\\"\\n    style=\\"inline-size: 10rem; grid-area: 2 / 3;\\"\\n  ></cf-card>\\n  <cf-connector from=\\"order-shop\\" to=\\"order-service\\" step=\\"1\\" label=\\"Order\\"></cf-connector>\\n  <cf-connector from=\\"order-service\\" to=\\"order-store\\" step=\\"2\\" arrows=\\"both\\"></cf-connector>\\n  <cf-connector\\n    from=\\"order-service\\"\\n    to=\\"order-mail\\"\\n    step=\\"3\\"\\n    line=\\"dashed\\"\\n    label=\\"Order accepted\\"\\n  ></cf-connector>\\n  <cf-connector\\n    from=\\"order-store\\"\\n    to=\\"order-carrier\\"\\n    step=\\"4\\"\\n    line=\\"dashed\\"\\n    label=\\"Ready to ship\\"\\n  ></cf-connector>\\n</div>"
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
  "name": "Around a box that is in the way, in colors of the brand",
  "args": {
    "innerHTML": "<div style=\\"position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem\\">\\n  <cf-card\\n    id=\\"data-app\\"\\n    heading=\\"App\\"\\n    style=\\"inline-size: 10rem; grid-area: 1 / 1;\\"\\n  ></cf-card>\\n  <cf-card\\n    id=\\"data-cache\\"\\n    heading=\\"Cache\\"\\n    style=\\"inline-size: 10rem; grid-area: 1 / 2;\\"\\n  ></cf-card>\\n  <cf-card\\n    id=\\"data-base\\"\\n    heading=\\"Database\\"\\n    style=\\"inline-size: 10rem; grid-area: 1 / 3;\\"\\n  ></cf-card>\\n  <cf-card\\n    id=\\"data-report\\"\\n    heading=\\"Reports\\"\\n    style=\\"inline-size: 10rem; grid-area: 2 / 2;\\"\\n  ></cf-card>\\n  <cf-connector from=\\"data-app\\" to=\\"data-cache\\" color=\\"1\\" label=\\"Read\\"></cf-connector>\\n  <cf-connector from=\\"data-app\\" to=\\"data-base\\" color=\\"2\\" label=\\"Write\\"></cf-connector>\\n  <cf-connector\\n    from=\\"data-base\\"\\n    to=\\"data-report\\"\\n    color=\\"3\\"\\n    line=\\"dotted\\"\\n    label=\\"Every night\\"\\n  ></cf-connector>\\n</div>"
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
  "name": "Paths that are closed or broken",
  "args": {
    "innerHTML": "<div style=\\"position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(2, 1fr); min-inline-size: 36rem; row-gap: 4rem\\">\\n  <cf-card id=\\"line-office\\" heading=\\"Office\\" style=\\"inline-size: 10rem;\\"></cf-card>\\n  <cf-card id=\\"line-cloud\\" heading=\\"Cloud\\" style=\\"inline-size: 10rem;\\"></cf-card>\\n  <cf-card id=\\"line-plant\\" heading=\\"Plant\\" style=\\"inline-size: 10rem;\\"></cf-card>\\n  <cf-card id=\\"line-backup\\" heading=\\"Backup site\\" style=\\"inline-size: 10rem;\\"></cf-card>\\n  <cf-connector\\n    from=\\"line-office\\"\\n    to=\\"line-cloud\\"\\n    arrows=\\"both\\"\\n    state=\\"broken\\"\\n    label=\\"No signal since 9:40\\"\\n  ></cf-connector>\\n  <cf-connector\\n    from=\\"line-plant\\"\\n    to=\\"line-backup\\"\\n    arrows=\\"none\\"\\n    state=\\"closed\\"\\n    label=\\"Closed for maintenance\\"\\n  ></cf-connector>\\n  <cf-connector from=\\"line-office\\" to=\\"line-plant\\" arrows=\\"both\\"></cf-connector>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...p.parameters?.docs?.source}}}})))()}var g=t({Sample1:()=>v,Sample2:()=>y,Sample3:()=>b,__namedExportsOrder:()=>x,default:()=>_}),_,v,y,b,x;function S(){return(S=e((()=>{n(),_={render:r,title:`Components/Diagram/Diagram canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`center`,`start`],name:`align`,description:`Where a node lies that several others follow: in the middle of them, or level with the first of them, which keeps the main path of a process straight.`,table:{category:`Settings`,type:{summary:`'center' | 'start'`},defaultValue:{summary:`"center"`}}},direction:{control:`select`,options:[`across`,`down`],name:`direction`,description:`Which way the diagram runs: across the page, or down it, such as for an organization.`,table:{category:`Settings`,type:{summary:`'across' | 'down'`},defaultValue:{summary:`"across"`}}},label:{control:`text`,name:`label`,description:`What the diagram shows, in one sentence. A screen reader says it before the content.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},lanes:{control:`boolean`,name:`lanes`,description:`Makes each group a lane across the whole diagram, such as for the teams in a process. Every node lies in a group then.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-diagram-canvas slot ":{name:`default`,description:`The nodes, the groups and the connectors.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A diagram canvas is the area of a diagram: a network, a system, a process, an organization. Put the nodes, the groups and the connectors in it, in the order in which they are read. The canvas places them by itself: a node that a connector leads to comes after the node that the connector comes from. It scrolls sideways where the diagram is wider than the page. To place one thing yourself, give it the CSS property `grid-area`.\n\n`<cf-diagram-canvas>`"}},confection:{guidance:`## When to use

- Show how things are joined: a network, a system, a process, an organization, a relation between companies.
- Show who does what in a process, with \`lanes\`.

## When not to use

- The messages between systems in the order of time: use [\`sequence-diagram-canvas\`](?path=/docs/components-diagram-sequence-diagram-canvas--docs).
- Steps in one row with no choice between them: use [\`process-list\`](?path=/docs/components-content-process-list--docs) or [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
- Amounts that flow from one thing to another: use \`sankey-diagram\`.
- A list that opens and closes: use [\`tree-view\`](?path=/docs/components-data-display-tree-view--docs).

## Content rules

1. Write the nodes in the order in which they are read, and the connectors after them. The canvas places a node after the one that leads to it.
2. The label says the main point in one sentence: "The office reaches the service network over a VPN with two tunnels".
3. Show at most about 20 nodes. Split a larger diagram, or leave out what its label does not need.
4. An organization runs down. A system and a process run across.
5. For a process with one main path, set \`align="start"\` and write the main path first.
6. With \`lanes\` every node lies in a group. Lanes are in the order in which the work first passes them.
7. A diagram with more than one kind of shape, line or color has a [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs).

## Accessibility

- 1.1.1 Non-text content: the nodes are text, and each connector is one sentence, such as "Shop to Orders". The label sums the diagram up.
- 1.3.2 Meaningful sequence: a screen reader reads the content in its order in the page, not by its place in the drawing.
- 1.4.10 Reflow: a diagram needs two dimensions, so it scrolls sideways in its own area and the page does not.
- 2.1.1 Keyboard: the area takes the focus when it scrolls, so the arrow keys move it.
- ARIA pattern: none.

## Related items

- [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs), [\`diagram-group\`](?path=/docs/components-diagram-diagram-group--docs), [\`connector\`](?path=/docs/components-diagram-connector--docs): the content of a canvas.
- [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs): explains the shapes, the lines and the colors.
- [\`drawing-title-block\`](?path=/docs/components-diagram-drawing-title-block--docs): the project, the status and the date of a drawing.`,components:{"cf-diagram-canvas":{attributes:{align:`align`,direction:`direction`,label:`label`,lanes:`lanes`},defaults:{align:`center`,direction:`across`,label:``,lanes:!1}}},events:[]}}},v={name:`A network with sites and links`,args:{align:`center`,direction:`across`,label:`The office reaches the service network over a VPN with two tunnels.`,lanes:!1,innerHTML:`<cf-diagram-group label="Office, Denver" border="dashed">
  <cf-diagram-node
    id="net-users"
    shape="stack"
    label="Staff"
    detail="10.10.0.0/16"
    icon="users"
  ></cf-diagram-node>
  <cf-diagram-node
    id="net-router"
    label="Core router"
    detail="2 uplinks"
    icon="wifi"
    color="1"
  ></cf-diagram-node>
</cf-diagram-group>
<cf-diagram-group
  label="Service network"
  detail="Region us-central"
  border="dashed"
>
  <cf-diagram-node
    id="net-gateway"
    label="VPN gateway"
    icon="shield"
    color="5"
    status="success"
    status-text="Healthy"
  ></cf-diagram-node>
  <cf-diagram-group label="Project: patient portal" color="7">
    <cf-diagram-node
      id="net-app"
      label="Portal"
      detail="10.20.16.0/24"
      icon="server"
    ></cf-diagram-node>
    <cf-diagram-node id="net-data" shape="cylinder" label="Records"></cf-diagram-node>
  </cf-diagram-group>
</cf-diagram-group>
<cf-connector from="net-users" to="net-router"></cf-connector>
<cf-connector
  from="net-router"
  to="net-gateway"
  arrows="both"
  label="VPN, 3 Gbps"
></cf-connector>
<cf-connector from="net-gateway" to="net-app" arrows="both"></cf-connector>
<cf-connector from="net-app" to="net-data" arrows="both"></cf-connector>`},parameters:{confection:{tag:`cf-diagram-canvas`}}},y={name:`An organization, from the top down`,args:{align:`center`,direction:`down`,label:`The head of support leads three teams. The first has two roles, and one of them is open.`,lanes:!1,innerHTML:`<cf-diagram-node id="org-head" label="Head of support" icon="person" color="1"></cf-diagram-node>
<cf-diagram-node id="org-first" label="Service desk" detail="8 people"></cf-diagram-node>
<cf-diagram-node id="org-field" label="Field support" detail="5 people"></cf-diagram-node>
<cf-diagram-node id="org-tools" label="Tools" detail="3 people"></cf-diagram-node>
<cf-diagram-node id="org-night" label="Night shift lead"></cf-diagram-node>
<cf-diagram-node
  id="org-open"
  label="Day shift lead"
  emphasis="quiet"
  badge="Open"
></cf-diagram-node>
<cf-connector from="org-head" to="org-first" arrows="none"></cf-connector>
<cf-connector from="org-head" to="org-field" arrows="none"></cf-connector>
<cf-connector from="org-head" to="org-tools" arrows="none"></cf-connector>
<cf-connector from="org-first" to="org-night" arrows="none"></cf-connector>
<cf-connector from="org-first" to="org-open" arrows="none"></cf-connector>`},parameters:{confection:{tag:`cf-diagram-canvas`}}},b={name:`A process in lanes, one for each team`,args:{align:`center`,direction:`across`,label:`A customer asks for a refund, support checks it, and finance pays it.`,lanes:!0,innerHTML:`<cf-diagram-group label="Customer">
  <cf-diagram-node id="lane-ask" shape="pill" label="Ask for a refund"></cf-diagram-node>
  <cf-diagram-node
    id="lane-end"
    shape="pill"
    emphasis="strong"
    label="Money arrives"
  ></cf-diagram-node>
</cf-diagram-group>
<cf-diagram-group label="Support">
  <cf-diagram-node id="lane-read" label="Read the request"></cf-diagram-node>
  <cf-diagram-node id="lane-check" shape="diamond" label="Within 30 days?"></cf-diagram-node>
  <cf-diagram-node id="lane-no" label="Explain why not"></cf-diagram-node>
</cf-diagram-group>
<cf-diagram-group label="Finance">
  <cf-diagram-node id="lane-pay" label="Send the money"></cf-diagram-node>
</cf-diagram-group>
<cf-connector from="lane-ask" to="lane-read"></cf-connector>
<cf-connector from="lane-read" to="lane-check"></cf-connector>
<cf-connector from="lane-check" to="lane-no" label="No"></cf-connector>
<cf-connector from="lane-check" to="lane-pay" label="Yes"></cf-connector>
<cf-connector from="lane-pay" to="lane-end"></cf-connector>`},parameters:{confection:{tag:`cf-diagram-canvas`}}},x=[`Sample1`,`Sample2`,`Sample3`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "A network with sites and links",
  "args": {
    "align": "center",
    "direction": "across",
    "label": "The office reaches the service network over a VPN with two tunnels.",
    "lanes": false,
    "innerHTML": "<cf-diagram-group label=\\"Office, Denver\\" border=\\"dashed\\">\\n  <cf-diagram-node\\n    id=\\"net-users\\"\\n    shape=\\"stack\\"\\n    label=\\"Staff\\"\\n    detail=\\"10.10.0.0/16\\"\\n    icon=\\"users\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"net-router\\"\\n    label=\\"Core router\\"\\n    detail=\\"2 uplinks\\"\\n    icon=\\"wifi\\"\\n    color=\\"1\\"\\n  ></cf-diagram-node>\\n</cf-diagram-group>\\n<cf-diagram-group\\n  label=\\"Service network\\"\\n  detail=\\"Region us-central\\"\\n  border=\\"dashed\\"\\n>\\n  <cf-diagram-node\\n    id=\\"net-gateway\\"\\n    label=\\"VPN gateway\\"\\n    icon=\\"shield\\"\\n    color=\\"5\\"\\n    status=\\"success\\"\\n    status-text=\\"Healthy\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-group label=\\"Project: patient portal\\" color=\\"7\\">\\n    <cf-diagram-node\\n      id=\\"net-app\\"\\n      label=\\"Portal\\"\\n      detail=\\"10.20.16.0/24\\"\\n      icon=\\"server\\"\\n    ></cf-diagram-node>\\n    <cf-diagram-node id=\\"net-data\\" shape=\\"cylinder\\" label=\\"Records\\"></cf-diagram-node>\\n  </cf-diagram-group>\\n</cf-diagram-group>\\n<cf-connector from=\\"net-users\\" to=\\"net-router\\"></cf-connector>\\n<cf-connector\\n  from=\\"net-router\\"\\n  to=\\"net-gateway\\"\\n  arrows=\\"both\\"\\n  label=\\"VPN, 3 Gbps\\"\\n></cf-connector>\\n<cf-connector from=\\"net-gateway\\" to=\\"net-app\\" arrows=\\"both\\"></cf-connector>\\n<cf-connector from=\\"net-app\\" to=\\"net-data\\" arrows=\\"both\\"></cf-connector>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-canvas"
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "An organization, from the top down",
  "args": {
    "align": "center",
    "direction": "down",
    "label": "The head of support leads three teams. The first has two roles, and one of them is open.",
    "lanes": false,
    "innerHTML": "<cf-diagram-node id=\\"org-head\\" label=\\"Head of support\\" icon=\\"person\\" color=\\"1\\"></cf-diagram-node>\\n<cf-diagram-node id=\\"org-first\\" label=\\"Service desk\\" detail=\\"8 people\\"></cf-diagram-node>\\n<cf-diagram-node id=\\"org-field\\" label=\\"Field support\\" detail=\\"5 people\\"></cf-diagram-node>\\n<cf-diagram-node id=\\"org-tools\\" label=\\"Tools\\" detail=\\"3 people\\"></cf-diagram-node>\\n<cf-diagram-node id=\\"org-night\\" label=\\"Night shift lead\\"></cf-diagram-node>\\n<cf-diagram-node\\n  id=\\"org-open\\"\\n  label=\\"Day shift lead\\"\\n  emphasis=\\"quiet\\"\\n  badge=\\"Open\\"\\n></cf-diagram-node>\\n<cf-connector from=\\"org-head\\" to=\\"org-first\\" arrows=\\"none\\"></cf-connector>\\n<cf-connector from=\\"org-head\\" to=\\"org-field\\" arrows=\\"none\\"></cf-connector>\\n<cf-connector from=\\"org-head\\" to=\\"org-tools\\" arrows=\\"none\\"></cf-connector>\\n<cf-connector from=\\"org-first\\" to=\\"org-night\\" arrows=\\"none\\"></cf-connector>\\n<cf-connector from=\\"org-first\\" to=\\"org-open\\" arrows=\\"none\\"></cf-connector>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-canvas"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "A process in lanes, one for each team",
  "args": {
    "align": "center",
    "direction": "across",
    "label": "A customer asks for a refund, support checks it, and finance pays it.",
    "lanes": true,
    "innerHTML": "<cf-diagram-group label=\\"Customer\\">\\n  <cf-diagram-node id=\\"lane-ask\\" shape=\\"pill\\" label=\\"Ask for a refund\\"></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"lane-end\\"\\n    shape=\\"pill\\"\\n    emphasis=\\"strong\\"\\n    label=\\"Money arrives\\"\\n  ></cf-diagram-node>\\n</cf-diagram-group>\\n<cf-diagram-group label=\\"Support\\">\\n  <cf-diagram-node id=\\"lane-read\\" label=\\"Read the request\\"></cf-diagram-node>\\n  <cf-diagram-node id=\\"lane-check\\" shape=\\"diamond\\" label=\\"Within 30 days?\\"></cf-diagram-node>\\n  <cf-diagram-node id=\\"lane-no\\" label=\\"Explain why not\\"></cf-diagram-node>\\n</cf-diagram-group>\\n<cf-diagram-group label=\\"Finance\\">\\n  <cf-diagram-node id=\\"lane-pay\\" label=\\"Send the money\\"></cf-diagram-node>\\n</cf-diagram-group>\\n<cf-connector from=\\"lane-ask\\" to=\\"lane-read\\"></cf-connector>\\n<cf-connector from=\\"lane-read\\" to=\\"lane-check\\"></cf-connector>\\n<cf-connector from=\\"lane-check\\" to=\\"lane-no\\" label=\\"No\\"></cf-connector>\\n<cf-connector from=\\"lane-check\\" to=\\"lane-pay\\" label=\\"Yes\\"></cf-connector>\\n<cf-connector from=\\"lane-pay\\" to=\\"lane-end\\"></cf-connector>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-canvas"
    }
  }
}`,...b.parameters?.docs?.source}}}})))()}var ne=t({Sample1:()=>w,Sample2:()=>T,Sample3:()=>E,__namedExportsOrder:()=>D,default:()=>C}),C,w,T,E,D;function O(){return(O=e((()=>{n(),C={render:r,title:`Components/Diagram/Diagram group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},border:{control:`select`,options:[`solid`,`dashed`],name:`border`,description:`The border: solid with a light surface, or dashed with none, such as for a zone of trust.`,table:{category:`Settings`,type:{summary:`'solid' | 'dashed'`},defaultValue:{summary:`"solid"`}}},color:{control:`number`,name:`color`,description:`The color: 0 for neutral, or 1 to 8 for a chart color of the brand.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},detail:{control:`text`,name:`detail`,description:`A second line, such as the owner.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The name of the group.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-diagram-group slot ":{name:`default`,description:`The nodes and the groups in it.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A diagram group is a frame with a name around the nodes that belong together: a place, a network, a project, a team. A group can lie in a group. In a [`diagram-canvas`](?path=/docs/components-diagram-diagram-canvas--docs) with `lanes` each group is one lane. Put the connectors beside the groups, in the canvas, also those between two nodes of one group.\n\n`<cf-diagram-group>`"}},confection:{guidance:`## When to use

- Frame the nodes of a diagram that belong together: a place, a network, a project, a team.
- Show one lane of a process, in a [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs) with \`lanes\`.

## When not to use

- Content of a page that belongs together: use [\`card\`](?path=/docs/components-cards-card--docs) or \`section\`.
- One system with a name and a detail: use [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs).

## Content rules

1. The label names the kind and the thing where both help: "Project: patient portal". A lane has the name of a team or a role, never of a person.
2. The detail names the owner or the place.
3. A dashed border is for a zone, such as a network or a company. A solid border is for a thing with content, such as a project.
4. Groups lie in each other at most 3 levels deep.
5. Give each color one meaning in the whole diagram.

## Accessibility

- 1.3.1 Info and relationships: the frame is a group with the name of its label, so a screen reader says where the nodes belong.
- 1.4.1 Use of color: the label and the border carry the meaning. Color never carries it alone.
- 1.4.3 Contrast (minimum): the label and the detail meet 4.5:1 on every fill in both modes.
- 1.4.11 Non-text contrast: the border meets 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- ARIA pattern: none.

## Related items

- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): places the groups and the nodes.
- [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs): one thing in a group.`,components:{"cf-diagram-group":{attributes:{border:`border`,color:`color`,detail:`detail`,label:`label`},defaults:{border:`solid`,color:0,detail:``,label:``}}},events:[]}}},w={name:`One group with its color`,args:{border:`solid`,color:2,detail:`One service`,label:`Orders team`,innerHTML:`<cf-diagram-node label="Orders" icon="server"></cf-diagram-node>`},parameters:{confection:{tag:`cf-diagram-group`}}},T={name:`A zone around a project`,args:{innerHTML:`<cf-diagram-canvas label="Two services in one project, inside the zone of the company">
  <cf-diagram-group
    label="Company network"
    detail="Run by the platform team"
    border="dashed"
  >
    <cf-diagram-node id="zone-gateway" label="Gateway" icon="shield"></cf-diagram-node>
    <cf-diagram-group label="Project: booking" color="5">
      <cf-diagram-node id="zone-app" label="Booking service"></cf-diagram-node>
      <cf-diagram-node id="zone-data" shape="cylinder" label="Bookings"></cf-diagram-node>
    </cf-diagram-group>
  </cf-diagram-group>
  <cf-connector from="zone-gateway" to="zone-app"></cf-connector>
  <cf-connector from="zone-app" to="zone-data" arrows="both"></cf-connector>
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},E={name:`Two groups that a connector joins as a whole`,args:{innerHTML:`<cf-diagram-canvas label="The old data center is copied to the new one">
  <cf-diagram-group id="move-old" label="Old data center" color="4">
    <cf-diagram-node label="Files" shape="cylinder"></cf-diagram-node>
    <cf-diagram-node label="Mail" icon="mail"></cf-diagram-node>
  </cf-diagram-group>
  <cf-diagram-group id="move-new" label="New data center" color="8">
    <cf-diagram-node label="Files" shape="cylinder"></cf-diagram-node>
    <cf-diagram-node label="Mail" icon="mail"></cf-diagram-node>
  </cf-diagram-group>
  <cf-connector
    from="move-old"
    to="move-new"
    label="Copied every night"
    line="dashed"
  ></cf-connector>
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},D=[`Sample1`,`Sample2`,`Sample3`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "One group with its color",
  "args": {
    "border": "solid",
    "color": 2,
    "detail": "One service",
    "label": "Orders team",
    "innerHTML": "<cf-diagram-node label=\\"Orders\\" icon=\\"server\\"></cf-diagram-node>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-group"
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "A zone around a project",
  "args": {
    "innerHTML": "<cf-diagram-canvas label=\\"Two services in one project, inside the zone of the company\\">\\n  <cf-diagram-group\\n    label=\\"Company network\\"\\n    detail=\\"Run by the platform team\\"\\n    border=\\"dashed\\"\\n  >\\n    <cf-diagram-node id=\\"zone-gateway\\" label=\\"Gateway\\" icon=\\"shield\\"></cf-diagram-node>\\n    <cf-diagram-group label=\\"Project: booking\\" color=\\"5\\">\\n      <cf-diagram-node id=\\"zone-app\\" label=\\"Booking service\\"></cf-diagram-node>\\n      <cf-diagram-node id=\\"zone-data\\" shape=\\"cylinder\\" label=\\"Bookings\\"></cf-diagram-node>\\n    </cf-diagram-group>\\n  </cf-diagram-group>\\n  <cf-connector from=\\"zone-gateway\\" to=\\"zone-app\\"></cf-connector>\\n  <cf-connector from=\\"zone-app\\" to=\\"zone-data\\" arrows=\\"both\\"></cf-connector>\\n</cf-diagram-canvas>"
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
  "name": "Two groups that a connector joins as a whole",
  "args": {
    "innerHTML": "<cf-diagram-canvas label=\\"The old data center is copied to the new one\\">\\n  <cf-diagram-group id=\\"move-old\\" label=\\"Old data center\\" color=\\"4\\">\\n    <cf-diagram-node label=\\"Files\\" shape=\\"cylinder\\"></cf-diagram-node>\\n    <cf-diagram-node label=\\"Mail\\" icon=\\"mail\\"></cf-diagram-node>\\n  </cf-diagram-group>\\n  <cf-diagram-group id=\\"move-new\\" label=\\"New data center\\" color=\\"8\\">\\n    <cf-diagram-node label=\\"Files\\" shape=\\"cylinder\\"></cf-diagram-node>\\n    <cf-diagram-node label=\\"Mail\\" icon=\\"mail\\"></cf-diagram-node>\\n  </cf-diagram-group>\\n  <cf-connector\\n    from=\\"move-old\\"\\n    to=\\"move-new\\"\\n    label=\\"Copied every night\\"\\n    line=\\"dashed\\"\\n  ></cf-connector>\\n</cf-diagram-canvas>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...E.parameters?.docs?.source}}}})))()}var k=t({Sample1:()=>j,Sample2:()=>M,Sample3:()=>N,__namedExportsOrder:()=>P,default:()=>A}),A,j,M,N,P;function F(){return(F=e((()=>{n(),A={render:r,title:`Components/Diagram/Diagram legend`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A diagram legend is a key that shows each node kind, connector kind, boundary, and marker that a diagram uses, with the same symbol as the diagram.

\`.cf-diagram-legend\``}},confection:{guidance:`## When to use

- Every diagram: a diagram with one node kind and one connector kind still has a legend.

## When not to use

- The colors of a chart: use [\`legend\`](?path=/docs/components-data-display-legend--docs).
- The steps of a flow: use a numbered list.

## Content rules

1. List every node kind, connector kind, boundary, marker, and meaningful color that the diagram uses, and nothing else.
2. A label states the meaning in 1 to 5 words: "Data flow", "Event or trigger".
3. The symbols are drawn with the classes of the diagram items, so they cannot differ from the diagram.
4. Order the groups: nodes, connectors, boundaries, markers.

## Accessibility

- 1.1.1 Non-text content: the drawing has \`role="img"\` and an \`aria-label\` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes. Node borders use [\`color.border.default\`](?path=/story/tokens-colors--all); the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: each group is a list with an \`aria-label\`. The symbol has \`aria-hidden="true"\` and the label states the meaning in text.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- [\`legend\`](?path=/docs/components-data-display-legend--docs): the key of a chart.
- [\`drawing-title-block\`](?path=/docs/components-diagram-drawing-title-block--docs): placed next to the legend on a sheet.`,components:{},events:[]}}},j={name:`Nodes, connectors, boundaries`,args:{innerHTML:`<div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
  <div class="cf-diagram-legend__group">
    <p class="cf-diagram-legend__title">Nodes</p>
    <ul class="cf-diagram-legend__list" role="list" aria-label="Nodes">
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
        <span class="cf-diagram-legend__label">External system</span>
      </li>
    </ul>
  </div>
  <div class="cf-diagram-legend__group">
    <p class="cf-diagram-legend__title">Connectors</p>
    <ul class="cf-diagram-legend__list" role="list" aria-label="Connectors">
      <li class="cf-diagram-legend__item">
        <svg
          class="cf-diagram-legend__symbol"
          viewBox="0 0 52 26"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <marker
              id="dl1-flow-flow"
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
              marker-end="url(#dl1-flow-flow)"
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
              id="dl1-event-event"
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
          <g class="cf-connector cf-connector--dashed">
            <path
              class="cf-connector__line"
              d="M2 13 L48 13"
              marker-end="url(#dl1-event-event)"
            ></path>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Event or trigger</span>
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
              id="dl1-dependency-dep"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path class="cf-connector__arrowhead" d="M1 1L9 5L1 9"></path>
            </marker>
          </defs>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M2 13 L48 13"
              marker-end="url(#dl1-dependency-dep)"
            ></path>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Dependency</span>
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
              id="dl1-bidirectional-bidir"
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
              marker-start="url(#dl1-bidirectional-bidir)"
              marker-end="url(#dl1-bidirectional-bidir)"
            ></path>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Two-way flow</span>
      </li>
    </ul>
  </div>
  <div class="cf-diagram-legend__group">
    <p class="cf-diagram-legend__title">Boundaries</p>
    <ul class="cf-diagram-legend__list" role="list" aria-label="Boundaries">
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
        <span class="cf-diagram-legend__label">Corporate environment</span>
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
            <rect
              class="cf-nested-container__frame"
              x="2"
              y="3"
              width="48"
              height="20"
            ></rect>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Folder or project</span>
      </li>
    </ul>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},M={name:`Stacked with markers`,args:{innerHTML:`<div
  class="cf-diagram-legend cf-diagram-legend--stacked"
  role="group"
  aria-label="Diagram legend"
>
  <div class="cf-diagram-legend__group">
    <p class="cf-diagram-legend__title">Nodes</p>
    <ul class="cf-diagram-legend__list" role="list" aria-label="Nodes">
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
        <span class="cf-diagram-legend__label">External system</span>
      </li>
    </ul>
  </div>
  <div class="cf-diagram-legend__group">
    <p class="cf-diagram-legend__title">Connectors</p>
    <ul class="cf-diagram-legend__list" role="list" aria-label="Connectors">
      <li class="cf-diagram-legend__item">
        <svg
          class="cf-diagram-legend__symbol"
          viewBox="0 0 52 26"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <marker
              id="dl2-flow-flow"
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
              marker-end="url(#dl2-flow-flow)"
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
              id="dl2-event-event"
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
          <g class="cf-connector cf-connector--dashed">
            <path
              class="cf-connector__line"
              d="M2 13 L48 13"
              marker-end="url(#dl2-event-event)"
            ></path>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Event or trigger</span>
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
              id="dl2-dependency-dep"
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path class="cf-connector__arrowhead" d="M1 1L9 5L1 9"></path>
            </marker>
          </defs>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M2 13 L48 13"
              marker-end="url(#dl2-dependency-dep)"
            ></path>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Dependency</span>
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
              id="dl2-bidirectional-bidir"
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
              marker-start="url(#dl2-bidirectional-bidir)"
              marker-end="url(#dl2-bidirectional-bidir)"
            ></path>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Two-way flow</span>
      </li>
    </ul>
  </div>
  <div class="cf-diagram-legend__group">
    <p class="cf-diagram-legend__title">Boundaries</p>
    <ul class="cf-diagram-legend__list" role="list" aria-label="Boundaries">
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
        <span class="cf-diagram-legend__label">Corporate environment</span>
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
            <rect
              class="cf-nested-container__frame"
              x="2"
              y="3"
              width="48"
              height="20"
            ></rect>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Folder or project</span>
      </li>
    </ul>
  </div>
  <div class="cf-diagram-legend__group">
    <p class="cf-diagram-legend__title">Markers</p>
    <ul class="cf-diagram-legend__list" role="list" aria-label="Markers">
      <li class="cf-diagram-legend__item">
        <svg
          class="cf-diagram-legend__symbol"
          viewBox="0 0 52 26"
          aria-hidden="true"
          focusable="false"
        >
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="26" cy="13" r="10"></circle>
            <text class="cf-connector__step-number" x="26" y="13">1</text>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Step number</span>
      </li>
      <li class="cf-diagram-legend__item">
        <svg
          class="cf-diagram-legend__symbol"
          viewBox="0 0 52 26"
          aria-hidden="true"
          focusable="false"
        >
          <g class="cf-annotation-note">
            <path class="cf-annotation-note__shape" d="M10 3H34L42 11V23H10Z"></path>
            <path class="cf-annotation-note__fold" d="M34 3V11H42Z"></path>
          </g>
        </svg>
        <span class="cf-diagram-legend__label">Note</span>
      </li>
    </ul>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},N={name:`Two columns of symbols`,args:{innerHTML:`<div style="max-inline-size: 36rem">
  <div
    class="cf-diagram-legend cf-diagram-legend--stacked"
    role="group"
    aria-label="Diagram legend"
  >
    <div class="cf-diagram-legend__group">
      <p class="cf-diagram-legend__title">Nodes</p>
      <ul
        class="cf-diagram-legend__list cf-diagram-legend__list--columns"
        role="list"
        aria-label="Nodes"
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
          <span class="cf-diagram-legend__label">External system</span>
        </li>
      </ul>
    </div>
    <div class="cf-diagram-legend__group">
      <p class="cf-diagram-legend__title">Steps</p>
      <ul
        class="cf-diagram-legend__list cf-diagram-legend__list--columns"
        role="list"
        aria-label="Steps"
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
                style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
                x="2"
                y="4"
                width="48"
                height="18"
              ></rect>
            </g>
          </svg>
          <span class="cf-diagram-legend__label">Process step</span>
        </li>
        <li class="cf-diagram-legend__item">
          <svg
            class="cf-diagram-legend__symbol"
            viewBox="0 0 52 26"
            aria-hidden="true"
            focusable="false"
          >
            <g class="cf-connector">
              <polygon
                style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
                points="26,1 44,13 26,25 8,13"
              ></polygon>
            </g>
          </svg>
          <span class="cf-diagram-legend__label">Decision</span>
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
                d="M10 5 H42 A8 8 0 0 1 42 21 H10 A8 8 0 0 1 10 5 Z"
              ></path>
            </g>
          </svg>
          <span class="cf-diagram-legend__label">Start or end</span>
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
                d="M12 2H32L40 10V24H12Z"
              ></path>
              <path
                style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
                d="M32 2V10H40Z"
              ></path>
            </g>
          </svg>
          <span class="cf-diagram-legend__label">Document</span>
        </li>
      </ul>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},P=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Nodes, connectors, boundaries",
  "args": {
    "innerHTML": "<div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"4\\"\\n              width=\\"48\\"\\n              height=\\"18\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Service</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"2\\"\\n              width=\\"48\\"\\n              height=\\"22\\"\\n            ></rect>\\n            <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"4\\"\\n              width=\\"48\\"\\n              height=\\"18\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">External system</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Connectors\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl1-flow-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl1-flow-flow)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl1-event-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector cf-connector--dashed\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl1-event-event)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Event or trigger</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl1-dependency-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl1-dependency-dep)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Dependency</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl1-bidirectional-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M6 13 L46 13\\"\\n              marker-start=\\"url(#dl1-bidirectional-bidir)\\"\\n              marker-end=\\"url(#dl1-bidirectional-bidir)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Boundaries\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"2\\"\\n              y=\\"3\\"\\n              width=\\"48\\"\\n              height=\\"20\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Corporate environment</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"2\\"\\n              y=\\"3\\"\\n              width=\\"48\\"\\n              height=\\"20\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"2\\"\\n              y=\\"3\\"\\n              width=\\"48\\"\\n              height=\\"20\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Folder or project</span>\\n      </li>\\n    </ul>\\n  </div>\\n</div>"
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
  "name": "Stacked with markers",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-diagram-legend cf-diagram-legend--stacked\\"\\n  role=\\"group\\"\\n  aria-label=\\"Diagram legend\\"\\n>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"4\\"\\n              width=\\"48\\"\\n              height=\\"18\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Service</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"2\\"\\n              width=\\"48\\"\\n              height=\\"22\\"\\n            ></rect>\\n            <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"4\\"\\n              width=\\"48\\"\\n              height=\\"18\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">External system</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Connectors\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl2-flow-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl2-flow-flow)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl2-event-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector cf-connector--dashed\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl2-event-event)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Event or trigger</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl2-dependency-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl2-dependency-dep)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Dependency</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl2-bidirectional-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M6 13 L46 13\\"\\n              marker-start=\\"url(#dl2-bidirectional-bidir)\\"\\n              marker-end=\\"url(#dl2-bidirectional-bidir)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Boundaries\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"2\\"\\n              y=\\"3\\"\\n              width=\\"48\\"\\n              height=\\"20\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Corporate environment</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); stroke-dasharray: 6 4\\"\\n              x=\\"2\\"\\n              y=\\"3\\"\\n              width=\\"48\\"\\n              height=\\"20\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"2\\"\\n              y=\\"3\\"\\n              width=\\"48\\"\\n              height=\\"20\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Folder or project</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Markers</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Markers\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"26\\" cy=\\"13\\" r=\\"10\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"26\\" y=\\"13\\">1</text>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Step number</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-annotation-note\\">\\n            <path class=\\"cf-annotation-note__shape\\" d=\\"M10 3H34L42 11V23H10Z\\"></path>\\n            <path class=\\"cf-annotation-note__fold\\" d=\\"M34 3V11H42Z\\"></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Note</span>\\n      </li>\\n    </ul>\\n  </div>\\n</div>"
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
  "name": "Two columns of symbols",
  "args": {
    "innerHTML": "<div style=\\"max-inline-size: 36rem\\">\\n  <div\\n    class=\\"cf-diagram-legend cf-diagram-legend--stacked\\"\\n    role=\\"group\\"\\n    aria-label=\\"Diagram legend\\"\\n  >\\n    <div class=\\"cf-diagram-legend__group\\">\\n      <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n      <ul\\n        class=\\"cf-diagram-legend__list cf-diagram-legend__list--columns\\"\\n        role=\\"list\\"\\n        aria-label=\\"Nodes\\"\\n      >\\n        <li class=\\"cf-diagram-legend__item\\">\\n          <svg\\n            class=\\"cf-diagram-legend__symbol\\"\\n            viewBox=\\"0 0 52 26\\"\\n            aria-hidden=\\"true\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-connector\\">\\n              <rect\\n                style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                x=\\"2\\"\\n                y=\\"4\\"\\n                width=\\"48\\"\\n                height=\\"18\\"\\n              ></rect>\\n            </g>\\n          </svg>\\n          <span class=\\"cf-diagram-legend__label\\">Service</span>\\n        </li>\\n        <li class=\\"cf-diagram-legend__item\\">\\n          <svg\\n            class=\\"cf-diagram-legend__symbol\\"\\n            viewBox=\\"0 0 52 26\\"\\n            aria-hidden=\\"true\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-connector\\">\\n              <rect\\n                style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                x=\\"2\\"\\n                y=\\"2\\"\\n                width=\\"48\\"\\n                height=\\"22\\"\\n              ></rect>\\n              <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n                <svg\\n                  color=\\"var(--cf-color-text-secondary)\\"\\n                  viewBox=\\"0 0 24 24\\"\\n                  fill=\\"none\\"\\n                  stroke=\\"currentColor\\"\\n                  style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                  role=\\"presentation\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                  <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n                </svg>\\n              </svg>\\n            </g>\\n          </svg>\\n          <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n        </li>\\n        <li class=\\"cf-diagram-legend__item\\">\\n          <svg\\n            class=\\"cf-diagram-legend__symbol\\"\\n            viewBox=\\"0 0 52 26\\"\\n            aria-hidden=\\"true\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-connector\\">\\n              <path\\n                style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n              ></path>\\n              <path\\n                style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n              ></path>\\n            </g>\\n          </svg>\\n          <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n        </li>\\n        <li class=\\"cf-diagram-legend__item\\">\\n          <svg\\n            class=\\"cf-diagram-legend__symbol\\"\\n            viewBox=\\"0 0 52 26\\"\\n            aria-hidden=\\"true\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-connector\\">\\n              <rect\\n                style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                x=\\"2\\"\\n                y=\\"4\\"\\n                width=\\"48\\"\\n                height=\\"18\\"\\n              ></rect>\\n            </g>\\n          </svg>\\n          <span class=\\"cf-diagram-legend__label\\">External system</span>\\n        </li>\\n      </ul>\\n    </div>\\n    <div class=\\"cf-diagram-legend__group\\">\\n      <p class=\\"cf-diagram-legend__title\\">Steps</p>\\n      <ul\\n        class=\\"cf-diagram-legend__list cf-diagram-legend__list--columns\\"\\n        role=\\"list\\"\\n        aria-label=\\"Steps\\"\\n      >\\n        <li class=\\"cf-diagram-legend__item\\">\\n          <svg\\n            class=\\"cf-diagram-legend__symbol\\"\\n            viewBox=\\"0 0 52 26\\"\\n            aria-hidden=\\"true\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-connector\\">\\n              <rect\\n                style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n                x=\\"2\\"\\n                y=\\"4\\"\\n                width=\\"48\\"\\n                height=\\"18\\"\\n              ></rect>\\n            </g>\\n          </svg>\\n          <span class=\\"cf-diagram-legend__label\\">Process step</span>\\n        </li>\\n        <li class=\\"cf-diagram-legend__item\\">\\n          <svg\\n            class=\\"cf-diagram-legend__symbol\\"\\n            viewBox=\\"0 0 52 26\\"\\n            aria-hidden=\\"true\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-connector\\">\\n              <polygon\\n                style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                points=\\"26,1 44,13 26,25 8,13\\"\\n              ></polygon>\\n            </g>\\n          </svg>\\n          <span class=\\"cf-diagram-legend__label\\">Decision</span>\\n        </li>\\n        <li class=\\"cf-diagram-legend__item\\">\\n          <svg\\n            class=\\"cf-diagram-legend__symbol\\"\\n            viewBox=\\"0 0 52 26\\"\\n            aria-hidden=\\"true\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-connector\\">\\n              <path\\n                style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                d=\\"M10 5 H42 A8 8 0 0 1 42 21 H10 A8 8 0 0 1 10 5 Z\\"\\n              ></path>\\n            </g>\\n          </svg>\\n          <span class=\\"cf-diagram-legend__label\\">Start or end</span>\\n        </li>\\n        <li class=\\"cf-diagram-legend__item\\">\\n          <svg\\n            class=\\"cf-diagram-legend__symbol\\"\\n            viewBox=\\"0 0 52 26\\"\\n            aria-hidden=\\"true\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-connector\\">\\n              <path\\n                style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                d=\\"M12 2H32L40 10V24H12Z\\"\\n              ></path>\\n              <path\\n                style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                d=\\"M32 2V10H40Z\\"\\n              ></path>\\n            </g>\\n          </svg>\\n          <span class=\\"cf-diagram-legend__label\\">Document</span>\\n        </li>\\n      </ul>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...N.parameters?.docs?.source}}}})))()}var re=t({Sample1:()=>L,Sample2:()=>R,Sample3:()=>z,__namedExportsOrder:()=>B,default:()=>I}),I,L,R,z,B;function V(){return(V=e((()=>{n(),I={render:r,title:`Components/Diagram/Diagram node`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},badge:{control:`text`,name:`badge`,description:`A small label on the top edge, such as "New".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},color:{control:`number`,name:`color`,description:`The color: 0 for neutral, or 1 to 8 for a chart color of the brand.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},detail:{control:`text`,name:`detail`,description:`A second line, such as the product or the owner.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},emphasis:{control:`select`,options:[`none`,`strong`,`quiet`],name:`emphasis`,description:`How much the node stands out: strong has a thick border, and quiet a gray surface, such as for a system of somebody else.`,table:{category:`Settings`,type:{summary:`'none' | 'strong' | 'quiet'`},defaultValue:{summary:`"none"`}}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The icon before the text.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`}}},label:{control:`text`,name:`label`,description:`The name of the thing.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},retired:{control:`boolean`,name:`retired`,description:'Marks a thing that is no longer in use. Its badge says "Retired" unless `badge` says more.',table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},shape:{control:`select`,options:[`box`,`pill`,`diamond`,`cylinder`,`tube`,`document`,`stack`],name:`shape`,description:`The shape: a box for a system or a step, a pill for a start or an end, a diamond for a decision, a cylinder for stored data, a tube for a queue, a document for a file, a stack for several of the same.`,table:{category:`Settings`,type:{summary:`'box' | 'pill' | 'diamond' | 'cylinder' | 'tube' | 'document' | 'stack'`},defaultValue:{summary:`"box"`}}},status:{control:`select`,options:[`neutral`,`success`,`warning`,`error`,`info`],name:`status`,description:"The meaning of the status. It shows with `status-text`.",table:{category:`Settings`,type:{summary:`StatusTone`,detail:`export type StatusTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';`},defaultValue:{summary:`"neutral"`}}},statusText:{control:`text`,name:`statusText`,description:`The status in a word or two.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-diagram-node slot icon":{name:`icon`,description:`A logo or a picture in place of the icon.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A diagram node is one thing in a drawing: a system, a step, a decision, a person, a document or a store of data. The shape, the icon and the color say what kind it is, and the label names it. It grows with its text. Give it an `id` and join it to others with `connector`.\n\n`<cf-diagram-node>`"}},confection:{guidance:`## When to use

- Show one thing in a diagram: a system, a step, a decision, a person, a document or a store of data.
- Join it to others with [\`connector\`](?path=/docs/components-diagram-connector--docs).

## When not to use

- The item needs a paragraph, a list or a button: use [\`card\`](?path=/docs/components-cards-card--docs). A connector joins cards too.
- A zone around several things: use [\`diagram-group\`](?path=/docs/components-diagram-diagram-group--docs).
- A note about the drawing: use [\`annotation-note\`](?path=/docs/components-diagram-annotation-note--docs).

## Content rules

1. The shape says the kind. Use the same shape for the same kind in the whole drawing.

| Kind                                | Setting                                              |
| ----------------------------------- | ---------------------------------------------------- |
| A system, a service or a step       | \`shape="box"\`                                        |
| The start or the end of a flow      | \`shape="pill"\`, with \`emphasis="strong"\` for the end |
| A decision                          | \`shape="diamond"\`                                    |
| A database or other stored data     | \`shape="cylinder"\`                                   |
| A queue or a channel of messages    | \`shape="tube"\`                                       |
| A document or a file                | \`shape="document"\`                                   |
| A person                            | \`shape="box"\` with \`icon="person"\`                   |
| Several of the same, such as a team | \`shape="stack"\`                                      |
| A system that somebody else runs    | \`emphasis="quiet"\` with \`icon="external"\`            |

2. The label of a system is a name: "Booking service". The label of a step starts with a verb: "Pack the order". The label of a decision is a question: "In stock?".
3. The detail names the product, the owner or the kind, in 1 to 3 words.
4. The status is one word: "Healthy", "Slow". The badge is 1 or 2 words: "New", "Phase 2".
5. Give each color one meaning, such as one team, and say it in a [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs).
6. Put a logo in the \`icon\` slot. Hide it from assistive technology, because the label has the name.

## Accessibility

- 1.4.1 Use of color: the shape, the icon and the text carry the meaning. Color never carries it alone.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on every fill in both modes.
- 1.4.11 Non-text contrast: the border meets 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- 1.3.2 Meaningful sequence: a screen reader reads the nodes in their order in the page, so write them in the order of the flow.
- ARIA pattern: none. The node is text.

## Related items

- [\`connector\`](?path=/docs/components-diagram-connector--docs): joins two nodes.
- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): places the nodes by itself.
- [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs): explains the shapes and the colors of a drawing.`,components:{"cf-diagram-node":{attributes:{badge:`badge`,color:`color`,detail:`detail`,emphasis:`emphasis`,icon:`icon`,label:`label`,retired:`retired`,shape:`shape`,status:`status`,statusText:`status-text`},defaults:{badge:``,color:0,detail:``,emphasis:`none`,label:``,retired:!1,shape:`box`,status:`neutral`,statusText:``}}},events:[]}}},L={name:`Every shape`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(4, 1fr); min-inline-size: 44rem; gap: 2rem; padding: 1rem">
  <cf-diagram-node label="Booking service" detail="Takes orders" icon="server"></cf-diagram-node>
  <cf-diagram-node shape="pill" label="Order arrives"></cf-diagram-node>
  <cf-diagram-node shape="diamond" label="In stock?"></cf-diagram-node>
  <cf-diagram-node shape="cylinder" label="Orders" detail="Database"></cf-diagram-node>
  <cf-diagram-node shape="tube" label="New orders" detail="Queue"></cf-diagram-node>
  <cf-diagram-node shape="document" label="Invoice" detail="PDF"></cf-diagram-node>
  <cf-diagram-node shape="stack" label="Warehouse staff" icon="users"></cf-diagram-node>
  <cf-diagram-node label="Payment company" emphasis="quiet" icon="external"></cf-diagram-node>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},R={name:`A system in colors of the brand, with states`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(3, 1fr); min-inline-size: 44rem; gap: 4rem 5rem; padding: 1.5rem 1rem">
  <cf-diagram-node
    id="system-shop"
    label="Shop"
    detail="Website"
    icon="globe"
    color="1"
    status="success"
    status-text="Healthy"
  ></cf-diagram-node>
  <cf-diagram-node
    id="system-orders"
    label="Orders"
    detail="Service"
    icon="server"
    color="2"
    emphasis="strong"
    status="warning"
    status-text="Slow"
  ></cf-diagram-node>
  <cf-diagram-node
    id="system-data"
    shape="cylinder"
    label="Order data"
    color="5"
  ></cf-diagram-node>
  <cf-diagram-node
    id="system-pay"
    label="Coinwell"
    detail="Takes payments"
    emphasis="quiet"
    badge="New"
  >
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
        fill="var(--cf-color-dataviz-categorical-2)"
        fill-opacity="0.8"
      />
    </svg>
  </cf-diagram-node>
  <cf-diagram-node id="system-queue" shape="tube" label="Shipments" color="7"></cf-diagram-node>
  <cf-diagram-node id="system-old" label="Old warehouse" retired></cf-diagram-node>
  <cf-connector from="system-shop" to="system-orders" label="Order"></cf-connector>
  <cf-connector from="system-orders" to="system-data" arrows="both"></cf-connector>
  <cf-connector from="system-shop" to="system-pay"></cf-connector>
  <cf-connector from="system-orders" to="system-queue" line="dashed"></cf-connector>
  <cf-connector
    from="system-queue"
    to="system-old"
    arrows="none"
    state="closed"
  ></cf-connector>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},z={name:`A decision in a flow`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(4, 1fr); min-inline-size: 48rem; gap: 3rem 4rem; padding: 1rem">
  <cf-diagram-node id="flow-start" shape="pill" label="Order arrives"></cf-diagram-node>
  <cf-diagram-node id="flow-check" shape="diamond" label="In stock?"></cf-diagram-node>
  <cf-diagram-node id="flow-pack" label="Pack the order"></cf-diagram-node>
  <cf-diagram-node
    id="flow-end"
    shape="pill"
    emphasis="strong"
    label="Order sent"
  ></cf-diagram-node>
  <cf-diagram-node
    id="flow-buy"
    label="Order more stock"
    style="grid-column: 2"
  ></cf-diagram-node>
  <cf-connector from="flow-start" to="flow-check"></cf-connector>
  <cf-connector from="flow-check" to="flow-pack" label="Yes"></cf-connector>
  <cf-connector from="flow-pack" to="flow-end"></cf-connector>
  <cf-connector from="flow-check" to="flow-buy" label="No"></cf-connector>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},B=[`Sample1`,`Sample2`,`Sample3`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Every shape",
  "args": {
    "innerHTML": "<div style=\\"position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(4, 1fr); min-inline-size: 44rem; gap: 2rem; padding: 1rem\\">\\n  <cf-diagram-node label=\\"Booking service\\" detail=\\"Takes orders\\" icon=\\"server\\"></cf-diagram-node>\\n  <cf-diagram-node shape=\\"pill\\" label=\\"Order arrives\\"></cf-diagram-node>\\n  <cf-diagram-node shape=\\"diamond\\" label=\\"In stock?\\"></cf-diagram-node>\\n  <cf-diagram-node shape=\\"cylinder\\" label=\\"Orders\\" detail=\\"Database\\"></cf-diagram-node>\\n  <cf-diagram-node shape=\\"tube\\" label=\\"New orders\\" detail=\\"Queue\\"></cf-diagram-node>\\n  <cf-diagram-node shape=\\"document\\" label=\\"Invoice\\" detail=\\"PDF\\"></cf-diagram-node>\\n  <cf-diagram-node shape=\\"stack\\" label=\\"Warehouse staff\\" icon=\\"users\\"></cf-diagram-node>\\n  <cf-diagram-node label=\\"Payment company\\" emphasis=\\"quiet\\" icon=\\"external\\"></cf-diagram-node>\\n</div>"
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
  "name": "A system in colors of the brand, with states",
  "args": {
    "innerHTML": "<div style=\\"position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(3, 1fr); min-inline-size: 44rem; gap: 4rem 5rem; padding: 1.5rem 1rem\\">\\n  <cf-diagram-node\\n    id=\\"system-shop\\"\\n    label=\\"Shop\\"\\n    detail=\\"Website\\"\\n    icon=\\"globe\\"\\n    color=\\"1\\"\\n    status=\\"success\\"\\n    status-text=\\"Healthy\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"system-orders\\"\\n    label=\\"Orders\\"\\n    detail=\\"Service\\"\\n    icon=\\"server\\"\\n    color=\\"2\\"\\n    emphasis=\\"strong\\"\\n    status=\\"warning\\"\\n    status-text=\\"Slow\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"system-data\\"\\n    shape=\\"cylinder\\"\\n    label=\\"Order data\\"\\n    color=\\"5\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"system-pay\\"\\n    label=\\"Coinwell\\"\\n    detail=\\"Takes payments\\"\\n    emphasis=\\"quiet\\"\\n    badge=\\"New\\"\\n  >\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <circle\\n        cx=\\"9\\"\\n        cy=\\"12\\"\\n        r=\\"7\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-5)\\"\\n      />\\n      <circle\\n        cx=\\"16\\"\\n        cy=\\"12\\"\\n        r=\\"6\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-2)\\"\\n        fill-opacity=\\"0.8\\"\\n      />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node id=\\"system-queue\\" shape=\\"tube\\" label=\\"Shipments\\" color=\\"7\\"></cf-diagram-node>\\n  <cf-diagram-node id=\\"system-old\\" label=\\"Old warehouse\\" retired></cf-diagram-node>\\n  <cf-connector from=\\"system-shop\\" to=\\"system-orders\\" label=\\"Order\\"></cf-connector>\\n  <cf-connector from=\\"system-orders\\" to=\\"system-data\\" arrows=\\"both\\"></cf-connector>\\n  <cf-connector from=\\"system-shop\\" to=\\"system-pay\\"></cf-connector>\\n  <cf-connector from=\\"system-orders\\" to=\\"system-queue\\" line=\\"dashed\\"></cf-connector>\\n  <cf-connector\\n    from=\\"system-queue\\"\\n    to=\\"system-old\\"\\n    arrows=\\"none\\"\\n    state=\\"closed\\"\\n  ></cf-connector>\\n</div>"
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
  "name": "A decision in a flow",
  "args": {
    "innerHTML": "<div style=\\"position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(4, 1fr); min-inline-size: 48rem; gap: 3rem 4rem; padding: 1rem\\">\\n  <cf-diagram-node id=\\"flow-start\\" shape=\\"pill\\" label=\\"Order arrives\\"></cf-diagram-node>\\n  <cf-diagram-node id=\\"flow-check\\" shape=\\"diamond\\" label=\\"In stock?\\"></cf-diagram-node>\\n  <cf-diagram-node id=\\"flow-pack\\" label=\\"Pack the order\\"></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"flow-end\\"\\n    shape=\\"pill\\"\\n    emphasis=\\"strong\\"\\n    label=\\"Order sent\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"flow-buy\\"\\n    label=\\"Order more stock\\"\\n    style=\\"grid-column: 2\\"\\n  ></cf-diagram-node>\\n  <cf-connector from=\\"flow-start\\" to=\\"flow-check\\"></cf-connector>\\n  <cf-connector from=\\"flow-check\\" to=\\"flow-pack\\" label=\\"Yes\\"></cf-connector>\\n  <cf-connector from=\\"flow-pack\\" to=\\"flow-end\\"></cf-connector>\\n  <cf-connector from=\\"flow-check\\" to=\\"flow-buy\\" label=\\"No\\"></cf-connector>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...z.parameters?.docs?.source}}}})))()}var ie=t({Sample1:()=>U,Sample2:()=>W,Sample3:()=>G,__namedExportsOrder:()=>K,default:()=>H}),H,U,W,G,K;function q(){return(q=e((()=>{n(),H={render:r,title:`Components/Diagram/Drawing title block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A drawing title block is a block with the project, status, date, and sheet number of a diagram sheet.

\`.cf-drawing-title-block\``}},confection:{guidance:`## When to use

- Close a drawing that is reviewed, approved or printed, such as a [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs).

## When not to use

- The title of a document: use [\`document-title-block\`](?path=/docs/examples-document-title-block--docs).
- The title of a page: use [\`page-title\`](?path=/docs/components-text-styles-page-title--docs).

## Content rules

1. Status is one of: Draft, In review, Approved, Superseded.
2. The date is the approval date for an approved sheet, in the form "October 28, 2026".
3. The sheet is "1 of 1" or "2 of 3".
4. Do not draw the company logo. The consumer supplies it in the logo slot.

## Accessibility

- 1.1.1 Non-text content: the drawing has \`role="img"\` and an \`aria-label\` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes. Node borders use [\`color.border.default\`](?path=/story/tokens-colors--all); the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: the fields are a description list.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- [\`divider\`](?path=/docs/components-content-divider--docs): its brand look is the stripes.
- [\`document-title-block\`](?path=/docs/examples-document-title-block--docs).
- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs).`,components:{},events:[]}}},U={name:`In review`,args:{innerHTML:`<div class="cf-drawing-title-block">
  <div class="cf-drawing-title-block__header">
    <h2 class="cf-drawing-title-block__title">
      Landing zone network architecture
    </h2>
  </div>
  <dl class="cf-drawing-title-block__fields">
    <div class="cf-drawing-title-block__field">
      <dt class="cf-drawing-title-block__field-label">Project</dt>
      <dd class="cf-drawing-title-block__field-value">
        Greenfield landing zone
      </dd>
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W={name:`Approved`,args:{innerHTML:`<div class="cf-drawing-title-block">
  <div class="cf-drawing-title-block__header">
    <h2 class="cf-drawing-title-block__title">
      Landing zone network architecture
    </h2>
  </div>
  <dl class="cf-drawing-title-block__fields">
    <div class="cf-drawing-title-block__field">
      <dt class="cf-drawing-title-block__field-label">Project</dt>
      <dd class="cf-drawing-title-block__field-value">
        Greenfield landing zone
      </dd>
    </div>
    <div class="cf-drawing-title-block__field">
      <dt class="cf-drawing-title-block__field-label">Status</dt>
      <dd class="cf-drawing-title-block__field-value">Approved</dd>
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
      <dd class="cf-drawing-title-block__field-value">1.0.0</dd>
    </div>
    <div class="cf-drawing-title-block__field">
      <dt class="cf-drawing-title-block__field-label">Sheet</dt>
      <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
    </div>
  </dl>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},G={name:`Superseded sheet`,args:{innerHTML:`<div class="cf-drawing-title-block">
  <div class="cf-drawing-title-block__header">
    <h2 class="cf-drawing-title-block__title">Request approval process</h2>
  </div>
  <dl class="cf-drawing-title-block__fields">
    <div class="cf-drawing-title-block__field">
      <dt class="cf-drawing-title-block__field-label">Project</dt>
      <dd class="cf-drawing-title-block__field-value">
        Project request process
      </dd>
    </div>
    <div class="cf-drawing-title-block__field">
      <dt class="cf-drawing-title-block__field-label">Status</dt>
      <dd class="cf-drawing-title-block__field-value">Superseded</dd>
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
      <dd class="cf-drawing-title-block__field-value">0.2.0</dd>
    </div>
    <div class="cf-drawing-title-block__field">
      <dt class="cf-drawing-title-block__field-label">Sheet</dt>
      <dd class="cf-drawing-title-block__field-value">1 of 2</dd>
    </div>
  </dl>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},K=[`Sample1`,`Sample2`,`Sample3`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "In review",
  "args": {
    "innerHTML": "<div class=\\"cf-drawing-title-block\\">\\n  <div class=\\"cf-drawing-title-block__header\\">\\n    <h2 class=\\"cf-drawing-title-block__title\\">\\n      Landing zone network architecture\\n    </h2>\\n  </div>\\n  <dl class=\\"cf-drawing-title-block__fields\\">\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">\\n        Greenfield landing zone\\n      </dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">In review</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">October 28, 2026</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">0.3.0</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n    </div>\\n  </dl>\\n</div>"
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
  "name": "Approved",
  "args": {
    "innerHTML": "<div class=\\"cf-drawing-title-block\\">\\n  <div class=\\"cf-drawing-title-block__header\\">\\n    <h2 class=\\"cf-drawing-title-block__title\\">\\n      Landing zone network architecture\\n    </h2>\\n  </div>\\n  <dl class=\\"cf-drawing-title-block__fields\\">\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">\\n        Greenfield landing zone\\n      </dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">Approved</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">October 28, 2026</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">1.0.0</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n    </div>\\n  </dl>\\n</div>"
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
  "name": "Superseded sheet",
  "args": {
    "innerHTML": "<div class=\\"cf-drawing-title-block\\">\\n  <div class=\\"cf-drawing-title-block__header\\">\\n    <h2 class=\\"cf-drawing-title-block__title\\">Request approval process</h2>\\n  </div>\\n  <dl class=\\"cf-drawing-title-block__fields\\">\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">\\n        Project request process\\n      </dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">Superseded</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">October 28, 2026</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">0.2.0</dd>\\n    </div>\\n    <div class=\\"cf-drawing-title-block__field\\">\\n      <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n      <dd class=\\"cf-drawing-title-block__field-value\\">1 of 2</dd>\\n    </div>\\n  </dl>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...G.parameters?.docs?.source}}}})))()}var ae=t({Sample1:()=>Y,Sample2:()=>X,Sample3:()=>Z,__namedExportsOrder:()=>Q,default:()=>J}),J,Y,X,Z,Q;function $(){return($=e((()=>{n(),J={render:r,title:`Components/Diagram/Sequence diagram canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`The sequence diagram canvas shows the messages between 2 to 6 parties in time order from the top down, with one vertical lifeline for each party.

\`.cf-sequence-diagram-canvas\``}},confection:{guidance:`## When to use

- Explain an interaction between systems, such as how a customer signs in to the service console through the Example Company login.
- Review an API call sequence before building it.

## When not to use

- Steps performed by people with decisions: use [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs).
- Systems and their static connections: use [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs).
- Handoffs between teams: use [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs) with \`lanes\`.

## Content rules

1. Example title: "company employee sign-in to the Google Cloud console".
2. Example participants: "company employee", "Web browser", "PingFederate", "Workforce Identity Federation", "Google Cloud console".
3. Example messages: 1 "Open login.example.com" (employee to browser); 2 "Redirect to sign in" (browser to PingFederate); 3 "Returns a signed assertion" (PingFederate to browser); 4 "Present the assertion" (browser to Workforce Identity Federation); 5 "Returns a short-lived token" (federation to browser); 6 "Open the console with the token" (browser to console).
4. A reply label starts with "Returns".

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an \`svg\` it is the \`title\` and the \`desc\`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is the messages from 1 to the last.
- 1.3.1 Info and relationships: the text description is a numbered list of messages in the form "<n>. <sender> to <receiver>: <label>".
- ARIA pattern: none. An \`svg\` diagram has \`role="img"\` with a title and description when it has no interactive parts.

## Related items

- [\`connector\`](?path=/docs/components-diagram-connector--docs): solid for a call, dashed for an event.
- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): the static view of the same systems.`,components:{},events:[]}}},Y={name:`Approved sign-in sequence`,args:{innerHTML:`<div
  class="cf-sequence-diagram-canvas"
  role="region"
  tabindex="0"
  aria-label="Sequence diagram canvas. Scroll sideways to see all of it."
>
  <div class="cf-sequence-diagram-canvas__sheet">
    <div class="cf-sequence-diagram-canvas__body">
      <div class="cf-sequence-diagram-canvas__drawing">
        <svg
          class="cf-sequence-diagram-canvas__canvas"
          viewBox="-4 -4 1288 616"
          role="img"
          aria-label="Corporate employee sign-in to the booking application through the access proxy, in 10 messages between 5 participants: the corporate employee, the web browser, the sign-in service, the access proxy, and the container service."
          focusable="false"
        >
          <defs>
            <marker
              id="sq1-flow"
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
          <path class="cf-sequence-diagram-canvas__lifeline" d="M128 56V608"></path>
          <path class="cf-sequence-diagram-canvas__lifeline" d="M384 56V608"></path>
          <path class="cf-sequence-diagram-canvas__lifeline" d="M640 56V608"></path>
          <path class="cf-sequence-diagram-canvas__lifeline" d="M896 56V608"></path>
          <path class="cf-sequence-diagram-canvas__lifeline" d="M1152 56V608"></path>
          <rect
            class="cf-sequence-diagram-canvas__activation"
            x="890"
            y="392"
            width="12"
            height="176"
          ></rect>
          <rect
            class="cf-sequence-diagram-canvas__activation"
            x="1146"
            y="444"
            width="12"
            height="72"
          ></rect>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="56"
              y="0"
              width="144"
              height="56"
            ></rect>
            <svg x="70" y="17" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="148" y="19.5">Corporate</text>
            <text class="cf-connector__label" x="148" y="36.5">employee</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="312"
              y="0"
              width="144"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="384" y="28">Web browser</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="568"
              y="0"
              width="144"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="640" y="28">
              Sign-in service
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="824"
              y="0"
              width="144"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="896" y="28">Access proxy</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="1080"
              y="0"
              width="144"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="1152" y="19.5">Container</text>
            <text class="cf-connector__label" x="1152" y="36.5">service</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M128 120 L384 120"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="272"
            y="110"
          >
            Open the booking application
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="148" cy="120" r="12"></circle>
            <text class="cf-connector__step-number" x="148" y="120">1</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M384 168 L896 168"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="656"
            y="158"
          >
            Request the application page
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="404" cy="168" r="12"></circle>
            <text class="cf-connector__step-number" x="404" y="168">2</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M896 216 L384 216"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="624"
            y="206"
          >
            Returns a redirect to sign in
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="876" cy="216" r="12"></circle>
            <text class="cf-connector__step-number" x="876" y="216">3</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M384 264 L640 264"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="528"
            y="254"
          >
            Sign in with corporate credentials
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="404" cy="264" r="12"></circle>
            <text class="cf-connector__step-number" x="404" y="264">4</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M640 312 L384 312"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="496"
            y="302"
          >
            Returns a short-lived token
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="620" cy="312" r="12"></circle>
            <text class="cf-connector__step-number" x="620" y="312">5</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M384 360 L896 360"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="656"
            y="350"
          >
            Request the page with the token
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="404" cy="360" r="12"></circle>
            <text class="cf-connector__step-number" x="404" y="360">6</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M902 408 L934 408 Q942 408 942 416 L942 432 Q942 440 934 440 L902 440"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="776"
            y="428"
          >
            Check the access policy
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="922" cy="388" r="12"></circle>
            <text class="cf-connector__step-number" x="922" y="388">7</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M902 456 L1146 456"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="1040"
            y="446"
          >
            Forward with the user identity
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="922" cy="456" r="12"></circle>
            <text class="cf-connector__step-number" x="922" y="456">8</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1146 504 L902 504"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="1008"
            y="494"
          >
            Returns the application page
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="1126" cy="504" r="12"></circle>
            <text class="cf-connector__step-number" x="1126" y="504">9</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M890 552 L384 552"
              marker-end="url(#sq1-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="621"
            y="542"
          >
            Returns the page
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="870" cy="552" r="12"></circle>
            <text class="cf-connector__step-number" x="870" y="552">10</text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-sequence-diagram-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Participants</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Participants"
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
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Person</span>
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
                    y="2"
                    width="48"
                    height="22"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">System</span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Messages</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Messages">
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="sl-flow"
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
                    marker-end="url(#sl-flow)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Request or reply</span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <rect
                  class="cf-sequence-diagram-canvas__activation"
                  x="20"
                  y="2"
                  width="12"
                  height="22"
                ></rect>
              </svg>
              <span class="cf-diagram-legend__label">Party is working</span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Markers</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Markers">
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
                  <text class="cf-connector__step-number" x="26" y="13">1</text>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Message number</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-sequence-diagram-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Corporate employee sign-in to the booking application
          </h2>
        </div>
        <dl class="cf-drawing-title-block__fields">
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Project</dt>
            <dd class="cf-drawing-title-block__field-value">Access proxy</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Status</dt>
            <dd class="cf-drawing-title-block__field-value">Approved</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Date</dt>
            <dd class="cf-drawing-title-block__field-value">2026-11-12</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Owner</dt>
            <dd class="cf-drawing-title-block__field-value">Platform team</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Version</dt>
            <dd class="cf-drawing-title-block__field-value">1.1.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},X={name:`Sequence in review`,args:{innerHTML:`<div
  class="cf-sequence-diagram-canvas"
  role="region"
  tabindex="0"
  aria-label="Sequence diagram canvas. Scroll sideways to see all of it."
>
  <div class="cf-sequence-diagram-canvas__sheet">
    <div class="cf-sequence-diagram-canvas__body">
      <div class="cf-sequence-diagram-canvas__drawing">
        <svg
          class="cf-sequence-diagram-canvas__canvas"
          viewBox="-4 -4 1288 616"
          role="img"
          aria-label="Corporate employee sign-in to the booking application through the access proxy, in 10 messages between 5 participants: the corporate employee, the web browser, the sign-in service, the access proxy, and the container service."
          focusable="false"
        >
          <defs>
            <marker
              id="sq2-flow"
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
          <path class="cf-sequence-diagram-canvas__lifeline" d="M128 56V608"></path>
          <path class="cf-sequence-diagram-canvas__lifeline" d="M384 56V608"></path>
          <path class="cf-sequence-diagram-canvas__lifeline" d="M640 56V608"></path>
          <path class="cf-sequence-diagram-canvas__lifeline" d="M896 56V608"></path>
          <path class="cf-sequence-diagram-canvas__lifeline" d="M1152 56V608"></path>
          <rect
            class="cf-sequence-diagram-canvas__activation"
            x="890"
            y="392"
            width="12"
            height="176"
          ></rect>
          <rect
            class="cf-sequence-diagram-canvas__activation"
            x="1146"
            y="444"
            width="12"
            height="72"
          ></rect>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="56"
              y="0"
              width="144"
              height="56"
            ></rect>
            <svg x="70" y="17" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="148" y="19.5">Corporate</text>
            <text class="cf-connector__label" x="148" y="36.5">employee</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="312"
              y="0"
              width="144"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="384" y="28">Web browser</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="568"
              y="0"
              width="144"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="640" y="28">
              Sign-in service
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="824"
              y="0"
              width="144"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="896" y="28">Access proxy</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="1080"
              y="0"
              width="144"
              height="56"
            ></rect>
            <text class="cf-connector__label" x="1152" y="19.5">Container</text>
            <text class="cf-connector__label" x="1152" y="36.5">service</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M128 120 L384 120"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="272"
            y="110"
          >
            Open the booking application
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="148" cy="120" r="12"></circle>
            <text class="cf-connector__step-number" x="148" y="120">1</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M384 168 L896 168"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="656"
            y="158"
          >
            Request the application page
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="404" cy="168" r="12"></circle>
            <text class="cf-connector__step-number" x="404" y="168">2</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M896 216 L384 216"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="624"
            y="206"
          >
            Returns a redirect to sign in
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="876" cy="216" r="12"></circle>
            <text class="cf-connector__step-number" x="876" y="216">3</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M384 264 L640 264"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="528"
            y="254"
          >
            Sign in with corporate credentials
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="404" cy="264" r="12"></circle>
            <text class="cf-connector__step-number" x="404" y="264">4</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M640 312 L384 312"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="496"
            y="302"
          >
            Returns a short-lived token
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="620" cy="312" r="12"></circle>
            <text class="cf-connector__step-number" x="620" y="312">5</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M384 360 L896 360"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="656"
            y="350"
          >
            Request the page with the token
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="404" cy="360" r="12"></circle>
            <text class="cf-connector__step-number" x="404" y="360">6</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M902 408 L934 408 Q942 408 942 416 L942 432 Q942 440 934 440 L902 440"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="776"
            y="428"
          >
            Check the access policy
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="922" cy="388" r="12"></circle>
            <text class="cf-connector__step-number" x="922" y="388">7</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M902 456 L1146 456"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="1040"
            y="446"
          >
            Forward with the user identity
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="922" cy="456" r="12"></circle>
            <text class="cf-connector__step-number" x="922" y="456">8</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1146 504 L902 504"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="1008"
            y="494"
          >
            Returns the application page
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="1126" cy="504" r="12"></circle>
            <text class="cf-connector__step-number" x="1126" y="504">9</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M890 552 L384 552"
              marker-end="url(#sq2-flow)"
            ></path>
          </g>
          <text
            class="cf-sequence-diagram-canvas__message-label"
            x="621"
            y="542"
          >
            Returns the page
          </text>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="870" cy="552" r="12"></circle>
            <text class="cf-connector__step-number" x="870" y="552">10</text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-sequence-diagram-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Participants</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Participants"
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
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Person</span>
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
                    y="2"
                    width="48"
                    height="22"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">System</span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Messages</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Messages">
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="sl-flow-2"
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
                    marker-end="url(#sl-flow-2)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Request or reply</span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <rect
                  class="cf-sequence-diagram-canvas__activation"
                  x="20"
                  y="2"
                  width="12"
                  height="22"
                ></rect>
              </svg>
              <span class="cf-diagram-legend__label">Party is working</span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Markers</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Markers">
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
                  <text class="cf-connector__step-number" x="26" y="13">1</text>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Message number</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-sequence-diagram-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Corporate employee sign-in to the booking application
          </h2>
        </div>
        <dl class="cf-drawing-title-block__fields">
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Project</dt>
            <dd class="cf-drawing-title-block__field-value">Access proxy</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Status</dt>
            <dd class="cf-drawing-title-block__field-value">In review</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Date</dt>
            <dd class="cf-drawing-title-block__field-value">2026-11-12</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Owner</dt>
            <dd class="cf-drawing-title-block__field-value">Platform team</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Version</dt>
            <dd class="cf-drawing-title-block__field-value">1.2.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Z={name:`The four message kinds`,args:{innerHTML:`<div class="cf-stack">
  <svg
    viewBox="0 0 512 300"
    width="768"
    height="450"
    role="img"
    aria-label="The 4 message kinds: a request, a reply, a trigger, and a message to self."
    focusable="false"
  >
    <defs>
      <marker
        id="sqk-flow"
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
        id="sqk-event"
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
    <path class="cf-sequence-diagram-canvas__lifeline" d="M96 56V296"></path>
    <path class="cf-sequence-diagram-canvas__lifeline" d="M416 56V296"></path>
    <g class="cf-connector">
      <rect
        style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
        x="24"
        y="0"
        width="144"
        height="56"
      ></rect>
      <text class="cf-connector__label" x="96" y="28">Web browser</text>
    </g>
    <g class="cf-connector">
      <rect
        style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
        x="344"
        y="0"
        width="144"
        height="56"
      ></rect>
      <text class="cf-connector__label" x="416" y="28">Access proxy</text>
    </g>
    <g class="cf-connector">
      <path
        class="cf-connector__line"
        d="M96 104 L416 104"
        marker-end="url(#sqk-flow)"
      ></path>
    </g>
    <text class="cf-sequence-diagram-canvas__message-label" x="256" y="94">
      Request: Open login page
    </text>
    <g class="cf-connector">
      <path
        class="cf-connector__line"
        d="M416 152 L96 152"
        marker-end="url(#sqk-flow)"
      ></path>
    </g>
    <text class="cf-sequence-diagram-canvas__message-label" x="256" y="142">
      Reply: Returns a signed token
    </text>
    <g class="cf-connector cf-connector--dashed">
      <path
        class="cf-connector__line"
        d="M96 200 L416 200"
        marker-end="url(#sqk-event)"
      ></path>
    </g>
    <text class="cf-sequence-diagram-canvas__message-label" x="256" y="190">
      Trigger: Start the audit export
    </text>
    <g class="cf-connector">
      <path
        class="cf-connector__line"
        d="M416 248 L448 248 Q456 248 456 256 L456 272 Q456 280 448 280 L416 280"
        marker-end="url(#sqk-flow)"
      ></path>
    </g>
    <text class="cf-sequence-diagram-canvas__message-label" x="256" y="270">
      Message to self: Check the access policy
    </text>
  </svg>
  <p class="cf-caption-text">
    A request is a solid line with an arrowhead at the receiver. A reply is a
    solid line with an arrowhead at the requester, and its label starts with
    Returns. A trigger is a dashed line. A message to self is a loop on one
    lifeline.
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Q=[`Sample1`,`Sample2`,`Sample3`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Approved sign-in sequence",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-sequence-diagram-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Sequence diagram canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-sequence-diagram-canvas__sheet\\">\\n    <div class=\\"cf-sequence-diagram-canvas__body\\">\\n      <div class=\\"cf-sequence-diagram-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-sequence-diagram-canvas__canvas\\"\\n          viewBox=\\"-4 -4 1288 616\\"\\n          role=\\"img\\"\\n          aria-label=\\"Corporate employee sign-in to the booking application through the access proxy, in 10 messages between 5 participants: the corporate employee, the web browser, the sign-in service, the access proxy, and the container service.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"sq1-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M128 56V608\\"></path>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M384 56V608\\"></path>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M640 56V608\\"></path>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M896 56V608\\"></path>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M1152 56V608\\"></path>\\n          <rect\\n            class=\\"cf-sequence-diagram-canvas__activation\\"\\n            x=\\"890\\"\\n            y=\\"392\\"\\n            width=\\"12\\"\\n            height=\\"176\\"\\n          ></rect>\\n          <rect\\n            class=\\"cf-sequence-diagram-canvas__activation\\"\\n            x=\\"1146\\"\\n            y=\\"444\\"\\n            width=\\"12\\"\\n            height=\\"72\\"\\n          ></rect>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"56\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <svg x=\\"70\\" y=\\"17\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"148\\" y=\\"19.5\\">Corporate</text>\\n            <text class=\\"cf-connector__label\\" x=\\"148\\" y=\\"36.5\\">employee</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"312\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"384\\" y=\\"28\\">Web browser</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"568\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"640\\" y=\\"28\\">\\n              Sign-in service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"824\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"896\\" y=\\"28\\">Access proxy</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"1080\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1152\\" y=\\"19.5\\">Container</text>\\n            <text class=\\"cf-connector__label\\" x=\\"1152\\" y=\\"36.5\\">service</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M128 120 L384 120\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"272\\"\\n            y=\\"110\\"\\n          >\\n            Open the booking application\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"148\\" cy=\\"120\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"148\\" y=\\"120\\">1</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M384 168 L896 168\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"656\\"\\n            y=\\"158\\"\\n          >\\n            Request the application page\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"404\\" cy=\\"168\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"404\\" y=\\"168\\">2</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M896 216 L384 216\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"624\\"\\n            y=\\"206\\"\\n          >\\n            Returns a redirect to sign in\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"876\\" cy=\\"216\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"876\\" y=\\"216\\">3</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M384 264 L640 264\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"528\\"\\n            y=\\"254\\"\\n          >\\n            Sign in with corporate credentials\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"404\\" cy=\\"264\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"404\\" y=\\"264\\">4</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M640 312 L384 312\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"496\\"\\n            y=\\"302\\"\\n          >\\n            Returns a short-lived token\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"620\\" cy=\\"312\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"620\\" y=\\"312\\">5</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M384 360 L896 360\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"656\\"\\n            y=\\"350\\"\\n          >\\n            Request the page with the token\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"404\\" cy=\\"360\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"404\\" y=\\"360\\">6</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M902 408 L934 408 Q942 408 942 416 L942 432 Q942 440 934 440 L902 440\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"776\\"\\n            y=\\"428\\"\\n          >\\n            Check the access policy\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"922\\" cy=\\"388\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"922\\" y=\\"388\\">7</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M902 456 L1146 456\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"1040\\"\\n            y=\\"446\\"\\n          >\\n            Forward with the user identity\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"922\\" cy=\\"456\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"922\\" y=\\"456\\">8</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1146 504 L902 504\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"1008\\"\\n            y=\\"494\\"\\n          >\\n            Returns the application page\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"1126\\" cy=\\"504\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"1126\\" y=\\"504\\">9</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M890 552 L384 552\\"\\n              marker-end=\\"url(#sq1-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"621\\"\\n            y=\\"542\\"\\n          >\\n            Returns the page\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"870\\" cy=\\"552\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"870\\" y=\\"552\\">10</text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-sequence-diagram-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Participants</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Participants\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Person</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">System</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Messages</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Messages\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"sl-flow\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M2 13 L48 13\\"\\n                    marker-end=\\"url(#sl-flow)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Request or reply</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <rect\\n                  class=\\"cf-sequence-diagram-canvas__activation\\"\\n                  x=\\"20\\"\\n                  y=\\"2\\"\\n                  width=\\"12\\"\\n                  height=\\"22\\"\\n                ></rect>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Party is working</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Markers</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Markers\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <circle\\n                    class=\\"cf-connector__step-circle\\"\\n                    cx=\\"26\\"\\n                    cy=\\"13\\"\\n                    r=\\"10\\"\\n                  ></circle>\\n                  <text class=\\"cf-connector__step-number\\" x=\\"26\\" y=\\"13\\">1</text>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Message number</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-sequence-diagram-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Corporate employee sign-in to the booking application\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Access proxy</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Approved</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1.1.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Sequence in review",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-sequence-diagram-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Sequence diagram canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-sequence-diagram-canvas__sheet\\">\\n    <div class=\\"cf-sequence-diagram-canvas__body\\">\\n      <div class=\\"cf-sequence-diagram-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-sequence-diagram-canvas__canvas\\"\\n          viewBox=\\"-4 -4 1288 616\\"\\n          role=\\"img\\"\\n          aria-label=\\"Corporate employee sign-in to the booking application through the access proxy, in 10 messages between 5 participants: the corporate employee, the web browser, the sign-in service, the access proxy, and the container service.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"sq2-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M128 56V608\\"></path>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M384 56V608\\"></path>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M640 56V608\\"></path>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M896 56V608\\"></path>\\n          <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M1152 56V608\\"></path>\\n          <rect\\n            class=\\"cf-sequence-diagram-canvas__activation\\"\\n            x=\\"890\\"\\n            y=\\"392\\"\\n            width=\\"12\\"\\n            height=\\"176\\"\\n          ></rect>\\n          <rect\\n            class=\\"cf-sequence-diagram-canvas__activation\\"\\n            x=\\"1146\\"\\n            y=\\"444\\"\\n            width=\\"12\\"\\n            height=\\"72\\"\\n          ></rect>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"56\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <svg x=\\"70\\" y=\\"17\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"148\\" y=\\"19.5\\">Corporate</text>\\n            <text class=\\"cf-connector__label\\" x=\\"148\\" y=\\"36.5\\">employee</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"312\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"384\\" y=\\"28\\">Web browser</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"568\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"640\\" y=\\"28\\">\\n              Sign-in service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"824\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"896\\" y=\\"28\\">Access proxy</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"1080\\"\\n              y=\\"0\\"\\n              width=\\"144\\"\\n              height=\\"56\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1152\\" y=\\"19.5\\">Container</text>\\n            <text class=\\"cf-connector__label\\" x=\\"1152\\" y=\\"36.5\\">service</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M128 120 L384 120\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"272\\"\\n            y=\\"110\\"\\n          >\\n            Open the booking application\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"148\\" cy=\\"120\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"148\\" y=\\"120\\">1</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M384 168 L896 168\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"656\\"\\n            y=\\"158\\"\\n          >\\n            Request the application page\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"404\\" cy=\\"168\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"404\\" y=\\"168\\">2</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M896 216 L384 216\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"624\\"\\n            y=\\"206\\"\\n          >\\n            Returns a redirect to sign in\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"876\\" cy=\\"216\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"876\\" y=\\"216\\">3</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M384 264 L640 264\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"528\\"\\n            y=\\"254\\"\\n          >\\n            Sign in with corporate credentials\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"404\\" cy=\\"264\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"404\\" y=\\"264\\">4</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M640 312 L384 312\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"496\\"\\n            y=\\"302\\"\\n          >\\n            Returns a short-lived token\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"620\\" cy=\\"312\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"620\\" y=\\"312\\">5</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M384 360 L896 360\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"656\\"\\n            y=\\"350\\"\\n          >\\n            Request the page with the token\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"404\\" cy=\\"360\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"404\\" y=\\"360\\">6</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M902 408 L934 408 Q942 408 942 416 L942 432 Q942 440 934 440 L902 440\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"776\\"\\n            y=\\"428\\"\\n          >\\n            Check the access policy\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"922\\" cy=\\"388\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"922\\" y=\\"388\\">7</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M902 456 L1146 456\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"1040\\"\\n            y=\\"446\\"\\n          >\\n            Forward with the user identity\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"922\\" cy=\\"456\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"922\\" y=\\"456\\">8</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1146 504 L902 504\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"1008\\"\\n            y=\\"494\\"\\n          >\\n            Returns the application page\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"1126\\" cy=\\"504\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"1126\\" y=\\"504\\">9</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M890 552 L384 552\\"\\n              marker-end=\\"url(#sq2-flow)\\"\\n            ></path>\\n          </g>\\n          <text\\n            class=\\"cf-sequence-diagram-canvas__message-label\\"\\n            x=\\"621\\"\\n            y=\\"542\\"\\n          >\\n            Returns the page\\n          </text>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"870\\" cy=\\"552\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"870\\" y=\\"552\\">10</text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-sequence-diagram-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Participants</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Participants\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Person</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">System</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Messages</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Messages\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"sl-flow-2\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M2 13 L48 13\\"\\n                    marker-end=\\"url(#sl-flow-2)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Request or reply</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <rect\\n                  class=\\"cf-sequence-diagram-canvas__activation\\"\\n                  x=\\"20\\"\\n                  y=\\"2\\"\\n                  width=\\"12\\"\\n                  height=\\"22\\"\\n                ></rect>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Party is working</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Markers</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Markers\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <circle\\n                    class=\\"cf-connector__step-circle\\"\\n                    cx=\\"26\\"\\n                    cy=\\"13\\"\\n                    r=\\"10\\"\\n                  ></circle>\\n                  <text class=\\"cf-connector__step-number\\" x=\\"26\\" y=\\"13\\">1</text>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Message number</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-sequence-diagram-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Corporate employee sign-in to the booking application\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Access proxy</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">In review</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1.2.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "The four message kinds",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <svg\\n    viewBox=\\"0 0 512 300\\"\\n    width=\\"768\\"\\n    height=\\"450\\"\\n    role=\\"img\\"\\n    aria-label=\\"The 4 message kinds: a request, a reply, a trigger, and a message to self.\\"\\n    focusable=\\"false\\"\\n  >\\n    <defs>\\n      <marker\\n        id=\\"sqk-flow\\"\\n        viewBox=\\"0 0 10 10\\"\\n        refX=\\"9\\"\\n        refY=\\"5\\"\\n        markerWidth=\\"7\\"\\n        markerHeight=\\"7\\"\\n        orient=\\"auto-start-reverse\\"\\n      >\\n        <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n      </marker>\\n      <marker\\n        id=\\"sqk-event\\"\\n        viewBox=\\"0 0 10 10\\"\\n        refX=\\"9\\"\\n        refY=\\"5\\"\\n        markerWidth=\\"7\\"\\n        markerHeight=\\"7\\"\\n        orient=\\"auto-start-reverse\\"\\n      >\\n        <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n      </marker>\\n    </defs>\\n    <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M96 56V296\\"></path>\\n    <path class=\\"cf-sequence-diagram-canvas__lifeline\\" d=\\"M416 56V296\\"></path>\\n    <g class=\\"cf-connector\\">\\n      <rect\\n        style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n        x=\\"24\\"\\n        y=\\"0\\"\\n        width=\\"144\\"\\n        height=\\"56\\"\\n      ></rect>\\n      <text class=\\"cf-connector__label\\" x=\\"96\\" y=\\"28\\">Web browser</text>\\n    </g>\\n    <g class=\\"cf-connector\\">\\n      <rect\\n        style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n        x=\\"344\\"\\n        y=\\"0\\"\\n        width=\\"144\\"\\n        height=\\"56\\"\\n      ></rect>\\n      <text class=\\"cf-connector__label\\" x=\\"416\\" y=\\"28\\">Access proxy</text>\\n    </g>\\n    <g class=\\"cf-connector\\">\\n      <path\\n        class=\\"cf-connector__line\\"\\n        d=\\"M96 104 L416 104\\"\\n        marker-end=\\"url(#sqk-flow)\\"\\n      ></path>\\n    </g>\\n    <text class=\\"cf-sequence-diagram-canvas__message-label\\" x=\\"256\\" y=\\"94\\">\\n      Request: Open login page\\n    </text>\\n    <g class=\\"cf-connector\\">\\n      <path\\n        class=\\"cf-connector__line\\"\\n        d=\\"M416 152 L96 152\\"\\n        marker-end=\\"url(#sqk-flow)\\"\\n      ></path>\\n    </g>\\n    <text class=\\"cf-sequence-diagram-canvas__message-label\\" x=\\"256\\" y=\\"142\\">\\n      Reply: Returns a signed token\\n    </text>\\n    <g class=\\"cf-connector cf-connector--dashed\\">\\n      <path\\n        class=\\"cf-connector__line\\"\\n        d=\\"M96 200 L416 200\\"\\n        marker-end=\\"url(#sqk-event)\\"\\n      ></path>\\n    </g>\\n    <text class=\\"cf-sequence-diagram-canvas__message-label\\" x=\\"256\\" y=\\"190\\">\\n      Trigger: Start the audit export\\n    </text>\\n    <g class=\\"cf-connector\\">\\n      <path\\n        class=\\"cf-connector__line\\"\\n        d=\\"M416 248 L448 248 Q456 248 456 256 L456 272 Q456 280 448 280 L416 280\\"\\n        marker-end=\\"url(#sqk-flow)\\"\\n      ></path>\\n    </g>\\n    <text class=\\"cf-sequence-diagram-canvas__message-label\\" x=\\"256\\" y=\\"270\\">\\n      Message to self: Check the access policy\\n    </text>\\n  </svg>\\n  <p class=\\"cf-caption-text\\">\\n    A request is a solid line with an arrowhead at the receiver. A reply is a\\n    solid line with an arrowhead at the requester, and its label starts with\\n    Returns. A trigger is a dashed line. A message to self is a loop on one\\n    lifeline.\\n  </p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{ee as annotation_note_stories_exports,te as connector_stories_exports,g as diagram_canvas_stories_exports,ne as diagram_group_stories_exports,k as diagram_legend_stories_exports,re as diagram_node_stories_exports,ie as drawing_title_block_stories_exports,l as init_annotation_note_stories,h as init_connector_stories,S as init_diagram_canvas_stories,O as init_diagram_group_stories,F as init_diagram_legend_stories,V as init_diagram_node_stories,q as init_drawing_title_block_stories,$ as init_sequence_diagram_canvas_stories,ae as sequence_diagram_canvas_stories_exports};