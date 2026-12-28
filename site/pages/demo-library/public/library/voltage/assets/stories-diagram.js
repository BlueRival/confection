import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>s,default:()=>te}),te,i,a,o,s;function ne(){return(ne=e((()=>{n(),te={render:r,title:`Components/Diagram/Annotation note`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An annotation note is a short note attached to part of a diagram.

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

- [\`architecture-sheet\`](?path=/docs/components-diagram-architecture-sheet--docs): the layout that holds notes.`,components:{},events:[]}}},i={name:`Note with a leader line`,args:{innerHTML:`<svg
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
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},a={name:`Note without a leader`,args:{innerHTML:`<svg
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
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},o={name:`Note beside a data store`,args:{innerHTML:`<figure class="cf-figure-and-caption">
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
</figure>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}}})))()}var re=t({Sample1:()=>c,Sample2:()=>l,Sample3:()=>u,__namedExportsOrder:()=>d,default:()=>ie}),ie,c,l,u,d;function ae(){return(ae=e((()=>{n(),ie={render:r,title:`Components/Diagram/Architecture sheet`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`The architecture sheet is a tabloid landscape page that holds one architecture diagram with its numbered flow list, notes, legend, and title block.

\`.cf-architecture-sheet\``}},confection:{guidance:`## When to use

- Document the architecture of a workload or of the landing zone for an architecture review, such as the network path from an account network to a workload in the greenfield organization.
- Attach the detailed diagram behind a simplified [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs).

## When not to use

- A diagram with 9 or fewer nodes in a deck: use [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs).
- Steps and decisions: use [\`process-flow-canvas\`](?path=/docs/components-diagram-process-flow-canvas--docs).
- Messages between parties over time: use [\`sequence-diagram-canvas\`](?path=/docs/components-diagram-sequence-diagram-canvas--docs).
- Networks and sites: use [\`network-diagram-canvas\`](?path=/docs/components-diagram-network-diagram-canvas--docs).

## Content rules

1. The diagram title states the subject: "Network path from account networks to workloads in the landing zone".
2. Example nodes: "Account users" (actor); "company on-premises network" (external system); "HA VPN gateway" (service); "Shared VPC" in the networking project; "Cloud Run service" and "Cloud SQL database" in the Northgate Clinic production project.
3. Example boundaries: "company service platform" (company-owned, brand border) containing "Networking project" and "Account folder: NGC" with "NGC production project".
4. Example flow list entries: 1 "Account users connect from the company network."; 2 "An HA VPN tunnel carries the traffic to the networking project."; 3 "The shared VPC routes the request to the NGC production project."
5. A label states what the node is or does. Spell out an abbreviation at its first use: "High availability VPN (HA VPN)".
6. The title block status field uses a value from Variants. The date reads 2026-11-12.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an \`svg\` it is the \`title\` and the \`desc\`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is the flow list from step 1 to the last step, then the notes.
- ARIA pattern: none. An \`svg\` diagram has \`role="img"\` with a title and description when it has no interactive parts.

## Related items

- [\`architecture-diagram-slide\`](?path=/docs/components-slides-architecture-diagram-slide--docs): the simplified version for a deck.
- [\`drawing-title-block\`](?path=/docs/components-diagram-drawing-title-block--docs), [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs), [\`boundary\`](?path=/docs/components-diagram-boundary--docs): the parts.`,components:{},events:[]}}},c={name:`In review`,args:{innerHTML:`<div
  class="cf-architecture-sheet"
  role="region"
  tabindex="0"
  aria-label="Architecture sheet, 17 by 11 inch landscape. Scroll sideways to see all of it."
>
  <div class="cf-architecture-sheet__sheet">
    <div class="cf-architecture-sheet__body">
      <div class="cf-architecture-sheet__drawing">
        <svg
          class="cf-architecture-sheet__canvas"
          viewBox="-4 -4 1176 848"
          role="img"
          aria-label="Network path from team networks to workloads in the landing zone. Team users connect from the corporate network over an VPN tunnel to the networking project. Peering then routes the traffic to the Records production project and the Storefront production project."
          focusable="false"
        >
          <defs>
            <marker
              id="as1-flow"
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
              id="as1-event"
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
              id="as1-dep"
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
              id="as1-bidir"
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
          <g class="cf-boundary">
            <rect
              class="cf-boundary__frame"
              x="0"
              y="96"
              width="224"
              height="448"
            ></rect>
            <text class="cf-boundary__label" x="14" y="116">
              Corporate on-premises network
            </text>
          </g>
          <g class="cf-boundary cf-boundary--brand">
            <rect
              class="cf-boundary__frame"
              x="328"
              y="0"
              width="840"
              height="840"
            ></rect>
            <text class="cf-boundary__label" x="342" y="20">
              Cloud organization (Platform team)
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="352"
              y="48"
              width="208"
              height="496"
            ></rect>
            <text class="cf-nested-container__label" x="364" y="66">
              Folder: Networking
            </text>
          </g>
          <g class="cf-nested-container cf-nested-container--inset">
            <rect
              class="cf-nested-container__frame"
              x="364"
              y="84"
              width="184"
              height="444"
            ></rect>
            <text class="cf-nested-container__label" x="376" y="102">
              Project: networking-hub
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="680"
              y="48"
              width="464"
              height="480"
            ></rect>
            <text class="cf-nested-container__label" x="692" y="66">
              Folder: Records team
            </text>
          </g>
          <g class="cf-nested-container cf-nested-container--inset">
            <rect
              class="cf-nested-container__frame"
              x="696"
              y="84"
              width="432"
              height="428"
            ></rect>
            <text class="cf-nested-container__label" x="708" y="102">
              Project: records-booking-prod
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="680"
              y="560"
              width="464"
              height="240"
            ></rect>
            <text class="cf-nested-container__label" x="692" y="578">
              Folder: Storefront team
            </text>
          </g>
          <g class="cf-nested-container cf-nested-container--inset">
            <rect
              class="cf-nested-container__frame"
              x="696"
              y="596"
              width="432"
              height="188"
            ></rect>
            <text class="cf-nested-container__label" x="708" y="614">
              Project: storefront-portal-prod
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M112 208 L112 288"
              marker-end="url(#as1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M192 320 L376 320"
              marker-start="url(#as1-bidir)"
              marker-end="url(#as1-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M456 352 L456 416"
              marker-end="url(#as1-flow)"
            ></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M524 448 L612 448 Q620 448 620 440 L620 200 Q620 192 628 192 L712 192"
              marker-end="url(#as1-dep)"
            ></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M620 448 L620 672 Q620 680 628 680 L712 680"
              marker-end="url(#as1-dep)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M872 192 L920 192"
              marker-end="url(#as1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1000 224 L1000 320"
              marker-end="url(#as1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M936 224 L936 264 Q936 272 928 272 L800 272 Q792 272 792 280 L792 320"
              marker-end="url(#as1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M872 680 L920 680"
              marker-end="url(#as1-flow)"
            ></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M192 672 L448 672 Q456 672 456 664 L456 528"
              marker-end="url(#as1-dep)"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="38"
              y="138"
              width="160"
              height="64"
            ></rect>
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="32"
              y="144"
              width="160"
              height="64"
            ></rect>
            <svg x="46" y="165" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="132" y="153.5">
              Team users
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="169.5"
            >
              Records and
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="184.5"
            >
              Storefront
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="199.5"
            >
              staff
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="32"
              y="288"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="112" y="304">
              Corporate core
            </text>
            <text class="cf-connector__label" x="112" y="321">router</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="112"
              y="337"
            >
              10.10.0.0/16
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="32"
              y="640"
              width="160"
              height="64"
            ></rect>
            <svg x="46" y="661" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="132" y="664.5">
              Platform team
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="680.5"
            >
              Platform owners
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="376"
              y="288"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="456" y="312.5">
              VPN gateway
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="456"
              y="328.5"
            >
              Region one
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="376"
              y="416"
              width="148"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="450" y="432">
              Shared network
            </text>
            <text class="cf-connector__label" x="450" y="449">hub</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="450"
              y="465"
            >
              10.20.0.0/20
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="712"
              y="160"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="792" y="184.5">
              Access proxy
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="792"
              y="200.5"
            >
              Managed service
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="920"
              y="160"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1000" y="184.5">
              Booking service
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1000"
              y="200.5"
            >
              Container service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 329 A80 9 0 0 1 1080 329 V391 A80 9 0 0 1 920 391 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 329 A80 9 0 0 0 1080 329"
            ></path>
            <text class="cf-connector__label" x="1000" y="357.5">
              Booking database
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1000"
              y="373.5"
            >
              Database service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M712 329 A80 9 0 0 1 872 329 V391 A80 9 0 0 1 712 391 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M712 329 A80 9 0 0 0 872 329"
            ></path>
            <text class="cf-connector__label" x="792" y="357.5">
              Data warehouse
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="792"
              y="373.5"
            >
              Booking analytics
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="712"
              y="648"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="792" y="672.5">
              Storefront portal
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="792"
              y="688.5"
            >
              Container service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 649 A80 9 0 0 1 1080 649 V711 A80 9 0 0 1 920 711 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 649 A80 9 0 0 0 1080 649"
            ></path>
            <text class="cf-connector__label" x="1000" y="669">Storefront</text>
            <text class="cf-connector__label" x="1000" y="686">database</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1000"
              y="702"
            >
              Database service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M843 150 H862 A10 10 0 0 1 862 170 H843 A10 10 0 0 1 843 150 Z"
            ></path>
            <text class="cf-connector__label" x="852.5" y="160">New</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="239.3"
              y="286"
              width="73.4"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="276" y="296">IPSec VPN</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="576.7"
              y="310"
              width="86.6"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="620" y="320">Peering</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="345.4"
              y="662"
              width="93.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="392" y="672">
              Provisioning
            </text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="112" cy="248" r="12"></circle>
            <text class="cf-connector__step-number" x="112" y="248">1</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="276" cy="320" r="12"></circle>
            <text class="cf-connector__step-number" x="276" y="320">2</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="456" cy="384" r="12"></circle>
            <text class="cf-connector__step-number" x="456" y="384">3</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="620" cy="256" r="12"></circle>
            <text class="cf-connector__step-number" x="620" y="256">4</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="896" cy="192" r="12"></circle>
            <text class="cf-connector__step-number" x="896" y="192">5</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="1000" cy="272" r="12"></circle>
            <text class="cf-connector__step-number" x="1000" y="272">6</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="792" cy="272" r="12"></circle>
            <text class="cf-connector__step-number" x="792" y="272">7</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="620" cy="560" r="12"></circle>
            <text class="cf-connector__step-number" x="620" y="560">8</text>
          </g>
        </svg>
      </div>
      <div class="cf-architecture-sheet__side">
        <div class="cf-stack cf-stack--tight">
          <h3 class="cf-subheading">Flow</h3>
          <ol class="cf-ordered-list">
            <li class="cf-ordered-list__item">
              Team users connect from the corporate network.
            </li>
            <li class="cf-ordered-list__item">
              An VPN tunnel carries the traffic to the networking project.
            </li>
            <li class="cf-ordered-list__item">
              The VPN gateway passes the traffic to the shared network hub.
            </li>
            <li class="cf-ordered-list__item">
              Peering routes the traffic to the Records production project.
            </li>
            <li class="cf-ordered-list__item">
              The access proxy checks the user and forwards the request.
            </li>
            <li class="cf-ordered-list__item">
              The Booking service reads and writes the Booking database.
            </li>
            <li class="cf-ordered-list__item">
              The Booking service loads booking data into the data warehouse.
            </li>
            <li class="cf-ordered-list__item">
              Peering also routes traffic to the Storefront portal.
            </li>
          </ol>
        </div>
        <div class="cf-stack cf-stack--tight">
          <h3 class="cf-subheading">Notes</h3>
          <svg
            class="cf-architecture-sheet__canvas"
            viewBox="0 0 424 207"
            role="img"
            aria-label="Note 1: Each team folder holds one project for each workload and environment. Note 2: Peering is created from the project request by the bootstrap pipeline. Note 3: The Booking analytics dataset is read only for team analysts."
            focusable="false"
          >
            <g class="cf-annotation-note">
              <path
                class="cf-annotation-note__shape"
                d="M0 0 H410 L424 14 V62 H0 Z"
              ></path>
              <path class="cf-annotation-note__fold" d="M410 0 V14 H424 Z"></path>
              <text class="cf-annotation-note__index" x="10" y="16">
                Note 1
              </text>
              <text class="cf-annotation-note__text" x="10" y="34">
                Each team folder holds one project for each workload and
              </text>
              <text class="cf-annotation-note__text" x="10" y="49">
                environment.
              </text>
            </g>
            <g class="cf-annotation-note">
              <path
                class="cf-annotation-note__shape"
                d="M0 74 H410 L424 88 V136 H0 Z"
              ></path>
              <path class="cf-annotation-note__fold" d="M410 74 V88 H424 Z"></path>
              <text class="cf-annotation-note__index" x="10" y="90">
                Note 2
              </text>
              <text class="cf-annotation-note__text" x="10" y="108">
                Peering is created from the project request by the bootstrap
              </text>
              <text class="cf-annotation-note__text" x="10" y="123">
                pipeline.
              </text>
            </g>
            <g class="cf-annotation-note">
              <path
                class="cf-annotation-note__shape"
                d="M0 148 H410 L424 162 V195 H0 Z"
              ></path>
              <path class="cf-annotation-note__fold" d="M410 148 V162 H424 Z"></path>
              <text class="cf-annotation-note__index" x="10" y="164">
                Note 3
              </text>
              <text class="cf-annotation-note__text" x="10" y="182">
                The Booking analytics dataset is read only for team analysts.
              </text>
            </g>
          </svg>
        </div>
        <div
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
            </ul>
          </div>
          <div class="cf-diagram-legend__group">
            <p class="cf-diagram-legend__title">Connectors</p>
            <ul
              class="cf-diagram-legend__list"
              role="list"
              aria-label="Connectors"
            >
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <marker
                      id="as1l-flow-flow"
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
                      marker-end="url(#as1l-flow-flow)"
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
                      id="as1l-bidirectional-bidir"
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
                      marker-start="url(#as1l-bidirectional-bidir)"
                      marker-end="url(#as1l-bidirectional-bidir)"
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
                  <defs>
                    <marker
                      id="as1l-dependency-dep"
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
                      marker-end="url(#as1l-dependency-dep)"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Dependency</span>
              </li>
            </ul>
          </div>
          <div class="cf-diagram-legend__group">
            <p class="cf-diagram-legend__title">Boundaries</p>
            <ul
              class="cf-diagram-legend__list"
              role="list"
              aria-label="Boundaries"
            >
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-boundary cf-boundary--brand">
                    <rect
                      class="cf-boundary__frame"
                      x="2"
                      y="3"
                      width="48"
                      height="20"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">
                  Corporate environment
                </span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-boundary">
                    <rect
                      class="cf-boundary__frame"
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
                  <g class="cf-nested-container">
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
            <ul
              class="cf-diagram-legend__list"
              role="list"
              aria-label="Markers"
            >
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
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-annotation-note">
                    <path
                      class="cf-annotation-note__shape"
                      d="M10 3H34L42 11V23H10Z"
                    ></path>
                    <path class="cf-annotation-note__fold" d="M34 3V11H42Z"></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Note</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="cf-architecture-sheet__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Network path from team networks to workloads in the landing zone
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
            <dd class="cf-drawing-title-block__field-value">2026-11-12</dd>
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
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l={name:`Approved single sheet`,args:{innerHTML:`<div
  class="cf-architecture-sheet"
  role="region"
  tabindex="0"
  aria-label="Architecture sheet, 17 by 11 inch landscape. Scroll sideways to see all of it."
>
  <div class="cf-architecture-sheet__sheet">
    <div class="cf-architecture-sheet__body">
      <div class="cf-architecture-sheet__drawing">
        <svg
          class="cf-architecture-sheet__canvas"
          viewBox="-4 -4 1176 848"
          role="img"
          aria-label="Network path from team networks to workloads in the landing zone. Team users connect from the corporate network over an VPN tunnel to the networking project. Peering then routes the traffic to the Records production project and the Storefront production project."
          focusable="false"
        >
          <defs>
            <marker
              id="as2-flow"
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
              id="as2-event"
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
              id="as2-dep"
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
              id="as2-bidir"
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
          <g class="cf-boundary">
            <rect
              class="cf-boundary__frame"
              x="0"
              y="96"
              width="224"
              height="448"
            ></rect>
            <text class="cf-boundary__label" x="14" y="116">
              Corporate on-premises network
            </text>
          </g>
          <g class="cf-boundary cf-boundary--brand">
            <rect
              class="cf-boundary__frame"
              x="328"
              y="0"
              width="840"
              height="840"
            ></rect>
            <text class="cf-boundary__label" x="342" y="20">
              Cloud organization (Platform team)
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="352"
              y="48"
              width="208"
              height="496"
            ></rect>
            <text class="cf-nested-container__label" x="364" y="66">
              Folder: Networking
            </text>
          </g>
          <g class="cf-nested-container cf-nested-container--inset">
            <rect
              class="cf-nested-container__frame"
              x="364"
              y="84"
              width="184"
              height="444"
            ></rect>
            <text class="cf-nested-container__label" x="376" y="102">
              Project: networking-hub
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="680"
              y="48"
              width="464"
              height="480"
            ></rect>
            <text class="cf-nested-container__label" x="692" y="66">
              Folder: Records team
            </text>
          </g>
          <g class="cf-nested-container cf-nested-container--inset">
            <rect
              class="cf-nested-container__frame"
              x="696"
              y="84"
              width="432"
              height="428"
            ></rect>
            <text class="cf-nested-container__label" x="708" y="102">
              Project: records-booking-prod
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="680"
              y="560"
              width="464"
              height="240"
            ></rect>
            <text class="cf-nested-container__label" x="692" y="578">
              Folder: Storefront team
            </text>
          </g>
          <g class="cf-nested-container cf-nested-container--inset">
            <rect
              class="cf-nested-container__frame"
              x="696"
              y="596"
              width="432"
              height="188"
            ></rect>
            <text class="cf-nested-container__label" x="708" y="614">
              Project: storefront-portal-prod
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M112 208 L112 288"
              marker-end="url(#as2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M192 320 L376 320"
              marker-start="url(#as2-bidir)"
              marker-end="url(#as2-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M456 352 L456 416"
              marker-end="url(#as2-flow)"
            ></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M524 448 L612 448 Q620 448 620 440 L620 200 Q620 192 628 192 L712 192"
              marker-end="url(#as2-dep)"
            ></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M620 448 L620 672 Q620 680 628 680 L712 680"
              marker-end="url(#as2-dep)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M872 192 L920 192"
              marker-end="url(#as2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1000 224 L1000 320"
              marker-end="url(#as2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M936 224 L936 264 Q936 272 928 272 L800 272 Q792 272 792 280 L792 320"
              marker-end="url(#as2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M872 680 L920 680"
              marker-end="url(#as2-flow)"
            ></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M192 672 L448 672 Q456 672 456 664 L456 528"
              marker-end="url(#as2-dep)"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="38"
              y="138"
              width="160"
              height="64"
            ></rect>
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="32"
              y="144"
              width="160"
              height="64"
            ></rect>
            <svg x="46" y="165" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="132" y="153.5">
              Team users
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="169.5"
            >
              Records and
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="184.5"
            >
              Storefront
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="199.5"
            >
              staff
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="32"
              y="288"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="112" y="304">
              Corporate core
            </text>
            <text class="cf-connector__label" x="112" y="321">router</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="112"
              y="337"
            >
              10.10.0.0/16
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="32"
              y="640"
              width="160"
              height="64"
            ></rect>
            <svg x="46" y="661" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="132" y="664.5">
              Platform team
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="680.5"
            >
              Platform owners
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="376"
              y="288"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="456" y="312.5">
              VPN gateway
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="456"
              y="328.5"
            >
              Region one
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="376"
              y="416"
              width="148"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="450" y="432">
              Shared network
            </text>
            <text class="cf-connector__label" x="450" y="449">hub</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="450"
              y="465"
            >
              10.20.0.0/20
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="712"
              y="160"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="792" y="184.5">
              Access proxy
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="792"
              y="200.5"
            >
              Managed service
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="920"
              y="160"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1000" y="184.5">
              Booking service
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1000"
              y="200.5"
            >
              Container service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 329 A80 9 0 0 1 1080 329 V391 A80 9 0 0 1 920 391 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 329 A80 9 0 0 0 1080 329"
            ></path>
            <text class="cf-connector__label" x="1000" y="357.5">
              Booking database
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1000"
              y="373.5"
            >
              Database service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M712 329 A80 9 0 0 1 872 329 V391 A80 9 0 0 1 712 391 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M712 329 A80 9 0 0 0 872 329"
            ></path>
            <text class="cf-connector__label" x="792" y="357.5">
              Data warehouse
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="792"
              y="373.5"
            >
              Booking analytics
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="712"
              y="648"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="792" y="672.5">
              Storefront portal
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="792"
              y="688.5"
            >
              Container service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 649 A80 9 0 0 1 1080 649 V711 A80 9 0 0 1 920 711 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 649 A80 9 0 0 0 1080 649"
            ></path>
            <text class="cf-connector__label" x="1000" y="669">Storefront</text>
            <text class="cf-connector__label" x="1000" y="686">database</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1000"
              y="702"
            >
              Database service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M843 150 H862 A10 10 0 0 1 862 170 H843 A10 10 0 0 1 843 150 Z"
            ></path>
            <text class="cf-connector__label" x="852.5" y="160">New</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="239.3"
              y="286"
              width="73.4"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="276" y="296">IPSec VPN</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="576.7"
              y="310"
              width="86.6"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="620" y="320">Peering</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="345.4"
              y="662"
              width="93.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="392" y="672">
              Provisioning
            </text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="112" cy="248" r="12"></circle>
            <text class="cf-connector__step-number" x="112" y="248">1</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="276" cy="320" r="12"></circle>
            <text class="cf-connector__step-number" x="276" y="320">2</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="456" cy="384" r="12"></circle>
            <text class="cf-connector__step-number" x="456" y="384">3</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="620" cy="256" r="12"></circle>
            <text class="cf-connector__step-number" x="620" y="256">4</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="896" cy="192" r="12"></circle>
            <text class="cf-connector__step-number" x="896" y="192">5</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="1000" cy="272" r="12"></circle>
            <text class="cf-connector__step-number" x="1000" y="272">6</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="792" cy="272" r="12"></circle>
            <text class="cf-connector__step-number" x="792" y="272">7</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="620" cy="560" r="12"></circle>
            <text class="cf-connector__step-number" x="620" y="560">8</text>
          </g>
        </svg>
      </div>
      <div class="cf-architecture-sheet__side">
        <div class="cf-stack cf-stack--tight">
          <h3 class="cf-subheading">Flow</h3>
          <ol class="cf-ordered-list">
            <li class="cf-ordered-list__item">
              Team users connect from the corporate network.
            </li>
            <li class="cf-ordered-list__item">
              An VPN tunnel carries the traffic to the networking project.
            </li>
            <li class="cf-ordered-list__item">
              The VPN gateway passes the traffic to the shared network hub.
            </li>
            <li class="cf-ordered-list__item">
              Peering routes the traffic to the Records production project.
            </li>
            <li class="cf-ordered-list__item">
              The access proxy checks the user and forwards the request.
            </li>
            <li class="cf-ordered-list__item">
              The Booking service reads and writes the Booking database.
            </li>
            <li class="cf-ordered-list__item">
              The Booking service loads booking data into the data warehouse.
            </li>
            <li class="cf-ordered-list__item">
              Peering also routes traffic to the Storefront portal.
            </li>
          </ol>
        </div>
        <div class="cf-stack cf-stack--tight">
          <h3 class="cf-subheading">Notes</h3>
          <svg
            class="cf-architecture-sheet__canvas"
            viewBox="0 0 424 207"
            role="img"
            aria-label="Note 1: Each team folder holds one project for each workload and environment. Note 2: Peering is created from the project request by the bootstrap pipeline. Note 3: The Booking analytics dataset is read only for team analysts."
            focusable="false"
          >
            <g class="cf-annotation-note">
              <path
                class="cf-annotation-note__shape"
                d="M0 0 H410 L424 14 V62 H0 Z"
              ></path>
              <path class="cf-annotation-note__fold" d="M410 0 V14 H424 Z"></path>
              <text class="cf-annotation-note__index" x="10" y="16">
                Note 1
              </text>
              <text class="cf-annotation-note__text" x="10" y="34">
                Each team folder holds one project for each workload and
              </text>
              <text class="cf-annotation-note__text" x="10" y="49">
                environment.
              </text>
            </g>
            <g class="cf-annotation-note">
              <path
                class="cf-annotation-note__shape"
                d="M0 74 H410 L424 88 V136 H0 Z"
              ></path>
              <path class="cf-annotation-note__fold" d="M410 74 V88 H424 Z"></path>
              <text class="cf-annotation-note__index" x="10" y="90">
                Note 2
              </text>
              <text class="cf-annotation-note__text" x="10" y="108">
                Peering is created from the project request by the bootstrap
              </text>
              <text class="cf-annotation-note__text" x="10" y="123">
                pipeline.
              </text>
            </g>
            <g class="cf-annotation-note">
              <path
                class="cf-annotation-note__shape"
                d="M0 148 H410 L424 162 V195 H0 Z"
              ></path>
              <path class="cf-annotation-note__fold" d="M410 148 V162 H424 Z"></path>
              <text class="cf-annotation-note__index" x="10" y="164">
                Note 3
              </text>
              <text class="cf-annotation-note__text" x="10" y="182">
                The Booking analytics dataset is read only for team analysts.
              </text>
            </g>
          </svg>
        </div>
        <div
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
            </ul>
          </div>
          <div class="cf-diagram-legend__group">
            <p class="cf-diagram-legend__title">Connectors</p>
            <ul
              class="cf-diagram-legend__list"
              role="list"
              aria-label="Connectors"
            >
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <marker
                      id="as2l-flow-flow"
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
                      marker-end="url(#as2l-flow-flow)"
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
                      id="as2l-bidirectional-bidir"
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
                      marker-start="url(#as2l-bidirectional-bidir)"
                      marker-end="url(#as2l-bidirectional-bidir)"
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
                  <defs>
                    <marker
                      id="as2l-dependency-dep"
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
                      marker-end="url(#as2l-dependency-dep)"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Dependency</span>
              </li>
            </ul>
          </div>
          <div class="cf-diagram-legend__group">
            <p class="cf-diagram-legend__title">Boundaries</p>
            <ul
              class="cf-diagram-legend__list"
              role="list"
              aria-label="Boundaries"
            >
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-boundary cf-boundary--brand">
                    <rect
                      class="cf-boundary__frame"
                      x="2"
                      y="3"
                      width="48"
                      height="20"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">
                  Corporate environment
                </span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-boundary">
                    <rect
                      class="cf-boundary__frame"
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
                  <g class="cf-nested-container">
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
            <ul
              class="cf-diagram-legend__list"
              role="list"
              aria-label="Markers"
            >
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
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-annotation-note">
                    <path
                      class="cf-annotation-note__shape"
                      d="M10 3H34L42 11V23H10Z"
                    ></path>
                    <path class="cf-annotation-note__fold" d="M34 3V11H42Z"></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Note</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="cf-architecture-sheet__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Network path from team networks to workloads in the landing zone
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
            <dd class="cf-drawing-title-block__field-value">2026-11-12</dd>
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
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},u={name:`Numbered sheets`,args:{innerHTML:`<div
  class="cf-architecture-sheet"
  role="region"
  tabindex="0"
  aria-label="Architecture sheet, 17 by 11 inch landscape. Scroll sideways to see all of it."
>
  <div class="cf-architecture-sheet__sheet">
    <div class="cf-architecture-sheet__body">
      <div class="cf-architecture-sheet__drawing">
        <svg
          class="cf-architecture-sheet__canvas"
          viewBox="-4 -4 1176 848"
          role="img"
          aria-label="Network path from team networks to workloads in the landing zone. Team users connect from the corporate network over an VPN tunnel to the networking project. Peering then routes the traffic to the Records production project and the Storefront production project."
          focusable="false"
        >
          <defs>
            <marker
              id="as3-flow"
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
              id="as3-event"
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
              id="as3-dep"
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
              id="as3-bidir"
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
          <g class="cf-boundary">
            <rect
              class="cf-boundary__frame"
              x="0"
              y="96"
              width="224"
              height="448"
            ></rect>
            <text class="cf-boundary__label" x="14" y="116">
              Corporate on-premises network
            </text>
          </g>
          <g class="cf-boundary cf-boundary--brand">
            <rect
              class="cf-boundary__frame"
              x="328"
              y="0"
              width="840"
              height="840"
            ></rect>
            <text class="cf-boundary__label" x="342" y="20">
              Cloud organization (Platform team)
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="352"
              y="48"
              width="208"
              height="496"
            ></rect>
            <text class="cf-nested-container__label" x="364" y="66">
              Folder: Networking
            </text>
          </g>
          <g class="cf-nested-container cf-nested-container--inset">
            <rect
              class="cf-nested-container__frame"
              x="364"
              y="84"
              width="184"
              height="444"
            ></rect>
            <text class="cf-nested-container__label" x="376" y="102">
              Project: networking-hub
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="680"
              y="48"
              width="464"
              height="480"
            ></rect>
            <text class="cf-nested-container__label" x="692" y="66">
              Folder: Records team
            </text>
          </g>
          <g class="cf-nested-container cf-nested-container--inset">
            <rect
              class="cf-nested-container__frame"
              x="696"
              y="84"
              width="432"
              height="428"
            ></rect>
            <text class="cf-nested-container__label" x="708" y="102">
              Project: records-booking-prod
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="680"
              y="560"
              width="464"
              height="240"
            ></rect>
            <text class="cf-nested-container__label" x="692" y="578">
              Folder: Storefront team
            </text>
          </g>
          <g class="cf-nested-container cf-nested-container--inset">
            <rect
              class="cf-nested-container__frame"
              x="696"
              y="596"
              width="432"
              height="188"
            ></rect>
            <text class="cf-nested-container__label" x="708" y="614">
              Project: storefront-portal-prod
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M112 208 L112 288"
              marker-end="url(#as3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M192 320 L376 320"
              marker-start="url(#as3-bidir)"
              marker-end="url(#as3-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M456 352 L456 416"
              marker-end="url(#as3-flow)"
            ></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M524 448 L612 448 Q620 448 620 440 L620 200 Q620 192 628 192 L712 192"
              marker-end="url(#as3-dep)"
            ></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M620 448 L620 672 Q620 680 628 680 L712 680"
              marker-end="url(#as3-dep)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M872 192 L920 192"
              marker-end="url(#as3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1000 224 L1000 320"
              marker-end="url(#as3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M936 224 L936 264 Q936 272 928 272 L800 272 Q792 272 792 280 L792 320"
              marker-end="url(#as3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M872 680 L920 680"
              marker-end="url(#as3-flow)"
            ></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M192 672 L448 672 Q456 672 456 664 L456 528"
              marker-end="url(#as3-dep)"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="38"
              y="138"
              width="160"
              height="64"
            ></rect>
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="32"
              y="144"
              width="160"
              height="64"
            ></rect>
            <svg x="46" y="165" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="132" y="153.5">
              Team users
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="169.5"
            >
              Records and
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="184.5"
            >
              Storefront
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="199.5"
            >
              staff
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="32"
              y="288"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="112" y="304">
              Corporate core
            </text>
            <text class="cf-connector__label" x="112" y="321">router</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="112"
              y="337"
            >
              10.10.0.0/16
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="32"
              y="640"
              width="160"
              height="64"
            ></rect>
            <svg x="46" y="661" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="132" y="664.5">
              Platform team
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="132"
              y="680.5"
            >
              Platform owners
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="376"
              y="288"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="456" y="312.5">
              VPN gateway
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="456"
              y="328.5"
            >
              Region one
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="376"
              y="416"
              width="148"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="450" y="432">
              Shared network
            </text>
            <text class="cf-connector__label" x="450" y="449">hub</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="450"
              y="465"
            >
              10.20.0.0/20
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="712"
              y="160"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="792" y="184.5">
              Access proxy
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="792"
              y="200.5"
            >
              Managed service
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="920"
              y="160"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1000" y="184.5">
              Booking service
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1000"
              y="200.5"
            >
              Container service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 329 A80 9 0 0 1 1080 329 V391 A80 9 0 0 1 920 391 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 329 A80 9 0 0 0 1080 329"
            ></path>
            <text class="cf-connector__label" x="1000" y="357.5">
              Booking database
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1000"
              y="373.5"
            >
              Database service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M712 329 A80 9 0 0 1 872 329 V391 A80 9 0 0 1 712 391 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M712 329 A80 9 0 0 0 872 329"
            ></path>
            <text class="cf-connector__label" x="792" y="357.5">
              Data warehouse
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="792"
              y="373.5"
            >
              Booking analytics
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="712"
              y="648"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="792" y="672.5">
              Storefront portal
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="792"
              y="688.5"
            >
              Container service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 649 A80 9 0 0 1 1080 649 V711 A80 9 0 0 1 920 711 Z"
            ></path>
            <path
              style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 649 A80 9 0 0 0 1080 649"
            ></path>
            <text class="cf-connector__label" x="1000" y="669">Storefront</text>
            <text class="cf-connector__label" x="1000" y="686">database</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1000"
              y="702"
            >
              Database service
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M843 150 H862 A10 10 0 0 1 862 170 H843 A10 10 0 0 1 843 150 Z"
            ></path>
            <text class="cf-connector__label" x="852.5" y="160">New</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="239.3"
              y="286"
              width="73.4"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="276" y="296">IPSec VPN</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="576.7"
              y="310"
              width="86.6"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="620" y="320">Peering</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="345.4"
              y="662"
              width="93.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="392" y="672">
              Provisioning
            </text>
          </g>
          <g class="cf-annotation-note">
            <text
              class="cf-annotation-note__text"
              x="1128"
              y="828"
              style="text-anchor: end"
            >
              To sheet 2: Operations project and logging
            </text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="112" cy="248" r="12"></circle>
            <text class="cf-connector__step-number" x="112" y="248">1</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="276" cy="320" r="12"></circle>
            <text class="cf-connector__step-number" x="276" y="320">2</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="456" cy="384" r="12"></circle>
            <text class="cf-connector__step-number" x="456" y="384">3</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="620" cy="256" r="12"></circle>
            <text class="cf-connector__step-number" x="620" y="256">4</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="896" cy="192" r="12"></circle>
            <text class="cf-connector__step-number" x="896" y="192">5</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="1000" cy="272" r="12"></circle>
            <text class="cf-connector__step-number" x="1000" y="272">6</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="792" cy="272" r="12"></circle>
            <text class="cf-connector__step-number" x="792" y="272">7</text>
          </g>
          <g class="cf-connector">
            <circle class="cf-connector__step-circle" cx="620" cy="560" r="12"></circle>
            <text class="cf-connector__step-number" x="620" y="560">8</text>
          </g>
        </svg>
      </div>
      <div class="cf-architecture-sheet__side">
        <div class="cf-stack cf-stack--tight">
          <h3 class="cf-subheading">Flow</h3>
          <ol class="cf-ordered-list">
            <li class="cf-ordered-list__item">
              Team users connect from the corporate network.
            </li>
            <li class="cf-ordered-list__item">
              An VPN tunnel carries the traffic to the networking project.
            </li>
            <li class="cf-ordered-list__item">
              The VPN gateway passes the traffic to the shared network hub.
            </li>
            <li class="cf-ordered-list__item">
              Peering routes the traffic to the Records production project.
            </li>
            <li class="cf-ordered-list__item">
              The access proxy checks the user and forwards the request.
            </li>
            <li class="cf-ordered-list__item">
              The Booking service reads and writes the Booking database.
            </li>
            <li class="cf-ordered-list__item">
              The Booking service loads booking data into the data warehouse.
            </li>
            <li class="cf-ordered-list__item">
              Peering also routes traffic to the Storefront portal.
            </li>
          </ol>
        </div>
        <div class="cf-stack cf-stack--tight">
          <h3 class="cf-subheading">Notes</h3>
          <svg
            class="cf-architecture-sheet__canvas"
            viewBox="0 0 424 207"
            role="img"
            aria-label="Note 1: Each team folder holds one project for each workload and environment. Note 2: Peering is created from the project request by the bootstrap pipeline. Note 3: The Booking analytics dataset is read only for team analysts."
            focusable="false"
          >
            <g class="cf-annotation-note">
              <path
                class="cf-annotation-note__shape"
                d="M0 0 H410 L424 14 V62 H0 Z"
              ></path>
              <path class="cf-annotation-note__fold" d="M410 0 V14 H424 Z"></path>
              <text class="cf-annotation-note__index" x="10" y="16">
                Note 1
              </text>
              <text class="cf-annotation-note__text" x="10" y="34">
                Each team folder holds one project for each workload and
              </text>
              <text class="cf-annotation-note__text" x="10" y="49">
                environment.
              </text>
            </g>
            <g class="cf-annotation-note">
              <path
                class="cf-annotation-note__shape"
                d="M0 74 H410 L424 88 V136 H0 Z"
              ></path>
              <path class="cf-annotation-note__fold" d="M410 74 V88 H424 Z"></path>
              <text class="cf-annotation-note__index" x="10" y="90">
                Note 2
              </text>
              <text class="cf-annotation-note__text" x="10" y="108">
                Peering is created from the project request by the bootstrap
              </text>
              <text class="cf-annotation-note__text" x="10" y="123">
                pipeline.
              </text>
            </g>
            <g class="cf-annotation-note">
              <path
                class="cf-annotation-note__shape"
                d="M0 148 H410 L424 162 V195 H0 Z"
              ></path>
              <path class="cf-annotation-note__fold" d="M410 148 V162 H424 Z"></path>
              <text class="cf-annotation-note__index" x="10" y="164">
                Note 3
              </text>
              <text class="cf-annotation-note__text" x="10" y="182">
                The Booking analytics dataset is read only for team analysts.
              </text>
            </g>
          </svg>
        </div>
        <div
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
            </ul>
          </div>
          <div class="cf-diagram-legend__group">
            <p class="cf-diagram-legend__title">Connectors</p>
            <ul
              class="cf-diagram-legend__list"
              role="list"
              aria-label="Connectors"
            >
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <defs>
                    <marker
                      id="as3l-flow-flow"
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
                      marker-end="url(#as3l-flow-flow)"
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
                      id="as3l-bidirectional-bidir"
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
                      marker-start="url(#as3l-bidirectional-bidir)"
                      marker-end="url(#as3l-bidirectional-bidir)"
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
                  <defs>
                    <marker
                      id="as3l-dependency-dep"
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
                      marker-end="url(#as3l-dependency-dep)"
                    ></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Dependency</span>
              </li>
            </ul>
          </div>
          <div class="cf-diagram-legend__group">
            <p class="cf-diagram-legend__title">Boundaries</p>
            <ul
              class="cf-diagram-legend__list"
              role="list"
              aria-label="Boundaries"
            >
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-boundary cf-boundary--brand">
                    <rect
                      class="cf-boundary__frame"
                      x="2"
                      y="3"
                      width="48"
                      height="20"
                    ></rect>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">
                  Corporate environment
                </span>
              </li>
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-boundary">
                    <rect
                      class="cf-boundary__frame"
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
                  <g class="cf-nested-container">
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
            <ul
              class="cf-diagram-legend__list"
              role="list"
              aria-label="Markers"
            >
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
              <li class="cf-diagram-legend__item">
                <svg
                  class="cf-diagram-legend__symbol"
                  viewBox="0 0 52 26"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g class="cf-annotation-note">
                    <path
                      class="cf-annotation-note__shape"
                      d="M10 3H34L42 11V23H10Z"
                    ></path>
                    <path class="cf-annotation-note__fold" d="M34 3V11H42Z"></path>
                  </g>
                </svg>
                <span class="cf-diagram-legend__label">Note</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="cf-architecture-sheet__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Network path from team networks to workloads in the landing zone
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
            <dd class="cf-drawing-title-block__field-value">2026-11-12</dd>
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
            <dd class="cf-drawing-title-block__field-value">1 of 2</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},d=[`Sample1`,`Sample2`,`Sample3`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "In review",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-architecture-sheet\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Architecture sheet, 17 by 11 inch landscape. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-architecture-sheet__sheet\\">\\n    <div class=\\"cf-architecture-sheet__body\\">\\n      <div class=\\"cf-architecture-sheet__drawing\\">\\n        <svg\\n          class=\\"cf-architecture-sheet__canvas\\"\\n          viewBox=\\"-4 -4 1176 848\\"\\n          role=\\"img\\"\\n          aria-label=\\"Network path from team networks to workloads in the landing zone. Team users connect from the corporate network over an VPN tunnel to the networking project. Peering then routes the traffic to the Records production project and the Storefront production project.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"as1-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"as1-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"as1-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"as1-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-boundary\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"0\\"\\n              y=\\"96\\"\\n              width=\\"224\\"\\n              height=\\"448\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"14\\" y=\\"116\\">\\n              Corporate on-premises network\\n            </text>\\n          </g>\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"328\\"\\n              y=\\"0\\"\\n              width=\\"840\\"\\n              height=\\"840\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"342\\" y=\\"20\\">\\n              Cloud organization (Platform team)\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"352\\"\\n              y=\\"48\\"\\n              width=\\"208\\"\\n              height=\\"496\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"364\\" y=\\"66\\">\\n              Folder: Networking\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"364\\"\\n              y=\\"84\\"\\n              width=\\"184\\"\\n              height=\\"444\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"376\\" y=\\"102\\">\\n              Project: networking-hub\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"680\\"\\n              y=\\"48\\"\\n              width=\\"464\\"\\n              height=\\"480\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"692\\" y=\\"66\\">\\n              Folder: Records team\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"696\\"\\n              y=\\"84\\"\\n              width=\\"432\\"\\n              height=\\"428\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"708\\" y=\\"102\\">\\n              Project: records-booking-prod\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"680\\"\\n              y=\\"560\\"\\n              width=\\"464\\"\\n              height=\\"240\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"692\\" y=\\"578\\">\\n              Folder: Storefront team\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"696\\"\\n              y=\\"596\\"\\n              width=\\"432\\"\\n              height=\\"188\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"708\\" y=\\"614\\">\\n              Project: storefront-portal-prod\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M112 208 L112 288\\"\\n              marker-end=\\"url(#as1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M192 320 L376 320\\"\\n              marker-start=\\"url(#as1-bidir)\\"\\n              marker-end=\\"url(#as1-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M456 352 L456 416\\"\\n              marker-end=\\"url(#as1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M524 448 L612 448 Q620 448 620 440 L620 200 Q620 192 628 192 L712 192\\"\\n              marker-end=\\"url(#as1-dep)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M620 448 L620 672 Q620 680 628 680 L712 680\\"\\n              marker-end=\\"url(#as1-dep)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M872 192 L920 192\\"\\n              marker-end=\\"url(#as1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1000 224 L1000 320\\"\\n              marker-end=\\"url(#as1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M936 224 L936 264 Q936 272 928 272 L800 272 Q792 272 792 280 L792 320\\"\\n              marker-end=\\"url(#as1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M872 680 L920 680\\"\\n              marker-end=\\"url(#as1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M192 672 L448 672 Q456 672 456 664 L456 528\\"\\n              marker-end=\\"url(#as1-dep)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"38\\"\\n              y=\\"138\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"32\\"\\n              y=\\"144\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <svg x=\\"46\\" y=\\"165\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"132\\" y=\\"153.5\\">\\n              Team users\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"169.5\\"\\n            >\\n              Records and\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"184.5\\"\\n            >\\n              Storefront\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"199.5\\"\\n            >\\n              staff\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"32\\"\\n              y=\\"288\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"112\\" y=\\"304\\">\\n              Corporate core\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"112\\" y=\\"321\\">router</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"112\\"\\n              y=\\"337\\"\\n            >\\n              10.10.0.0/16\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"32\\"\\n              y=\\"640\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <svg x=\\"46\\" y=\\"661\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"132\\" y=\\"664.5\\">\\n              Platform team\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"680.5\\"\\n            >\\n              Platform owners\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"376\\"\\n              y=\\"288\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"456\\" y=\\"312.5\\">\\n              VPN gateway\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"456\\"\\n              y=\\"328.5\\"\\n            >\\n              Region one\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"376\\"\\n              y=\\"416\\"\\n              width=\\"148\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"450\\" y=\\"432\\">\\n              Shared network\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"450\\" y=\\"449\\">hub</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"450\\"\\n              y=\\"465\\"\\n            >\\n              10.20.0.0/20\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"712\\"\\n              y=\\"160\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"792\\" y=\\"184.5\\">\\n              Access proxy\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"792\\"\\n              y=\\"200.5\\"\\n            >\\n              Managed service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"920\\"\\n              y=\\"160\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"184.5\\">\\n              Booking service\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1000\\"\\n              y=\\"200.5\\"\\n            >\\n              Container service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 329 A80 9 0 0 1 1080 329 V391 A80 9 0 0 1 920 391 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 329 A80 9 0 0 0 1080 329\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"357.5\\">\\n              Booking database\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1000\\"\\n              y=\\"373.5\\"\\n            >\\n              Database service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M712 329 A80 9 0 0 1 872 329 V391 A80 9 0 0 1 712 391 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M712 329 A80 9 0 0 0 872 329\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"792\\" y=\\"357.5\\">\\n              Data warehouse\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"792\\"\\n              y=\\"373.5\\"\\n            >\\n              Booking analytics\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"712\\"\\n              y=\\"648\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"792\\" y=\\"672.5\\">\\n              Storefront portal\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"792\\"\\n              y=\\"688.5\\"\\n            >\\n              Container service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 649 A80 9 0 0 1 1080 649 V711 A80 9 0 0 1 920 711 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 649 A80 9 0 0 0 1080 649\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"669\\">Storefront</text>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"686\\">database</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1000\\"\\n              y=\\"702\\"\\n            >\\n              Database service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M843 150 H862 A10 10 0 0 1 862 170 H843 A10 10 0 0 1 843 150 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"852.5\\" y=\\"160\\">New</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"239.3\\"\\n              y=\\"286\\"\\n              width=\\"73.4\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"276\\" y=\\"296\\">IPSec VPN</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"576.7\\"\\n              y=\\"310\\"\\n              width=\\"86.6\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"620\\" y=\\"320\\">Peering</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"345.4\\"\\n              y=\\"662\\"\\n              width=\\"93.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"392\\" y=\\"672\\">\\n              Provisioning\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"112\\" cy=\\"248\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"112\\" y=\\"248\\">1</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"276\\" cy=\\"320\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"276\\" y=\\"320\\">2</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"456\\" cy=\\"384\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"456\\" y=\\"384\\">3</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"620\\" cy=\\"256\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"620\\" y=\\"256\\">4</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"896\\" cy=\\"192\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"896\\" y=\\"192\\">5</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"1000\\" cy=\\"272\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"1000\\" y=\\"272\\">6</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"792\\" cy=\\"272\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"792\\" y=\\"272\\">7</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"620\\" cy=\\"560\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"620\\" y=\\"560\\">8</text>\\n          </g>\\n        </svg>\\n      </div>\\n      <div class=\\"cf-architecture-sheet__side\\">\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <h3 class=\\"cf-subheading\\">Flow</h3>\\n          <ol class=\\"cf-ordered-list\\">\\n            <li class=\\"cf-ordered-list__item\\">\\n              Team users connect from the corporate network.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              An VPN tunnel carries the traffic to the networking project.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The VPN gateway passes the traffic to the shared network hub.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              Peering routes the traffic to the Records production project.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The access proxy checks the user and forwards the request.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The Booking service reads and writes the Booking database.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The Booking service loads booking data into the data warehouse.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              Peering also routes traffic to the Storefront portal.\\n            </li>\\n          </ol>\\n        </div>\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <h3 class=\\"cf-subheading\\">Notes</h3>\\n          <svg\\n            class=\\"cf-architecture-sheet__canvas\\"\\n            viewBox=\\"0 0 424 207\\"\\n            role=\\"img\\"\\n            aria-label=\\"Note 1: Each team folder holds one project for each workload and environment. Note 2: Peering is created from the project request by the bootstrap pipeline. Note 3: The Booking analytics dataset is read only for team analysts.\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-annotation-note\\">\\n              <path\\n                class=\\"cf-annotation-note__shape\\"\\n                d=\\"M0 0 H410 L424 14 V62 H0 Z\\"\\n              ></path>\\n              <path class=\\"cf-annotation-note__fold\\" d=\\"M410 0 V14 H424 Z\\"></path>\\n              <text class=\\"cf-annotation-note__index\\" x=\\"10\\" y=\\"16\\">\\n                Note 1\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"34\\">\\n                Each team folder holds one project for each workload and\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"49\\">\\n                environment.\\n              </text>\\n            </g>\\n            <g class=\\"cf-annotation-note\\">\\n              <path\\n                class=\\"cf-annotation-note__shape\\"\\n                d=\\"M0 74 H410 L424 88 V136 H0 Z\\"\\n              ></path>\\n              <path class=\\"cf-annotation-note__fold\\" d=\\"M410 74 V88 H424 Z\\"></path>\\n              <text class=\\"cf-annotation-note__index\\" x=\\"10\\" y=\\"90\\">\\n                Note 2\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"108\\">\\n                Peering is created from the project request by the bootstrap\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"123\\">\\n                pipeline.\\n              </text>\\n            </g>\\n            <g class=\\"cf-annotation-note\\">\\n              <path\\n                class=\\"cf-annotation-note__shape\\"\\n                d=\\"M0 148 H410 L424 162 V195 H0 Z\\"\\n              ></path>\\n              <path class=\\"cf-annotation-note__fold\\" d=\\"M410 148 V162 H424 Z\\"></path>\\n              <text class=\\"cf-annotation-note__index\\" x=\\"10\\" y=\\"164\\">\\n                Note 3\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"182\\">\\n                The Booking analytics dataset is read only for team analysts.\\n              </text>\\n            </g>\\n          </svg>\\n        </div>\\n        <div\\n          class=\\"cf-diagram-legend cf-diagram-legend--stacked\\"\\n          role=\\"group\\"\\n          aria-label=\\"Diagram legend\\"\\n        >\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n            <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"4\\"\\n                      width=\\"48\\"\\n                      height=\\"18\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Service</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"2\\"\\n                      width=\\"48\\"\\n                      height=\\"22\\"\\n                    ></rect>\\n                    <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n                      <svg\\n                        color=\\"var(--cf-color-text-secondary)\\"\\n                        viewBox=\\"0 0 24 24\\"\\n                        fill=\\"none\\"\\n                        stroke=\\"currentColor\\"\\n                        style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                        role=\\"presentation\\"\\n                        aria-hidden=\\"true\\"\\n                        focusable=\\"false\\"\\n                      >\\n                        <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                        <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n                      </svg>\\n                    </svg>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n                    ></path>\\n                    <path\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n              </li>\\n            </ul>\\n          </div>\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list\\"\\n              role=\\"list\\"\\n              aria-label=\\"Connectors\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"as1l-flow-flow\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M2 13 L48 13\\"\\n                      marker-end=\\"url(#as1l-flow-flow)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"as1l-bidirectional-bidir\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M6 13 L46 13\\"\\n                      marker-start=\\"url(#as1l-bidirectional-bidir)\\"\\n                      marker-end=\\"url(#as1l-bidirectional-bidir)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"as1l-dependency-dep\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector cf-connector--dotted\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M2 13 L48 13\\"\\n                      marker-end=\\"url(#as1l-dependency-dep)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Dependency</span>\\n              </li>\\n            </ul>\\n          </div>\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list\\"\\n              role=\\"list\\"\\n              aria-label=\\"Boundaries\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-boundary cf-boundary--brand\\">\\n                    <rect\\n                      class=\\"cf-boundary__frame\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">\\n                  Corporate environment\\n                </span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-boundary\\">\\n                    <rect\\n                      class=\\"cf-boundary__frame\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-nested-container\\">\\n                    <rect\\n                      class=\\"cf-nested-container__frame\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Folder or project</span>\\n              </li>\\n            </ul>\\n          </div>\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Markers</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list\\"\\n              role=\\"list\\"\\n              aria-label=\\"Markers\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <circle\\n                      class=\\"cf-connector__step-circle\\"\\n                      cx=\\"26\\"\\n                      cy=\\"13\\"\\n                      r=\\"10\\"\\n                    ></circle>\\n                    <text class=\\"cf-connector__step-number\\" x=\\"26\\" y=\\"13\\">\\n                      1\\n                    </text>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Step number</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-annotation-note\\">\\n                    <path\\n                      class=\\"cf-annotation-note__shape\\"\\n                      d=\\"M10 3H34L42 11V23H10Z\\"\\n                    ></path>\\n                    <path class=\\"cf-annotation-note__fold\\" d=\\"M34 3V11H42Z\\"></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Note</span>\\n              </li>\\n            </ul>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-architecture-sheet__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Network path from team networks to workloads in the landing zone\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Greenfield landing zone\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">In review</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">0.3.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Approved single sheet",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-architecture-sheet\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Architecture sheet, 17 by 11 inch landscape. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-architecture-sheet__sheet\\">\\n    <div class=\\"cf-architecture-sheet__body\\">\\n      <div class=\\"cf-architecture-sheet__drawing\\">\\n        <svg\\n          class=\\"cf-architecture-sheet__canvas\\"\\n          viewBox=\\"-4 -4 1176 848\\"\\n          role=\\"img\\"\\n          aria-label=\\"Network path from team networks to workloads in the landing zone. Team users connect from the corporate network over an VPN tunnel to the networking project. Peering then routes the traffic to the Records production project and the Storefront production project.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"as2-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"as2-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"as2-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"as2-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-boundary\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"0\\"\\n              y=\\"96\\"\\n              width=\\"224\\"\\n              height=\\"448\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"14\\" y=\\"116\\">\\n              Corporate on-premises network\\n            </text>\\n          </g>\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"328\\"\\n              y=\\"0\\"\\n              width=\\"840\\"\\n              height=\\"840\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"342\\" y=\\"20\\">\\n              Cloud organization (Platform team)\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"352\\"\\n              y=\\"48\\"\\n              width=\\"208\\"\\n              height=\\"496\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"364\\" y=\\"66\\">\\n              Folder: Networking\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"364\\"\\n              y=\\"84\\"\\n              width=\\"184\\"\\n              height=\\"444\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"376\\" y=\\"102\\">\\n              Project: networking-hub\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"680\\"\\n              y=\\"48\\"\\n              width=\\"464\\"\\n              height=\\"480\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"692\\" y=\\"66\\">\\n              Folder: Records team\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"696\\"\\n              y=\\"84\\"\\n              width=\\"432\\"\\n              height=\\"428\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"708\\" y=\\"102\\">\\n              Project: records-booking-prod\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"680\\"\\n              y=\\"560\\"\\n              width=\\"464\\"\\n              height=\\"240\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"692\\" y=\\"578\\">\\n              Folder: Storefront team\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"696\\"\\n              y=\\"596\\"\\n              width=\\"432\\"\\n              height=\\"188\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"708\\" y=\\"614\\">\\n              Project: storefront-portal-prod\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M112 208 L112 288\\"\\n              marker-end=\\"url(#as2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M192 320 L376 320\\"\\n              marker-start=\\"url(#as2-bidir)\\"\\n              marker-end=\\"url(#as2-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M456 352 L456 416\\"\\n              marker-end=\\"url(#as2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M524 448 L612 448 Q620 448 620 440 L620 200 Q620 192 628 192 L712 192\\"\\n              marker-end=\\"url(#as2-dep)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M620 448 L620 672 Q620 680 628 680 L712 680\\"\\n              marker-end=\\"url(#as2-dep)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M872 192 L920 192\\"\\n              marker-end=\\"url(#as2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1000 224 L1000 320\\"\\n              marker-end=\\"url(#as2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M936 224 L936 264 Q936 272 928 272 L800 272 Q792 272 792 280 L792 320\\"\\n              marker-end=\\"url(#as2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M872 680 L920 680\\"\\n              marker-end=\\"url(#as2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M192 672 L448 672 Q456 672 456 664 L456 528\\"\\n              marker-end=\\"url(#as2-dep)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"38\\"\\n              y=\\"138\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"32\\"\\n              y=\\"144\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <svg x=\\"46\\" y=\\"165\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"132\\" y=\\"153.5\\">\\n              Team users\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"169.5\\"\\n            >\\n              Records and\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"184.5\\"\\n            >\\n              Storefront\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"199.5\\"\\n            >\\n              staff\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"32\\"\\n              y=\\"288\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"112\\" y=\\"304\\">\\n              Corporate core\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"112\\" y=\\"321\\">router</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"112\\"\\n              y=\\"337\\"\\n            >\\n              10.10.0.0/16\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"32\\"\\n              y=\\"640\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <svg x=\\"46\\" y=\\"661\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"132\\" y=\\"664.5\\">\\n              Platform team\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"680.5\\"\\n            >\\n              Platform owners\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"376\\"\\n              y=\\"288\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"456\\" y=\\"312.5\\">\\n              VPN gateway\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"456\\"\\n              y=\\"328.5\\"\\n            >\\n              Region one\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"376\\"\\n              y=\\"416\\"\\n              width=\\"148\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"450\\" y=\\"432\\">\\n              Shared network\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"450\\" y=\\"449\\">hub</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"450\\"\\n              y=\\"465\\"\\n            >\\n              10.20.0.0/20\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"712\\"\\n              y=\\"160\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"792\\" y=\\"184.5\\">\\n              Access proxy\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"792\\"\\n              y=\\"200.5\\"\\n            >\\n              Managed service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"920\\"\\n              y=\\"160\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"184.5\\">\\n              Booking service\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1000\\"\\n              y=\\"200.5\\"\\n            >\\n              Container service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 329 A80 9 0 0 1 1080 329 V391 A80 9 0 0 1 920 391 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 329 A80 9 0 0 0 1080 329\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"357.5\\">\\n              Booking database\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1000\\"\\n              y=\\"373.5\\"\\n            >\\n              Database service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M712 329 A80 9 0 0 1 872 329 V391 A80 9 0 0 1 712 391 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M712 329 A80 9 0 0 0 872 329\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"792\\" y=\\"357.5\\">\\n              Data warehouse\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"792\\"\\n              y=\\"373.5\\"\\n            >\\n              Booking analytics\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"712\\"\\n              y=\\"648\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"792\\" y=\\"672.5\\">\\n              Storefront portal\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"792\\"\\n              y=\\"688.5\\"\\n            >\\n              Container service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 649 A80 9 0 0 1 1080 649 V711 A80 9 0 0 1 920 711 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 649 A80 9 0 0 0 1080 649\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"669\\">Storefront</text>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"686\\">database</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1000\\"\\n              y=\\"702\\"\\n            >\\n              Database service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M843 150 H862 A10 10 0 0 1 862 170 H843 A10 10 0 0 1 843 150 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"852.5\\" y=\\"160\\">New</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"239.3\\"\\n              y=\\"286\\"\\n              width=\\"73.4\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"276\\" y=\\"296\\">IPSec VPN</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"576.7\\"\\n              y=\\"310\\"\\n              width=\\"86.6\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"620\\" y=\\"320\\">Peering</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"345.4\\"\\n              y=\\"662\\"\\n              width=\\"93.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"392\\" y=\\"672\\">\\n              Provisioning\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"112\\" cy=\\"248\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"112\\" y=\\"248\\">1</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"276\\" cy=\\"320\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"276\\" y=\\"320\\">2</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"456\\" cy=\\"384\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"456\\" y=\\"384\\">3</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"620\\" cy=\\"256\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"620\\" y=\\"256\\">4</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"896\\" cy=\\"192\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"896\\" y=\\"192\\">5</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"1000\\" cy=\\"272\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"1000\\" y=\\"272\\">6</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"792\\" cy=\\"272\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"792\\" y=\\"272\\">7</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"620\\" cy=\\"560\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"620\\" y=\\"560\\">8</text>\\n          </g>\\n        </svg>\\n      </div>\\n      <div class=\\"cf-architecture-sheet__side\\">\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <h3 class=\\"cf-subheading\\">Flow</h3>\\n          <ol class=\\"cf-ordered-list\\">\\n            <li class=\\"cf-ordered-list__item\\">\\n              Team users connect from the corporate network.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              An VPN tunnel carries the traffic to the networking project.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The VPN gateway passes the traffic to the shared network hub.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              Peering routes the traffic to the Records production project.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The access proxy checks the user and forwards the request.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The Booking service reads and writes the Booking database.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The Booking service loads booking data into the data warehouse.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              Peering also routes traffic to the Storefront portal.\\n            </li>\\n          </ol>\\n        </div>\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <h3 class=\\"cf-subheading\\">Notes</h3>\\n          <svg\\n            class=\\"cf-architecture-sheet__canvas\\"\\n            viewBox=\\"0 0 424 207\\"\\n            role=\\"img\\"\\n            aria-label=\\"Note 1: Each team folder holds one project for each workload and environment. Note 2: Peering is created from the project request by the bootstrap pipeline. Note 3: The Booking analytics dataset is read only for team analysts.\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-annotation-note\\">\\n              <path\\n                class=\\"cf-annotation-note__shape\\"\\n                d=\\"M0 0 H410 L424 14 V62 H0 Z\\"\\n              ></path>\\n              <path class=\\"cf-annotation-note__fold\\" d=\\"M410 0 V14 H424 Z\\"></path>\\n              <text class=\\"cf-annotation-note__index\\" x=\\"10\\" y=\\"16\\">\\n                Note 1\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"34\\">\\n                Each team folder holds one project for each workload and\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"49\\">\\n                environment.\\n              </text>\\n            </g>\\n            <g class=\\"cf-annotation-note\\">\\n              <path\\n                class=\\"cf-annotation-note__shape\\"\\n                d=\\"M0 74 H410 L424 88 V136 H0 Z\\"\\n              ></path>\\n              <path class=\\"cf-annotation-note__fold\\" d=\\"M410 74 V88 H424 Z\\"></path>\\n              <text class=\\"cf-annotation-note__index\\" x=\\"10\\" y=\\"90\\">\\n                Note 2\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"108\\">\\n                Peering is created from the project request by the bootstrap\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"123\\">\\n                pipeline.\\n              </text>\\n            </g>\\n            <g class=\\"cf-annotation-note\\">\\n              <path\\n                class=\\"cf-annotation-note__shape\\"\\n                d=\\"M0 148 H410 L424 162 V195 H0 Z\\"\\n              ></path>\\n              <path class=\\"cf-annotation-note__fold\\" d=\\"M410 148 V162 H424 Z\\"></path>\\n              <text class=\\"cf-annotation-note__index\\" x=\\"10\\" y=\\"164\\">\\n                Note 3\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"182\\">\\n                The Booking analytics dataset is read only for team analysts.\\n              </text>\\n            </g>\\n          </svg>\\n        </div>\\n        <div\\n          class=\\"cf-diagram-legend cf-diagram-legend--stacked\\"\\n          role=\\"group\\"\\n          aria-label=\\"Diagram legend\\"\\n        >\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n            <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"4\\"\\n                      width=\\"48\\"\\n                      height=\\"18\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Service</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"2\\"\\n                      width=\\"48\\"\\n                      height=\\"22\\"\\n                    ></rect>\\n                    <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n                      <svg\\n                        color=\\"var(--cf-color-text-secondary)\\"\\n                        viewBox=\\"0 0 24 24\\"\\n                        fill=\\"none\\"\\n                        stroke=\\"currentColor\\"\\n                        style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                        role=\\"presentation\\"\\n                        aria-hidden=\\"true\\"\\n                        focusable=\\"false\\"\\n                      >\\n                        <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                        <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n                      </svg>\\n                    </svg>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n                    ></path>\\n                    <path\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n              </li>\\n            </ul>\\n          </div>\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list\\"\\n              role=\\"list\\"\\n              aria-label=\\"Connectors\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"as2l-flow-flow\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M2 13 L48 13\\"\\n                      marker-end=\\"url(#as2l-flow-flow)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"as2l-bidirectional-bidir\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M6 13 L46 13\\"\\n                      marker-start=\\"url(#as2l-bidirectional-bidir)\\"\\n                      marker-end=\\"url(#as2l-bidirectional-bidir)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"as2l-dependency-dep\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector cf-connector--dotted\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M2 13 L48 13\\"\\n                      marker-end=\\"url(#as2l-dependency-dep)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Dependency</span>\\n              </li>\\n            </ul>\\n          </div>\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list\\"\\n              role=\\"list\\"\\n              aria-label=\\"Boundaries\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-boundary cf-boundary--brand\\">\\n                    <rect\\n                      class=\\"cf-boundary__frame\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">\\n                  Corporate environment\\n                </span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-boundary\\">\\n                    <rect\\n                      class=\\"cf-boundary__frame\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-nested-container\\">\\n                    <rect\\n                      class=\\"cf-nested-container__frame\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Folder or project</span>\\n              </li>\\n            </ul>\\n          </div>\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Markers</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list\\"\\n              role=\\"list\\"\\n              aria-label=\\"Markers\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <circle\\n                      class=\\"cf-connector__step-circle\\"\\n                      cx=\\"26\\"\\n                      cy=\\"13\\"\\n                      r=\\"10\\"\\n                    ></circle>\\n                    <text class=\\"cf-connector__step-number\\" x=\\"26\\" y=\\"13\\">\\n                      1\\n                    </text>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Step number</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-annotation-note\\">\\n                    <path\\n                      class=\\"cf-annotation-note__shape\\"\\n                      d=\\"M10 3H34L42 11V23H10Z\\"\\n                    ></path>\\n                    <path class=\\"cf-annotation-note__fold\\" d=\\"M34 3V11H42Z\\"></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Note</span>\\n              </li>\\n            </ul>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-architecture-sheet__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Network path from team networks to workloads in the landing zone\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Greenfield landing zone\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Approved</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1.0.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Numbered sheets",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-architecture-sheet\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Architecture sheet, 17 by 11 inch landscape. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-architecture-sheet__sheet\\">\\n    <div class=\\"cf-architecture-sheet__body\\">\\n      <div class=\\"cf-architecture-sheet__drawing\\">\\n        <svg\\n          class=\\"cf-architecture-sheet__canvas\\"\\n          viewBox=\\"-4 -4 1176 848\\"\\n          role=\\"img\\"\\n          aria-label=\\"Network path from team networks to workloads in the landing zone. Team users connect from the corporate network over an VPN tunnel to the networking project. Peering then routes the traffic to the Records production project and the Storefront production project.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"as3-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"as3-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"as3-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"as3-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-boundary\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"0\\"\\n              y=\\"96\\"\\n              width=\\"224\\"\\n              height=\\"448\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"14\\" y=\\"116\\">\\n              Corporate on-premises network\\n            </text>\\n          </g>\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"328\\"\\n              y=\\"0\\"\\n              width=\\"840\\"\\n              height=\\"840\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"342\\" y=\\"20\\">\\n              Cloud organization (Platform team)\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"352\\"\\n              y=\\"48\\"\\n              width=\\"208\\"\\n              height=\\"496\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"364\\" y=\\"66\\">\\n              Folder: Networking\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"364\\"\\n              y=\\"84\\"\\n              width=\\"184\\"\\n              height=\\"444\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"376\\" y=\\"102\\">\\n              Project: networking-hub\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"680\\"\\n              y=\\"48\\"\\n              width=\\"464\\"\\n              height=\\"480\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"692\\" y=\\"66\\">\\n              Folder: Records team\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"696\\"\\n              y=\\"84\\"\\n              width=\\"432\\"\\n              height=\\"428\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"708\\" y=\\"102\\">\\n              Project: records-booking-prod\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"680\\"\\n              y=\\"560\\"\\n              width=\\"464\\"\\n              height=\\"240\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"692\\" y=\\"578\\">\\n              Folder: Storefront team\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"696\\"\\n              y=\\"596\\"\\n              width=\\"432\\"\\n              height=\\"188\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"708\\" y=\\"614\\">\\n              Project: storefront-portal-prod\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M112 208 L112 288\\"\\n              marker-end=\\"url(#as3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M192 320 L376 320\\"\\n              marker-start=\\"url(#as3-bidir)\\"\\n              marker-end=\\"url(#as3-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M456 352 L456 416\\"\\n              marker-end=\\"url(#as3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M524 448 L612 448 Q620 448 620 440 L620 200 Q620 192 628 192 L712 192\\"\\n              marker-end=\\"url(#as3-dep)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M620 448 L620 672 Q620 680 628 680 L712 680\\"\\n              marker-end=\\"url(#as3-dep)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M872 192 L920 192\\"\\n              marker-end=\\"url(#as3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1000 224 L1000 320\\"\\n              marker-end=\\"url(#as3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M936 224 L936 264 Q936 272 928 272 L800 272 Q792 272 792 280 L792 320\\"\\n              marker-end=\\"url(#as3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M872 680 L920 680\\"\\n              marker-end=\\"url(#as3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M192 672 L448 672 Q456 672 456 664 L456 528\\"\\n              marker-end=\\"url(#as3-dep)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"38\\"\\n              y=\\"138\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"32\\"\\n              y=\\"144\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <svg x=\\"46\\" y=\\"165\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"132\\" y=\\"153.5\\">\\n              Team users\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"169.5\\"\\n            >\\n              Records and\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"184.5\\"\\n            >\\n              Storefront\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"199.5\\"\\n            >\\n              staff\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"32\\"\\n              y=\\"288\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"112\\" y=\\"304\\">\\n              Corporate core\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"112\\" y=\\"321\\">router</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"112\\"\\n              y=\\"337\\"\\n            >\\n              10.10.0.0/16\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"32\\"\\n              y=\\"640\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <svg x=\\"46\\" y=\\"661\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"132\\" y=\\"664.5\\">\\n              Platform team\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"132\\"\\n              y=\\"680.5\\"\\n            >\\n              Platform owners\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"376\\"\\n              y=\\"288\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"456\\" y=\\"312.5\\">\\n              VPN gateway\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"456\\"\\n              y=\\"328.5\\"\\n            >\\n              Region one\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"376\\"\\n              y=\\"416\\"\\n              width=\\"148\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"450\\" y=\\"432\\">\\n              Shared network\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"450\\" y=\\"449\\">hub</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"450\\"\\n              y=\\"465\\"\\n            >\\n              10.20.0.0/20\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"712\\"\\n              y=\\"160\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"792\\" y=\\"184.5\\">\\n              Access proxy\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"792\\"\\n              y=\\"200.5\\"\\n            >\\n              Managed service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"920\\"\\n              y=\\"160\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"184.5\\">\\n              Booking service\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1000\\"\\n              y=\\"200.5\\"\\n            >\\n              Container service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 329 A80 9 0 0 1 1080 329 V391 A80 9 0 0 1 920 391 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 329 A80 9 0 0 0 1080 329\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"357.5\\">\\n              Booking database\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1000\\"\\n              y=\\"373.5\\"\\n            >\\n              Database service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M712 329 A80 9 0 0 1 872 329 V391 A80 9 0 0 1 712 391 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M712 329 A80 9 0 0 0 872 329\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"792\\" y=\\"357.5\\">\\n              Data warehouse\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"792\\"\\n              y=\\"373.5\\"\\n            >\\n              Booking analytics\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"712\\"\\n              y=\\"648\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"792\\" y=\\"672.5\\">\\n              Storefront portal\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"792\\"\\n              y=\\"688.5\\"\\n            >\\n              Container service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 649 A80 9 0 0 1 1080 649 V711 A80 9 0 0 1 920 711 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 649 A80 9 0 0 0 1080 649\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"669\\">Storefront</text>\\n            <text class=\\"cf-connector__label\\" x=\\"1000\\" y=\\"686\\">database</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1000\\"\\n              y=\\"702\\"\\n            >\\n              Database service\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M843 150 H862 A10 10 0 0 1 862 170 H843 A10 10 0 0 1 843 150 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"852.5\\" y=\\"160\\">New</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"239.3\\"\\n              y=\\"286\\"\\n              width=\\"73.4\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"276\\" y=\\"296\\">IPSec VPN</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"576.7\\"\\n              y=\\"310\\"\\n              width=\\"86.6\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"620\\" y=\\"320\\">Peering</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"345.4\\"\\n              y=\\"662\\"\\n              width=\\"93.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"392\\" y=\\"672\\">\\n              Provisioning\\n            </text>\\n          </g>\\n          <g class=\\"cf-annotation-note\\">\\n            <text\\n              class=\\"cf-annotation-note__text\\"\\n              x=\\"1128\\"\\n              y=\\"828\\"\\n              style=\\"text-anchor: end\\"\\n            >\\n              To sheet 2: Operations project and logging\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"112\\" cy=\\"248\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"112\\" y=\\"248\\">1</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"276\\" cy=\\"320\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"276\\" y=\\"320\\">2</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"456\\" cy=\\"384\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"456\\" y=\\"384\\">3</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"620\\" cy=\\"256\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"620\\" y=\\"256\\">4</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"896\\" cy=\\"192\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"896\\" y=\\"192\\">5</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"1000\\" cy=\\"272\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"1000\\" y=\\"272\\">6</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"792\\" cy=\\"272\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"792\\" y=\\"272\\">7</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"620\\" cy=\\"560\\" r=\\"12\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"620\\" y=\\"560\\">8</text>\\n          </g>\\n        </svg>\\n      </div>\\n      <div class=\\"cf-architecture-sheet__side\\">\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <h3 class=\\"cf-subheading\\">Flow</h3>\\n          <ol class=\\"cf-ordered-list\\">\\n            <li class=\\"cf-ordered-list__item\\">\\n              Team users connect from the corporate network.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              An VPN tunnel carries the traffic to the networking project.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The VPN gateway passes the traffic to the shared network hub.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              Peering routes the traffic to the Records production project.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The access proxy checks the user and forwards the request.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The Booking service reads and writes the Booking database.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              The Booking service loads booking data into the data warehouse.\\n            </li>\\n            <li class=\\"cf-ordered-list__item\\">\\n              Peering also routes traffic to the Storefront portal.\\n            </li>\\n          </ol>\\n        </div>\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <h3 class=\\"cf-subheading\\">Notes</h3>\\n          <svg\\n            class=\\"cf-architecture-sheet__canvas\\"\\n            viewBox=\\"0 0 424 207\\"\\n            role=\\"img\\"\\n            aria-label=\\"Note 1: Each team folder holds one project for each workload and environment. Note 2: Peering is created from the project request by the bootstrap pipeline. Note 3: The Booking analytics dataset is read only for team analysts.\\"\\n            focusable=\\"false\\"\\n          >\\n            <g class=\\"cf-annotation-note\\">\\n              <path\\n                class=\\"cf-annotation-note__shape\\"\\n                d=\\"M0 0 H410 L424 14 V62 H0 Z\\"\\n              ></path>\\n              <path class=\\"cf-annotation-note__fold\\" d=\\"M410 0 V14 H424 Z\\"></path>\\n              <text class=\\"cf-annotation-note__index\\" x=\\"10\\" y=\\"16\\">\\n                Note 1\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"34\\">\\n                Each team folder holds one project for each workload and\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"49\\">\\n                environment.\\n              </text>\\n            </g>\\n            <g class=\\"cf-annotation-note\\">\\n              <path\\n                class=\\"cf-annotation-note__shape\\"\\n                d=\\"M0 74 H410 L424 88 V136 H0 Z\\"\\n              ></path>\\n              <path class=\\"cf-annotation-note__fold\\" d=\\"M410 74 V88 H424 Z\\"></path>\\n              <text class=\\"cf-annotation-note__index\\" x=\\"10\\" y=\\"90\\">\\n                Note 2\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"108\\">\\n                Peering is created from the project request by the bootstrap\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"123\\">\\n                pipeline.\\n              </text>\\n            </g>\\n            <g class=\\"cf-annotation-note\\">\\n              <path\\n                class=\\"cf-annotation-note__shape\\"\\n                d=\\"M0 148 H410 L424 162 V195 H0 Z\\"\\n              ></path>\\n              <path class=\\"cf-annotation-note__fold\\" d=\\"M410 148 V162 H424 Z\\"></path>\\n              <text class=\\"cf-annotation-note__index\\" x=\\"10\\" y=\\"164\\">\\n                Note 3\\n              </text>\\n              <text class=\\"cf-annotation-note__text\\" x=\\"10\\" y=\\"182\\">\\n                The Booking analytics dataset is read only for team analysts.\\n              </text>\\n            </g>\\n          </svg>\\n        </div>\\n        <div\\n          class=\\"cf-diagram-legend cf-diagram-legend--stacked\\"\\n          role=\\"group\\"\\n          aria-label=\\"Diagram legend\\"\\n        >\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n            <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"4\\"\\n                      width=\\"48\\"\\n                      height=\\"18\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Service</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <rect\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                      x=\\"2\\"\\n                      y=\\"2\\"\\n                      width=\\"48\\"\\n                      height=\\"22\\"\\n                    ></rect>\\n                    <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n                      <svg\\n                        color=\\"var(--cf-color-text-secondary)\\"\\n                        viewBox=\\"0 0 24 24\\"\\n                        fill=\\"none\\"\\n                        stroke=\\"currentColor\\"\\n                        style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                        role=\\"presentation\\"\\n                        aria-hidden=\\"true\\"\\n                        focusable=\\"false\\"\\n                      >\\n                        <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                        <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n                      </svg>\\n                    </svg>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n                    ></path>\\n                    <path\\n                      style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                      d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n              </li>\\n            </ul>\\n          </div>\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list\\"\\n              role=\\"list\\"\\n              aria-label=\\"Connectors\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"as3l-flow-flow\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M2 13 L48 13\\"\\n                      marker-end=\\"url(#as3l-flow-flow)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"as3l-bidirectional-bidir\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M6 13 L46 13\\"\\n                      marker-start=\\"url(#as3l-bidirectional-bidir)\\"\\n                      marker-end=\\"url(#as3l-bidirectional-bidir)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <defs>\\n                    <marker\\n                      id=\\"as3l-dependency-dep\\"\\n                      viewBox=\\"0 0 10 10\\"\\n                      refX=\\"9\\"\\n                      refY=\\"5\\"\\n                      markerWidth=\\"7\\"\\n                      markerHeight=\\"7\\"\\n                      orient=\\"auto-start-reverse\\"\\n                    >\\n                      <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n                    </marker>\\n                  </defs>\\n                  <g class=\\"cf-connector cf-connector--dotted\\">\\n                    <path\\n                      class=\\"cf-connector__line\\"\\n                      d=\\"M2 13 L48 13\\"\\n                      marker-end=\\"url(#as3l-dependency-dep)\\"\\n                    ></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Dependency</span>\\n              </li>\\n            </ul>\\n          </div>\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list\\"\\n              role=\\"list\\"\\n              aria-label=\\"Boundaries\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-boundary cf-boundary--brand\\">\\n                    <rect\\n                      class=\\"cf-boundary__frame\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">\\n                  Corporate environment\\n                </span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-boundary\\">\\n                    <rect\\n                      class=\\"cf-boundary__frame\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-nested-container\\">\\n                    <rect\\n                      class=\\"cf-nested-container__frame\\"\\n                      x=\\"2\\"\\n                      y=\\"3\\"\\n                      width=\\"48\\"\\n                      height=\\"20\\"\\n                    ></rect>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Folder or project</span>\\n              </li>\\n            </ul>\\n          </div>\\n          <div class=\\"cf-diagram-legend__group\\">\\n            <p class=\\"cf-diagram-legend__title\\">Markers</p>\\n            <ul\\n              class=\\"cf-diagram-legend__list\\"\\n              role=\\"list\\"\\n              aria-label=\\"Markers\\"\\n            >\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-connector\\">\\n                    <circle\\n                      class=\\"cf-connector__step-circle\\"\\n                      cx=\\"26\\"\\n                      cy=\\"13\\"\\n                      r=\\"10\\"\\n                    ></circle>\\n                    <text class=\\"cf-connector__step-number\\" x=\\"26\\" y=\\"13\\">\\n                      1\\n                    </text>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Step number</span>\\n              </li>\\n              <li class=\\"cf-diagram-legend__item\\">\\n                <svg\\n                  class=\\"cf-diagram-legend__symbol\\"\\n                  viewBox=\\"0 0 52 26\\"\\n                  aria-hidden=\\"true\\"\\n                  focusable=\\"false\\"\\n                >\\n                  <g class=\\"cf-annotation-note\\">\\n                    <path\\n                      class=\\"cf-annotation-note__shape\\"\\n                      d=\\"M10 3H34L42 11V23H10Z\\"\\n                    ></path>\\n                    <path class=\\"cf-annotation-note__fold\\" d=\\"M34 3V11H42Z\\"></path>\\n                  </g>\\n                </svg>\\n                <span class=\\"cf-diagram-legend__label\\">Note</span>\\n              </li>\\n            </ul>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-architecture-sheet__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Network path from team networks to workloads in the landing zone\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Greenfield landing zone\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">In review</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">0.3.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 2</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...u.parameters?.docs?.source}}}})))()}var oe=t({Sample1:()=>f,Sample2:()=>p,Sample3:()=>m,__namedExportsOrder:()=>ce,default:()=>se}),se,f,p,m,ce;function h(){return(h=e((()=>{n(),se={render:r,title:`Components/Diagram/Boundary`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A boundary is a dashed region that groups nodes inside one trust or ownership zone.

\`.cf-boundary\``}},confection:{guidance:`## When to use

- Show where the company's environment ends and another party's begins.
- Show the company service platform, the company on-premises network, or a vendor network as zones.

## When not to use

- A group of nodes inside one project or folder: use [\`nested-container\`](?path=/docs/components-diagram-nested-container--docs).
- Steps grouped by owner: use [\`swimlane\`](?path=/docs/components-diagram-swimlane--docs).

## Content rules

1. The label states the zone and its owner: "company service platform (Example Company support team)".
2. A zone with no owner says so: "Internet (no owner)".
3. The frame has no fill, so the diagram background shows through.

## Accessibility

- 1.1.1 Non-text content: the drawing has \`role="img"\` and an \`aria-label\` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes. Node borders use [\`color.border.default\`](?path=/story/tokens-colors--all); the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- [\`nested-container\`](?path=/docs/components-diagram-nested-container--docs): a container inside a boundary.
- [\`swimlane\`](?path=/docs/components-diagram-swimlane--docs): a band by owner.`,components:{},events:[]}}},f={name:`Project zone`,args:{innerHTML:`<svg
  viewBox="0 0 400 150"
  width="600"
  height="225"
  role="img"
  aria-label="Boundary: Records production project"
  focusable="false"
>
  <g class="cf-boundary">
    <rect class="cf-boundary__frame" x="10" y="10" width="380" height="130"></rect>
    <text class="cf-boundary__label" x="24" y="30">
      Records production project (Records IT team)
    </text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},p={name:`Corporate environment`,args:{innerHTML:`<svg
  viewBox="0 0 400 150"
  width="600"
  height="225"
  role="img"
  aria-label="Boundary: corporate environment"
  focusable="false"
>
  <g class="cf-boundary cf-boundary--brand">
    <rect class="cf-boundary__frame" x="10" y="10" width="380" height="130"></rect>
    <text class="cf-boundary__label" x="24" y="30">
      Cloud organization (Platform team)
    </text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m={name:`Third-party zone`,args:{innerHTML:`<svg
  viewBox="0 0 400 150"
  width="600"
  height="225"
  role="img"
  aria-label="Boundary: Vendor network"
  focusable="false"
>
  <g class="cf-boundary">
    <rect class="cf-boundary__frame" x="10" y="10" width="380" height="130"></rect>
    <text class="cf-boundary__label" x="24" y="30">
      Vendor network (vendor-operated)
    </text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ce=[`Sample1`,`Sample2`,`Sample3`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Project zone",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 400 150\\"\\n  width=\\"600\\"\\n  height=\\"225\\"\\n  role=\\"img\\"\\n  aria-label=\\"Boundary: Records production project\\"\\n  focusable=\\"false\\"\\n>\\n  <g class=\\"cf-boundary\\">\\n    <rect class=\\"cf-boundary__frame\\" x=\\"10\\" y=\\"10\\" width=\\"380\\" height=\\"130\\"></rect>\\n    <text class=\\"cf-boundary__label\\" x=\\"24\\" y=\\"30\\">\\n      Records production project (Records IT team)\\n    </text>\\n  </g>\\n</svg>"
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
  "name": "Corporate environment",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 400 150\\"\\n  width=\\"600\\"\\n  height=\\"225\\"\\n  role=\\"img\\"\\n  aria-label=\\"Boundary: corporate environment\\"\\n  focusable=\\"false\\"\\n>\\n  <g class=\\"cf-boundary cf-boundary--brand\\">\\n    <rect class=\\"cf-boundary__frame\\" x=\\"10\\" y=\\"10\\" width=\\"380\\" height=\\"130\\"></rect>\\n    <text class=\\"cf-boundary__label\\" x=\\"24\\" y=\\"30\\">\\n      Cloud organization (Platform team)\\n    </text>\\n  </g>\\n</svg>"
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
  "name": "Third-party zone",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 400 150\\"\\n  width=\\"600\\"\\n  height=\\"225\\"\\n  role=\\"img\\"\\n  aria-label=\\"Boundary: Vendor network\\"\\n  focusable=\\"false\\"\\n>\\n  <g class=\\"cf-boundary\\">\\n    <rect class=\\"cf-boundary__frame\\" x=\\"10\\" y=\\"10\\" width=\\"380\\" height=\\"130\\"></rect>\\n    <text class=\\"cf-boundary__label\\" x=\\"24\\" y=\\"30\\">\\n      Vendor network (vendor-operated)\\n    </text>\\n  </g>\\n</svg>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}var le=t({Sample1:()=>_,Sample2:()=>v,Sample3:()=>y,__namedExportsOrder:()=>ue,default:()=>g}),g,_,v,y,ue;function de(){return(de=e((()=>{n(),g={render:r,title:`Components/Diagram/Connector`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},arrows:{control:`select`,options:[`end`,`start`,`both`,`none`],name:`arrows`,description:`Which ends have an arrowhead.`,table:{category:`Settings`,type:{summary:`'end' | 'start' | 'both' | 'none'`},defaultValue:{summary:`"end"`}}},color:{control:`number`,name:`color`,description:`The color of the line: 0 for neutral, or 1 to 8 for a chart color of the brand.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},from:{control:`text`,name:`from`,description:`The id of the element where the connector starts.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},fromSide:{control:`select`,options:[`auto`,`top`,`end`,`bottom`,`start`],name:`fromSide`,description:`The side of the first element where the connector leaves. Without it the connector picks the side.`,table:{category:`Settings`,type:{summary:`NamedSide`,detail:`export type NamedSide = 'auto' | 'top' | 'end' | 'bottom' | 'start';`},defaultValue:{summary:`"auto"`}}},label:{control:`text`,name:`label`,description:`The text on the line.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},line:{control:`select`,options:[`solid`,`dashed`,`dotted`],name:`line`,description:`The line: solid, such as for data that moves; dashed, such as for an event; dotted, such as for a dependency.`,table:{category:`Settings`,type:{summary:`'solid' | 'dashed' | 'dotted'`},defaultValue:{summary:`"solid"`}}},state:{control:`select`,options:[`open`,`closed`,`broken`],name:`state`,description:`Whether the path carries anything: open, closed on purpose, or broken.`,table:{category:`Settings`,type:{summary:`'open' | 'closed' | 'broken'`},defaultValue:{summary:`"open"`}}},step:{control:`number`,name:`step`,description:`The number of a step, in a circle on the line.`,table:{category:`Settings`,type:{summary:`number`}}},to:{control:`text`,name:`to`,description:`The id of the element where the connector ends.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},toSide:{control:`select`,options:[`auto`,`top`,`end`,`bottom`,`start`],name:`toSide`,description:`The side of the second element where the connector arrives. Without it the connector picks the side.`,table:{category:`Settings`,type:{summary:`NamedSide`,detail:`export type NamedSide = 'auto' | 'top' | 'end' | 'bottom' | 'start';`},defaultValue:{summary:`"auto"`}}}},parameters:{docs:{description:{component:"A connector joins two elements of a drawing by their ids: `from` and `to`. An end can be any element, such as a node, a card or a group. The connector finds its path by itself. It bends around every other element that a connector beside it joins, and it is drawn again when an end moves or changes its size. Put the connectors beside the elements they join, in one parent. The nearest box around them that has a `position` is the area they are drawn in. A screen reader hears each connector as one sentence with the names of its ends, its label and its state.\n\n`<cf-connector>`"}},confection:{guidance:`## When to use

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

- [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs): explains the lines of a drawing.
- [\`card\`](?path=/docs/components-cards-card--docs): an end of a connector outside a diagram.`,components:{"cf-connector":{attributes:{arrows:`arrows`,color:`color`,from:`from`,fromSide:`from-side`,label:`label`,line:`line`,state:`state`,step:`step`,to:`to`,toSide:`to-side`},defaults:{arrows:`end`,color:0,from:``,fromSide:`auto`,label:``,line:`solid`,state:`open`,to:``,toSide:`auto`}}},events:[]}}},_={name:`The path of an order, in steps`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},v={name:`Around a box that is in the way, in colors of the brand`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},y={name:`Paths that are closed or broken`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(2, 1fr); min-inline-size: 36rem; row-gap: 4rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ue=[`Sample1`,`Sample2`,`Sample3`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}}})))()}var et=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>nt,default:()=>tt}),tt,b,x,S,nt;function rt(){return(rt=e((()=>{n(),tt={render:r,title:`Components/Diagram/Diagram legend`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A diagram legend is a key that shows each node kind, connector kind, boundary, and marker that a diagram uses, with the same symbol as the diagram.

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
- [\`drawing-title-block\`](?path=/docs/components-diagram-drawing-title-block--docs): placed next to the legend on a sheet.`,components:{},events:[]}}},b={name:`Nodes, connectors, boundaries`,args:{innerHTML:`<div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
          <g class="cf-boundary cf-boundary--brand">
            <rect class="cf-boundary__frame" x="2" y="3" width="48" height="20"></rect>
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
          <g class="cf-boundary">
            <rect class="cf-boundary__frame" x="2" y="3" width="48" height="20"></rect>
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
          <g class="cf-nested-container">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},x={name:`Stacked with markers`,args:{innerHTML:`<div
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
          <g class="cf-boundary cf-boundary--brand">
            <rect class="cf-boundary__frame" x="2" y="3" width="48" height="20"></rect>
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
          <g class="cf-boundary">
            <rect class="cf-boundary__frame" x="2" y="3" width="48" height="20"></rect>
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
          <g class="cf-nested-container">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`Two columns of symbols`,args:{innerHTML:`<div style="max-inline-size: 36rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},nt=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Nodes, connectors, boundaries",
  "args": {
    "innerHTML": "<div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"4\\"\\n              width=\\"48\\"\\n              height=\\"18\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Service</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"2\\"\\n              width=\\"48\\"\\n              height=\\"22\\"\\n            ></rect>\\n            <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"4\\"\\n              width=\\"48\\"\\n              height=\\"18\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">External system</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Connectors\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl1-flow-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl1-flow-flow)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl1-event-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector cf-connector--dashed\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl1-event-event)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Event or trigger</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl1-dependency-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl1-dependency-dep)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Dependency</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl1-bidirectional-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M6 13 L46 13\\"\\n              marker-start=\\"url(#dl1-bidirectional-bidir)\\"\\n              marker-end=\\"url(#dl1-bidirectional-bidir)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Boundaries\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect class=\\"cf-boundary__frame\\" x=\\"2\\" y=\\"3\\" width=\\"48\\" height=\\"20\\"></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Corporate environment</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-boundary\\">\\n            <rect class=\\"cf-boundary__frame\\" x=\\"2\\" y=\\"3\\" width=\\"48\\" height=\\"20\\"></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"2\\"\\n              y=\\"3\\"\\n              width=\\"48\\"\\n              height=\\"20\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Folder or project</span>\\n      </li>\\n    </ul>\\n  </div>\\n</div>"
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
  "name": "Stacked with markers",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-diagram-legend cf-diagram-legend--stacked\\"\\n  role=\\"group\\"\\n  aria-label=\\"Diagram legend\\"\\n>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"4\\"\\n              width=\\"48\\"\\n              height=\\"18\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Service</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"2\\"\\n              width=\\"48\\"\\n              height=\\"22\\"\\n            ></rect>\\n            <svg x=\\"17\\" y=\\"4\\" width=\\"18\\" height=\\"18\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Person or group</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M10 7 A16 5 0 0 1 42 7 V19 A16 5 0 0 1 10 19 Z\\"\\n            ></path>\\n            <path\\n              style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M10 7 A16 5 0 0 0 42 7\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Data store</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"2\\"\\n              y=\\"4\\"\\n              width=\\"48\\"\\n              height=\\"18\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">External system</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Connectors\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl2-flow-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl2-flow-flow)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Data flow</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl2-event-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector cf-connector--dashed\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl2-event-event)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Event or trigger</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl2-dependency-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M2 13 L48 13\\"\\n              marker-end=\\"url(#dl2-dependency-dep)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Dependency</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"dl2-bidirectional-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M6 13 L46 13\\"\\n              marker-start=\\"url(#dl2-bidirectional-bidir)\\"\\n              marker-end=\\"url(#dl2-bidirectional-bidir)\\"\\n            ></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Two-way flow</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Boundaries\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect class=\\"cf-boundary__frame\\" x=\\"2\\" y=\\"3\\" width=\\"48\\" height=\\"20\\"></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Corporate environment</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-boundary\\">\\n            <rect class=\\"cf-boundary__frame\\" x=\\"2\\" y=\\"3\\" width=\\"48\\" height=\\"20\\"></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Other zone</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"2\\"\\n              y=\\"3\\"\\n              width=\\"48\\"\\n              height=\\"20\\"\\n            ></rect>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Folder or project</span>\\n      </li>\\n    </ul>\\n  </div>\\n  <div class=\\"cf-diagram-legend__group\\">\\n    <p class=\\"cf-diagram-legend__title\\">Markers</p>\\n    <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Markers\\">\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <circle class=\\"cf-connector__step-circle\\" cx=\\"26\\" cy=\\"13\\" r=\\"10\\"></circle>\\n            <text class=\\"cf-connector__step-number\\" x=\\"26\\" y=\\"13\\">1</text>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Step number</span>\\n      </li>\\n      <li class=\\"cf-diagram-legend__item\\">\\n        <svg\\n          class=\\"cf-diagram-legend__symbol\\"\\n          viewBox=\\"0 0 52 26\\"\\n          aria-hidden=\\"true\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-annotation-note\\">\\n            <path class=\\"cf-annotation-note__shape\\" d=\\"M10 3H34L42 11V23H10Z\\"></path>\\n            <path class=\\"cf-annotation-note__fold\\" d=\\"M34 3V11H42Z\\"></path>\\n          </g>\\n        </svg>\\n        <span class=\\"cf-diagram-legend__label\\">Note</span>\\n      </li>\\n    </ul>\\n  </div>\\n</div>"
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
}`,...S.parameters?.docs?.source}}}})))()}var it=t({Sample1:()=>C,Sample2:()=>w,Sample3:()=>T,__namedExportsOrder:()=>ot,default:()=>at}),at,C,w,T,ot;function st(){return(st=e((()=>{n(),at={render:r,title:`Components/Diagram/Diagram node`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},badge:{control:`text`,name:`badge`,description:`A small label on the top edge, such as "New".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},color:{control:`number`,name:`color`,description:`The color: 0 for neutral, or 1 to 8 for a chart color of the brand.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},detail:{control:`text`,name:`detail`,description:`A second line, such as the product or the owner.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},emphasis:{control:`select`,options:[`none`,`strong`,`quiet`],name:`emphasis`,description:`How much the node stands out: strong has a thick border, and quiet a gray surface, such as for a system of somebody else.`,table:{category:`Settings`,type:{summary:`'none' | 'strong' | 'quiet'`},defaultValue:{summary:`"none"`}}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The icon before the text.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`}}},label:{control:`text`,name:`label`,description:`The name of the thing.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},retired:{control:`boolean`,name:`retired`,description:'Marks a thing that is no longer in use. Its badge says "Retired" unless `badge` says more.',table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},shape:{control:`select`,options:[`box`,`pill`,`diamond`,`cylinder`,`tube`,`document`,`stack`],name:`shape`,description:`The shape: a box for a system or a step, a pill for a start or an end, a diamond for a decision, a cylinder for stored data, a tube for a queue, a document for a file, a stack for several of the same.`,table:{category:`Settings`,type:{summary:`'box' | 'pill' | 'diamond' | 'cylinder' | 'tube' | 'document' | 'stack'`},defaultValue:{summary:`"box"`}}},status:{control:`select`,options:[`neutral`,`success`,`warning`,`error`,`info`],name:`status`,description:"The meaning of the status. It shows with `status-text`.",table:{category:`Settings`,type:{summary:`StatusTone`,detail:`export type StatusTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';`},defaultValue:{summary:`"neutral"`}}},statusText:{control:`text`,name:`statusText`,description:`The status in a word or two.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-diagram-node slot icon":{name:`icon`,description:`A logo or a picture in place of the icon.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A diagram node is one thing in a drawing: a system, a step, a decision, a person, a document or a store of data. The shape, the icon and the color say what kind it is, and the label names it. It grows with its text. Give it an `id` and join it to others with `connector`.\n\n`<cf-diagram-node>`"}},confection:{guidance:`## When to use

- Show one thing in a diagram: a system, a step, a decision, a person, a document or a store of data.
- Join it to others with [\`connector\`](?path=/docs/components-diagram-connector--docs).

## When not to use

- The item needs a paragraph, a list or a button: use [\`card\`](?path=/docs/components-cards-card--docs). A connector joins cards too.
- A zone around several things: use [\`boundary\`](?path=/docs/components-diagram-boundary--docs) or [\`nested-container\`](?path=/docs/components-diagram-nested-container--docs).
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
- [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs): explains the shapes and the colors of a drawing.`,components:{"cf-diagram-node":{attributes:{badge:`badge`,color:`color`,detail:`detail`,emphasis:`emphasis`,icon:`icon`,label:`label`,retired:`retired`,shape:`shape`,status:`status`,statusText:`status-text`},defaults:{badge:``,color:0,detail:``,emphasis:`none`,label:``,retired:!1,shape:`box`,status:`neutral`,statusText:``}}},events:[]}}},C={name:`Every shape`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(4, 1fr); min-inline-size: 44rem; gap: 2rem; padding: 1rem">
  <cf-diagram-node label="Booking service" detail="Takes orders" icon="server"></cf-diagram-node>
  <cf-diagram-node shape="pill" label="Order arrives"></cf-diagram-node>
  <cf-diagram-node shape="diamond" label="In stock?"></cf-diagram-node>
  <cf-diagram-node shape="cylinder" label="Orders" detail="Database"></cf-diagram-node>
  <cf-diagram-node shape="tube" label="New orders" detail="Queue"></cf-diagram-node>
  <cf-diagram-node shape="document" label="Invoice" detail="PDF"></cf-diagram-node>
  <cf-diagram-node shape="stack" label="Warehouse staff" icon="users"></cf-diagram-node>
  <cf-diagram-node label="Payment company" emphasis="quiet" icon="external"></cf-diagram-node>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},w={name:`A system in colors of the brand, with states`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(3, 1fr); min-inline-size: 44rem; gap: 4rem 5rem; padding: 1.5rem 1rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},T={name:`A decision in a flow`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(4, 1fr); min-inline-size: 48rem; gap: 3rem 4rem; padding: 1rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ot=[`Sample1`,`Sample2`,`Sample3`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}}})))()}var ct=t({Sample1:()=>E,Sample2:()=>D,Sample3:()=>O,__namedExportsOrder:()=>k,default:()=>lt}),lt,E,D,O,k;function A(){return(A=e((()=>{n(),lt={render:r,title:`Components/Diagram/Drawing title block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A drawing title block is a block with the project, status, date, and sheet number of a diagram sheet.

\`.cf-drawing-title-block\``}},confection:{guidance:`## When to use

- Close an architecture sheet, a process flow canvas, or a swimlane canvas.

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
- [\`architecture-sheet\`](?path=/docs/components-diagram-architecture-sheet--docs).`,components:{},events:[]}}},E={name:`In review`,args:{innerHTML:`<div class="cf-drawing-title-block">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},D={name:`Approved`,args:{innerHTML:`<div class="cf-drawing-title-block">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`Superseded sheet`,args:{innerHTML:`<div class="cf-drawing-title-block">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k=[`Sample1`,`Sample2`,`Sample3`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}}})))()}var ut=t({Sample1:()=>M,Sample2:()=>N,Sample3:()=>P,__namedExportsOrder:()=>dt,default:()=>j}),j,M,N,P,dt;function en(){return(en=e((()=>{n(),j={render:r,title:`Components/Diagram/Nested container`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A nested container is a filled container inside a boundary that groups related nodes, such as the nodes of one project.

\`.cf-nested-container\``}},confection:{guidance:`## When to use

- Show a folder or a project inside the organization boundary.

## When not to use

- A zone of trust: use [\`boundary\`](?path=/docs/components-diagram-boundary--docs).
- Steps grouped by owner: use [\`swimlane\`](?path=/docs/components-diagram-swimlane--docs).

## Content rules

1. The label gives the kind and the name: "Folder: Northgate Clinic" or "Project: ngc-patient-portal-prod".
2. Nest at most 3 levels.

## Accessibility

- 1.1.1 Non-text content: the drawing has \`role="img"\` and an \`aria-label\` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes. Node borders use [\`color.border.strong\`](?path=/story/tokens-colors--all), which meets 3:1 against the canvas in both modes.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- [\`boundary\`](?path=/docs/components-diagram-boundary--docs): the outer zone.`,components:{},events:[]}}},M={name:`Folder`,args:{innerHTML:`<svg
  viewBox="0 0 360 160"
  width="540"
  height="240"
  role="img"
  aria-label="Nested container: Folder: Records team"
  focusable="false"
>
  <g class="cf-nested-container">
    <rect
      class="cf-nested-container__frame"
      x="10"
      y="10"
      width="340"
      height="140"
    ></rect>
    <text class="cf-nested-container__label" x="22" y="28">
      Folder: Records team
    </text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},N={name:`Inset project`,args:{innerHTML:`<svg
  viewBox="0 0 360 160"
  width="540"
  height="240"
  role="img"
  aria-label="Nested container: Project: records-booking-prod"
  focusable="false"
>
  <g class="cf-nested-container cf-nested-container--inset">
    <rect
      class="cf-nested-container__frame"
      x="10"
      y="10"
      width="340"
      height="140"
    ></rect>
    <text class="cf-nested-container__label" x="22" y="28">
      Project: records-booking-prod
    </text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},P={name:`Folder with two projects`,args:{innerHTML:`<figure class="cf-figure-and-caption">
  <div
    class="cf-figure-and-caption__media"
    role="region"
    tabindex="0"
    aria-label="Diagram"
  >
    <svg
      class="cf-nested-container__canvas"
      viewBox="0 0 640 320"
      role="img"
      aria-label="The Records team folder holds 2 projects. The production project holds the Booking service and the Booking database. The development project holds the Booking service."
    >
      <defs>
        <marker
          id="nc3-flow"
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
          id="nc3-event"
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
          id="nc3-dep"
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
          id="nc3-bidir"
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
      <g class="cf-boundary cf-boundary--brand">
        <rect class="cf-boundary__frame" x="10" y="10" width="620" height="300"></rect>
        <text class="cf-boundary__label" x="24" y="30">
          Cloud organization (Platform team)
        </text>
      </g>
      <g class="cf-nested-container">
        <rect
          class="cf-nested-container__frame"
          x="30"
          y="44"
          width="580"
          height="250"
        ></rect>
        <text class="cf-nested-container__label" x="42" y="62">
          Folder: Records team
        </text>
      </g>
      <g class="cf-nested-container cf-nested-container--inset">
        <rect
          class="cf-nested-container__frame"
          x="46"
          y="74"
          width="340"
          height="204"
        ></rect>
        <text class="cf-nested-container__label" x="58" y="92">
          Project: records-booking-prod
        </text>
      </g>
      <g class="cf-nested-container cf-nested-container--inset">
        <rect
          class="cf-nested-container__frame"
          x="402"
          y="74"
          width="192"
          height="204"
        ></rect>
        <text class="cf-nested-container__label" x="414" y="92">
          Project: records-booking-dev
        </text>
      </g>
      <g class="cf-connector">
        <path
          class="cf-connector__line"
          d="M142 160 L142 196"
          marker-start="url(#nc3-bidir)"
          marker-end="url(#nc3-bidir)"
        ></path>
      </g>
      <g class="cf-connector">
        <rect
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
          x="62"
          y="104"
          width="160"
          height="56"
        ></rect>
        <text class="cf-connector__label" x="142" y="124.5">
          Booking service
        </text>
        <text
          class="cf-connector__label"
          style="fill: var(--cf-color-text-secondary)"
          x="142"
          y="140.5"
        >
          Container service
        </text>
      </g>
      <g class="cf-connector">
        <path
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
          d="M62 205 A80 9 0 0 1 222 205 V257 A80 9 0 0 1 62 257 Z"
        ></path>
        <path
          style="fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
          d="M62 205 A80 9 0 0 0 222 205"
        ></path>
        <text class="cf-connector__label" x="142" y="228.5">
          Booking database
        </text>
        <text
          class="cf-connector__label"
          style="fill: var(--cf-color-text-secondary)"
          x="142"
          y="244.5"
        >
          Database service
        </text>
      </g>
      <g class="cf-connector">
        <rect
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
          x="418"
          y="104"
          width="160"
          height="64"
        ></rect>
        <text class="cf-connector__label" x="498" y="128.5">
          Booking service
        </text>
        <text
          class="cf-connector__label"
          style="fill: var(--cf-color-text-secondary)"
          x="498"
          y="144.5"
        >
          Container service
        </text>
      </g>
    </svg>
  </div>
  <figcaption class="cf-figure-and-caption__caption cf-caption-text">
    The cloud organization holds the Records team folder. The folder holds a
    production project and a development project. The production project holds
    the Booking service and the Booking database. The development project holds
    a Booking service.
  </figcaption>
</figure>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dt=[`Sample1`,`Sample2`,`Sample3`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Folder",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 360 160\\"\\n  width=\\"540\\"\\n  height=\\"240\\"\\n  role=\\"img\\"\\n  aria-label=\\"Nested container: Folder: Records team\\"\\n  focusable=\\"false\\"\\n>\\n  <g class=\\"cf-nested-container\\">\\n    <rect\\n      class=\\"cf-nested-container__frame\\"\\n      x=\\"10\\"\\n      y=\\"10\\"\\n      width=\\"340\\"\\n      height=\\"140\\"\\n    ></rect>\\n    <text class=\\"cf-nested-container__label\\" x=\\"22\\" y=\\"28\\">\\n      Folder: Records team\\n    </text>\\n  </g>\\n</svg>"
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
  "name": "Inset project",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 360 160\\"\\n  width=\\"540\\"\\n  height=\\"240\\"\\n  role=\\"img\\"\\n  aria-label=\\"Nested container: Project: records-booking-prod\\"\\n  focusable=\\"false\\"\\n>\\n  <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n    <rect\\n      class=\\"cf-nested-container__frame\\"\\n      x=\\"10\\"\\n      y=\\"10\\"\\n      width=\\"340\\"\\n      height=\\"140\\"\\n    ></rect>\\n    <text class=\\"cf-nested-container__label\\" x=\\"22\\" y=\\"28\\">\\n      Project: records-booking-prod\\n    </text>\\n  </g>\\n</svg>"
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
  "name": "Folder with two projects",
  "args": {
    "innerHTML": "<figure class=\\"cf-figure-and-caption\\">\\n  <div\\n    class=\\"cf-figure-and-caption__media\\"\\n    role=\\"region\\"\\n    tabindex=\\"0\\"\\n    aria-label=\\"Diagram\\"\\n  >\\n    <svg\\n      class=\\"cf-nested-container__canvas\\"\\n      viewBox=\\"0 0 640 320\\"\\n      role=\\"img\\"\\n      aria-label=\\"The Records team folder holds 2 projects. The production project holds the Booking service and the Booking database. The development project holds the Booking service.\\"\\n    >\\n      <defs>\\n        <marker\\n          id=\\"nc3-flow\\"\\n          viewBox=\\"0 0 10 10\\"\\n          refX=\\"9\\"\\n          refY=\\"5\\"\\n          markerWidth=\\"7\\"\\n          markerHeight=\\"7\\"\\n          orient=\\"auto-start-reverse\\"\\n        >\\n          <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n        </marker>\\n        <marker\\n          id=\\"nc3-event\\"\\n          viewBox=\\"0 0 10 10\\"\\n          refX=\\"9\\"\\n          refY=\\"5\\"\\n          markerWidth=\\"7\\"\\n          markerHeight=\\"7\\"\\n          orient=\\"auto-start-reverse\\"\\n        >\\n          <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n        </marker>\\n        <marker\\n          id=\\"nc3-dep\\"\\n          viewBox=\\"0 0 10 10\\"\\n          refX=\\"9\\"\\n          refY=\\"5\\"\\n          markerWidth=\\"7\\"\\n          markerHeight=\\"7\\"\\n          orient=\\"auto-start-reverse\\"\\n        >\\n          <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n        </marker>\\n        <marker\\n          id=\\"nc3-bidir\\"\\n          viewBox=\\"0 0 10 10\\"\\n          refX=\\"9\\"\\n          refY=\\"5\\"\\n          markerWidth=\\"7\\"\\n          markerHeight=\\"7\\"\\n          orient=\\"auto-start-reverse\\"\\n        >\\n          <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n        </marker>\\n      </defs>\\n      <g class=\\"cf-boundary cf-boundary--brand\\">\\n        <rect class=\\"cf-boundary__frame\\" x=\\"10\\" y=\\"10\\" width=\\"620\\" height=\\"300\\"></rect>\\n        <text class=\\"cf-boundary__label\\" x=\\"24\\" y=\\"30\\">\\n          Cloud organization (Platform team)\\n        </text>\\n      </g>\\n      <g class=\\"cf-nested-container\\">\\n        <rect\\n          class=\\"cf-nested-container__frame\\"\\n          x=\\"30\\"\\n          y=\\"44\\"\\n          width=\\"580\\"\\n          height=\\"250\\"\\n        ></rect>\\n        <text class=\\"cf-nested-container__label\\" x=\\"42\\" y=\\"62\\">\\n          Folder: Records team\\n        </text>\\n      </g>\\n      <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n        <rect\\n          class=\\"cf-nested-container__frame\\"\\n          x=\\"46\\"\\n          y=\\"74\\"\\n          width=\\"340\\"\\n          height=\\"204\\"\\n        ></rect>\\n        <text class=\\"cf-nested-container__label\\" x=\\"58\\" y=\\"92\\">\\n          Project: records-booking-prod\\n        </text>\\n      </g>\\n      <g class=\\"cf-nested-container cf-nested-container--inset\\">\\n        <rect\\n          class=\\"cf-nested-container__frame\\"\\n          x=\\"402\\"\\n          y=\\"74\\"\\n          width=\\"192\\"\\n          height=\\"204\\"\\n        ></rect>\\n        <text class=\\"cf-nested-container__label\\" x=\\"414\\" y=\\"92\\">\\n          Project: records-booking-dev\\n        </text>\\n      </g>\\n      <g class=\\"cf-connector\\">\\n        <path\\n          class=\\"cf-connector__line\\"\\n          d=\\"M142 160 L142 196\\"\\n          marker-start=\\"url(#nc3-bidir)\\"\\n          marker-end=\\"url(#nc3-bidir)\\"\\n        ></path>\\n      </g>\\n      <g class=\\"cf-connector\\">\\n        <rect\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n          x=\\"62\\"\\n          y=\\"104\\"\\n          width=\\"160\\"\\n          height=\\"56\\"\\n        ></rect>\\n        <text class=\\"cf-connector__label\\" x=\\"142\\" y=\\"124.5\\">\\n          Booking service\\n        </text>\\n        <text\\n          class=\\"cf-connector__label\\"\\n          style=\\"fill: var(--cf-color-text-secondary)\\"\\n          x=\\"142\\"\\n          y=\\"140.5\\"\\n        >\\n          Container service\\n        </text>\\n      </g>\\n      <g class=\\"cf-connector\\">\\n        <path\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n          d=\\"M62 205 A80 9 0 0 1 222 205 V257 A80 9 0 0 1 62 257 Z\\"\\n        ></path>\\n        <path\\n          style=\\"fill: none; stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n          d=\\"M62 205 A80 9 0 0 0 222 205\\"\\n        ></path>\\n        <text class=\\"cf-connector__label\\" x=\\"142\\" y=\\"228.5\\">\\n          Booking database\\n        </text>\\n        <text\\n          class=\\"cf-connector__label\\"\\n          style=\\"fill: var(--cf-color-text-secondary)\\"\\n          x=\\"142\\"\\n          y=\\"244.5\\"\\n        >\\n          Database service\\n        </text>\\n      </g>\\n      <g class=\\"cf-connector\\">\\n        <rect\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n          x=\\"418\\"\\n          y=\\"104\\"\\n          width=\\"160\\"\\n          height=\\"64\\"\\n        ></rect>\\n        <text class=\\"cf-connector__label\\" x=\\"498\\" y=\\"128.5\\">\\n          Booking service\\n        </text>\\n        <text\\n          class=\\"cf-connector__label\\"\\n          style=\\"fill: var(--cf-color-text-secondary)\\"\\n          x=\\"498\\"\\n          y=\\"144.5\\"\\n        >\\n          Container service\\n        </text>\\n      </g>\\n    </svg>\\n  </div>\\n  <figcaption class=\\"cf-figure-and-caption__caption cf-caption-text\\">\\n    The cloud organization holds the Records team folder. The folder holds a\\n    production project and a development project. The production project holds\\n    the Booking service and the Booking database. The development project holds\\n    a Booking service.\\n  </figcaption>\\n</figure>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...P.parameters?.docs?.source}}}})))()}var tn=t({Sample1:()=>F,Sample2:()=>I,Sample3:()=>L,__namedExportsOrder:()=>rn,default:()=>nn}),nn,F,I,L,rn;function an(){return(an=e((()=>{n(),nn={render:r,title:`Components/Diagram/Network diagram canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`The network diagram canvas shows sites and networks as boundaries, with the links between them labeled by type and capacity.

\`.cf-network-diagram-canvas\``}},confection:{guidance:`## When to use

- Show how the company on-premises network connects to the networking project and to account VPCs in the service platform.
- Record address ranges, link types, and link capacity for a network review.

## When not to use

- Application components and data flows: use [\`architecture-sheet\`](?path=/docs/components-diagram-architecture-sheet--docs).
- The order of messages: use [\`sequence-diagram-canvas\`](?path=/docs/components-diagram-sequence-diagram-canvas--docs).

## Content rules

1. Example title: "Connectivity between the company network and the greenfield organization".
2. Example boundaries: "company data center, New York" (brand border, contains "Core router, 10.10.0.0/16"); "company service platform" (contains "Networking project" with "HA VPN gateway" and "Shared VPC hub, 10.20.0.0/20", and "NGC production project" with "Account subnet, 10.20.16.0/24").
3. Example link label: "HA VPN, 2 tunnels, 3 Gbps each".
4. Site labels read "<name>, <city>". A Google Cloud region is named with its code in the detail line, such as "us-central1".
5. Ranges in examples come from the private ranges in RFC 1918.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an \`svg\` it is the \`title\` and the \`desc\`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is sites from left to right, then each link from left to right.
- 1.1.1 Non-text content: the text description lists each link with its two ends, type, count, and capacity.
- ARIA pattern: none. An \`svg\` diagram has \`role="img"\` with a title and description when it has no interactive parts.

## Related items

- [\`boundary\`](?path=/docs/components-diagram-boundary--docs), [\`connector\`](?path=/docs/components-diagram-connector--docs), [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs): the parts.
- [\`architecture-sheet\`](?path=/docs/components-diagram-architecture-sheet--docs): application view of the same environment.`,components:{},events:[]}}},F={name:`Site to cloud with address table`,args:{innerHTML:`<div
  class="cf-network-diagram-canvas"
  role="region"
  tabindex="0"
  aria-label="Network diagram canvas. Scroll sideways to see all of it."
>
  <div class="cf-network-diagram-canvas__sheet">
    <div class="cf-network-diagram-canvas__body">
      <div class="cf-network-diagram-canvas__drawing">
        <svg
          class="cf-network-diagram-canvas__canvas"
          viewBox="-4 -4 1640 368"
          role="img"
          aria-label="Connectivity between the corporate network and the cloud organization. The data center connects over an VPN with 2 tunnels to the VPN gateway in the networking project. The shared network hub in the networking project connects to the Records production project subnet."
          focusable="false"
        >
          <defs>
            <marker
              id="nd1-flow"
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
              id="nd1-event"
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
              id="nd1-dep"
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
              id="nd1-bidir"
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
          <g class="cf-boundary cf-boundary--brand">
            <rect
              class="cf-boundary__frame"
              x="0"
              y="0"
              width="352"
              height="216"
            ></rect>
            <text class="cf-boundary__label" x="14" y="20">
              Corporate data center
            </text>
          </g>
          <g class="cf-boundary cf-boundary--brand">
            <rect
              class="cf-boundary__frame"
              x="720"
              y="0"
              width="912"
              height="360"
            ></rect>
            <text class="cf-boundary__label" x="734" y="20">
              Cloud organization
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="744"
              y="40"
              width="312"
              height="280"
            ></rect>
            <text class="cf-nested-container__label" x="756" y="58">
              Networking project
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="1088"
              y="40"
              width="520"
              height="232"
            ></rect>
            <text class="cf-nested-container__label" x="1100" y="58">
              Records production project
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M256 120 L772 120"
              marker-start="url(#nd1-bidir)"
              marker-end="url(#nd1-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M852 152 L852 236"
              marker-start="url(#nd1-bidir)"
              marker-end="url(#nd1-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M932 268 L1012 268 Q1020 268 1020 260 L1020 128 Q1020 120 1028 120 L1396 120"
              marker-start="url(#nd1-bidir)"
              marker-end="url(#nd1-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="96"
              y="88"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="176" y="104">
              Corporate core
            </text>
            <text class="cf-connector__label" x="176" y="121">router</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="176"
              y="137"
            >
              10.10.0.0/16
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="772"
              y="88"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="852" y="112.5">
              VPN gateway
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="852"
              y="128.5"
            >
              Region one
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="772"
              y="236"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="852" y="260.5">
              Shared network hub
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="852"
              y="276.5"
            >
              10.20.0.0/20
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="1396"
              y="88"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1476" y="104">
              Records team
            </text>
            <text class="cf-connector__label" x="1476" y="121">subnet</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1476"
              y="137"
            >
              10.20.16.0/24
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="406"
              y="110"
              width="212"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="512" y="120">
              VPN, 2 tunnels, 3 Gbps each
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="1112.9"
              y="110"
              width="258.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="1242" y="120">
              Shared network, 1 project, /24 subnet
            </text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-network-diagram-canvas__below">
      <div
        class="cf-table__wrapper"
        tabindex="0"
        role="region"
        aria-label="Address ranges"
      >
        <table class="cf-table cf-table--compact">
          <caption class="cf-table__caption">Address ranges</caption>
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              <th scope="col" class="cf-table__header-cell">Network</th>
              <th scope="col" class="cf-table__header-cell">Location</th>
              <th scope="col" class="cf-table__header-cell">Range</th>
              <th scope="col" class="cf-table__header-cell">Purpose</th>
            </tr>
          </thead>
          <tbody class="cf-table__body">
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                Corporate core router
              </th>
              <td class="cf-table__cell">Corporate data center</td>
              <td class="cf-table__cell">
                <code class="cf-monospace-text">10.10.0.0/16</code>
              </td>
              <td class="cf-table__cell">On-premises core network</td>
            </tr>
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                Shared network hub
              </th>
              <td class="cf-table__cell">Networking project, region one</td>
              <td class="cf-table__cell">
                <code class="cf-monospace-text">10.20.0.0/20</code>
              </td>
              <td class="cf-table__cell">Hub for VPN and peering</td>
            </tr>
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                Records team subnet
              </th>
              <td class="cf-table__cell">
                Records production project, region one
              </td>
              <td class="cf-table__cell">
                <code class="cf-monospace-text">10.20.16.0/24</code>
              </td>
              <td class="cf-table__cell">
                Booking service and database access
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="cf-network-diagram-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
              <span class="cf-diagram-legend__label">
                Network node, with its range
              </span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Link</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Link">
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="nd1l-bidirectional-bidir"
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
                    marker-start="url(#nd1l-bidirectional-bidir)"
                    marker-end="url(#nd1l-bidirectional-bidir)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">
                Two-way link: type, count, capacity
              </span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Boundaries</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Boundaries"
          >
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-boundary cf-boundary--brand">
                  <rect
                    class="cf-boundary__frame"
                    x="2"
                    y="3"
                    width="48"
                    height="20"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">
                Corporate network or organization
              </span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-boundary">
                  <rect
                    class="cf-boundary__frame"
                    x="2"
                    y="3"
                    width="48"
                    height="20"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Other site</span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-nested-container">
                  <rect
                    class="cf-nested-container__frame"
                    x="2"
                    y="3"
                    width="48"
                    height="20"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Project</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-network-diagram-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Connectivity between the corporate network and the cloud
            organization
          </h2>
        </div>
        <dl class="cf-drawing-title-block__fields">
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Project</dt>
            <dd class="cf-drawing-title-block__field-value">
              Greenfield networking
            </dd>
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
            <dd class="cf-drawing-title-block__field-value">2.0.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},I={name:`Cloud only`,args:{innerHTML:`<div
  class="cf-network-diagram-canvas"
  role="region"
  tabindex="0"
  aria-label="Network diagram canvas. Scroll sideways to see all of it."
>
  <div class="cf-network-diagram-canvas__sheet">
    <div class="cf-network-diagram-canvas__body">
      <div class="cf-network-diagram-canvas__drawing">
        <svg
          class="cf-network-diagram-canvas__canvas"
          viewBox="-4 -4 1232 632"
          role="img"
          aria-label="Connectivity inside the cloud organization. The shared network hub in the networking project connects to the Records production project subnet and to the Storefront production project subnet."
          focusable="false"
        >
          <defs>
            <marker
              id="nd2-flow"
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
              id="nd2-event"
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
              id="nd2-dep"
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
              id="nd2-bidir"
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
          <g class="cf-boundary cf-boundary--brand">
            <rect
              class="cf-boundary__frame"
              x="0"
              y="0"
              width="1224"
              height="624"
            ></rect>
            <text class="cf-boundary__label" x="14" y="20">
              Cloud organization
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="32"
              y="48"
              width="400"
              height="528"
            ></rect>
            <text class="cf-nested-container__label" x="44" y="66">
              Networking project
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="728"
              y="48"
              width="424"
              height="160"
            ></rect>
            <text class="cf-nested-container__label" x="740" y="66">
              Records production project
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="728"
              y="232"
              width="424"
              height="160"
            ></rect>
            <text class="cf-nested-container__label" x="740" y="250">
              Storefront production project
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="728"
              y="416"
              width="424"
              height="160"
            ></rect>
            <text class="cf-nested-container__label" x="740" y="434">
              Archive production project
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M304 280 L360 280 Q368 280 368 272 L368 136 Q368 128 376 128 L944 128"
              marker-start="url(#nd2-bidir)"
              marker-end="url(#nd2-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M304 312 L944 312"
              marker-start="url(#nd2-bidir)"
              marker-end="url(#nd2-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M304 344 L392 344 Q400 344 400 352 L400 488 Q400 496 408 496 L944 496"
              marker-start="url(#nd2-bidir)"
              marker-end="url(#nd2-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="144"
              y="252"
              width="160"
              height="120"
            ></rect>
            <text class="cf-connector__label" x="224" y="304.5">
              Shared network hub
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="224"
              y="320.5"
            >
              10.20.0.0/20
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="944"
              y="96"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1024" y="112">
              Records team
            </text>
            <text class="cf-connector__label" x="1024" y="129">subnet</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1024"
              y="145"
            >
              10.20.16.0/24
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="944"
              y="280"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1024" y="296">
              Storefront team
            </text>
            <text class="cf-connector__label" x="1024" y="313">subnet</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1024"
              y="329"
            >
              10.20.32.0/24
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="944"
              y="464"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1024" y="480">
              Archive team
            </text>
            <text class="cf-connector__label" x="1024" y="497">subnet</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1024"
              y="513"
            >
              10.20.48.0/24
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="450.9"
              y="118"
              width="258.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="580" y="128">
              Shared network, 1 project, /24 subnet
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="450.9"
              y="302"
              width="258.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="580" y="312">
              Shared network, 1 project, /24 subnet
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="450.9"
              y="486"
              width="258.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="580" y="496">
              Shared network, 1 project, /24 subnet
            </text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-network-diagram-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
              <span class="cf-diagram-legend__label">
                Network node, with its range
              </span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Link</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Link">
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="nd2l-bidirectional-bidir"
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
                    marker-start="url(#nd2l-bidirectional-bidir)"
                    marker-end="url(#nd2l-bidirectional-bidir)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">
                Two-way link: type, count, capacity
              </span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Boundaries</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Boundaries"
          >
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-boundary cf-boundary--brand">
                  <rect
                    class="cf-boundary__frame"
                    x="2"
                    y="3"
                    width="48"
                    height="20"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">
                Corporate network or organization
              </span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-boundary">
                  <rect
                    class="cf-boundary__frame"
                    x="2"
                    y="3"
                    width="48"
                    height="20"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Other site</span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-nested-container">
                  <rect
                    class="cf-nested-container__frame"
                    x="2"
                    y="3"
                    width="48"
                    height="20"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Project</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-network-diagram-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Shared network connectivity in the cloud organization
          </h2>
        </div>
        <dl class="cf-drawing-title-block__fields">
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Project</dt>
            <dd class="cf-drawing-title-block__field-value">
              Greenfield networking
            </dd>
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
            <dd class="cf-drawing-title-block__field-value">2.0.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},L={name:`Site to cloud in review`,args:{innerHTML:`<div
  class="cf-network-diagram-canvas"
  role="region"
  tabindex="0"
  aria-label="Network diagram canvas. Scroll sideways to see all of it."
>
  <div class="cf-network-diagram-canvas__sheet">
    <div class="cf-network-diagram-canvas__body">
      <div class="cf-network-diagram-canvas__drawing">
        <svg
          class="cf-network-diagram-canvas__canvas"
          viewBox="-4 -4 1640 368"
          role="img"
          aria-label="Connectivity between the corporate network and the cloud organization. The data center connects over an VPN with 2 tunnels to the VPN gateway in the networking project. The shared network hub in the networking project connects to the Records production project subnet."
          focusable="false"
        >
          <defs>
            <marker
              id="nd3-flow"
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
              id="nd3-event"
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
              id="nd3-dep"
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
              id="nd3-bidir"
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
          <g class="cf-boundary cf-boundary--brand">
            <rect
              class="cf-boundary__frame"
              x="0"
              y="0"
              width="352"
              height="216"
            ></rect>
            <text class="cf-boundary__label" x="14" y="20">
              Corporate data center
            </text>
          </g>
          <g class="cf-boundary cf-boundary--brand">
            <rect
              class="cf-boundary__frame"
              x="720"
              y="0"
              width="912"
              height="360"
            ></rect>
            <text class="cf-boundary__label" x="734" y="20">
              Cloud organization
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="744"
              y="40"
              width="312"
              height="280"
            ></rect>
            <text class="cf-nested-container__label" x="756" y="58">
              Networking project
            </text>
          </g>
          <g class="cf-nested-container">
            <rect
              class="cf-nested-container__frame"
              x="1088"
              y="40"
              width="520"
              height="232"
            ></rect>
            <text class="cf-nested-container__label" x="1100" y="58">
              Records production project
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M256 120 L772 120"
              marker-start="url(#nd3-bidir)"
              marker-end="url(#nd3-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M852 152 L852 236"
              marker-start="url(#nd3-bidir)"
              marker-end="url(#nd3-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M932 268 L1012 268 Q1020 268 1020 260 L1020 128 Q1020 120 1028 120 L1396 120"
              marker-start="url(#nd3-bidir)"
              marker-end="url(#nd3-bidir)"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="96"
              y="88"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="176" y="104">
              Corporate core
            </text>
            <text class="cf-connector__label" x="176" y="121">router</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="176"
              y="137"
            >
              10.10.0.0/16
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="772"
              y="88"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="852" y="112.5">
              VPN gateway
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="852"
              y="128.5"
            >
              Region one
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="772"
              y="236"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="852" y="260.5">
              Shared network hub
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="852"
              y="276.5"
            >
              10.20.0.0/20
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="1396"
              y="88"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1476" y="104">
              Records team
            </text>
            <text class="cf-connector__label" x="1476" y="121">subnet</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1476"
              y="137"
            >
              10.20.16.0/24
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="406"
              y="110"
              width="212"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="512" y="120">
              VPN, 2 tunnels, 3 Gbps each
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="1112.9"
              y="110"
              width="258.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="1242" y="120">
              Shared network, 1 project, /24 subnet
            </text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-network-diagram-canvas__below">
      <div
        class="cf-table__wrapper"
        tabindex="0"
        role="region"
        aria-label="Address ranges"
      >
        <table class="cf-table cf-table--compact">
          <caption class="cf-table__caption">Address ranges</caption>
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              <th scope="col" class="cf-table__header-cell">Network</th>
              <th scope="col" class="cf-table__header-cell">Location</th>
              <th scope="col" class="cf-table__header-cell">Range</th>
              <th scope="col" class="cf-table__header-cell">Purpose</th>
            </tr>
          </thead>
          <tbody class="cf-table__body">
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                Corporate core router
              </th>
              <td class="cf-table__cell">Corporate data center</td>
              <td class="cf-table__cell">
                <code class="cf-monospace-text">10.10.0.0/16</code>
              </td>
              <td class="cf-table__cell">On-premises core network</td>
            </tr>
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                Shared network hub
              </th>
              <td class="cf-table__cell">Networking project, region one</td>
              <td class="cf-table__cell">
                <code class="cf-monospace-text">10.20.0.0/20</code>
              </td>
              <td class="cf-table__cell">Hub for VPN and peering</td>
            </tr>
            <tr class="cf-table__row">
              <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                Records team subnet
              </th>
              <td class="cf-table__cell">
                Records production project, region one
              </td>
              <td class="cf-table__cell">
                <code class="cf-monospace-text">10.20.16.0/24</code>
              </td>
              <td class="cf-table__cell">
                Booking service and database access
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="cf-network-diagram-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
              <span class="cf-diagram-legend__label">
                Network node, with its range
              </span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Link</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Link">
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="nd3l-bidirectional-bidir"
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
                    marker-start="url(#nd3l-bidirectional-bidir)"
                    marker-end="url(#nd3l-bidirectional-bidir)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">
                Two-way link: type, count, capacity
              </span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Boundaries</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Boundaries"
          >
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-boundary cf-boundary--brand">
                  <rect
                    class="cf-boundary__frame"
                    x="2"
                    y="3"
                    width="48"
                    height="20"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">
                Corporate network or organization
              </span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-boundary">
                  <rect
                    class="cf-boundary__frame"
                    x="2"
                    y="3"
                    width="48"
                    height="20"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Other site</span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-nested-container">
                  <rect
                    class="cf-nested-container__frame"
                    x="2"
                    y="3"
                    width="48"
                    height="20"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Project</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-network-diagram-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Connectivity between the corporate network and the cloud
            organization
          </h2>
        </div>
        <dl class="cf-drawing-title-block__fields">
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Project</dt>
            <dd class="cf-drawing-title-block__field-value">
              Greenfield networking
            </dd>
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
            <dd class="cf-drawing-title-block__field-value">2.1.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rn=[`Sample1`,`Sample2`,`Sample3`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Site to cloud with address table",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-network-diagram-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Network diagram canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-network-diagram-canvas__sheet\\">\\n    <div class=\\"cf-network-diagram-canvas__body\\">\\n      <div class=\\"cf-network-diagram-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-network-diagram-canvas__canvas\\"\\n          viewBox=\\"-4 -4 1640 368\\"\\n          role=\\"img\\"\\n          aria-label=\\"Connectivity between the corporate network and the cloud organization. The data center connects over an VPN with 2 tunnels to the VPN gateway in the networking project. The shared network hub in the networking project connects to the Records production project subnet.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"nd1-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"nd1-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"nd1-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"nd1-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"0\\"\\n              y=\\"0\\"\\n              width=\\"352\\"\\n              height=\\"216\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"14\\" y=\\"20\\">\\n              Corporate data center\\n            </text>\\n          </g>\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"720\\"\\n              y=\\"0\\"\\n              width=\\"912\\"\\n              height=\\"360\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"734\\" y=\\"20\\">\\n              Cloud organization\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"744\\"\\n              y=\\"40\\"\\n              width=\\"312\\"\\n              height=\\"280\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"756\\" y=\\"58\\">\\n              Networking project\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"1088\\"\\n              y=\\"40\\"\\n              width=\\"520\\"\\n              height=\\"232\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"1100\\" y=\\"58\\">\\n              Records production project\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M256 120 L772 120\\"\\n              marker-start=\\"url(#nd1-bidir)\\"\\n              marker-end=\\"url(#nd1-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M852 152 L852 236\\"\\n              marker-start=\\"url(#nd1-bidir)\\"\\n              marker-end=\\"url(#nd1-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M932 268 L1012 268 Q1020 268 1020 260 L1020 128 Q1020 120 1028 120 L1396 120\\"\\n              marker-start=\\"url(#nd1-bidir)\\"\\n              marker-end=\\"url(#nd1-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"96\\"\\n              y=\\"88\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"176\\" y=\\"104\\">\\n              Corporate core\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"176\\" y=\\"121\\">router</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"176\\"\\n              y=\\"137\\"\\n            >\\n              10.10.0.0/16\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"772\\"\\n              y=\\"88\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"852\\" y=\\"112.5\\">\\n              VPN gateway\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"852\\"\\n              y=\\"128.5\\"\\n            >\\n              Region one\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"772\\"\\n              y=\\"236\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"852\\" y=\\"260.5\\">\\n              Shared network hub\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"852\\"\\n              y=\\"276.5\\"\\n            >\\n              10.20.0.0/20\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"1396\\"\\n              y=\\"88\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1476\\" y=\\"104\\">\\n              Records team\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1476\\" y=\\"121\\">subnet</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1476\\"\\n              y=\\"137\\"\\n            >\\n              10.20.16.0/24\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"406\\"\\n              y=\\"110\\"\\n              width=\\"212\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"512\\" y=\\"120\\">\\n              VPN, 2 tunnels, 3 Gbps each\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"1112.9\\"\\n              y=\\"110\\"\\n              width=\\"258.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1242\\" y=\\"120\\">\\n              Shared network, 1 project, /24 subnet\\n            </text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-network-diagram-canvas__below\\">\\n      <div\\n        class=\\"cf-table__wrapper\\"\\n        tabindex=\\"0\\"\\n        role=\\"region\\"\\n        aria-label=\\"Address ranges\\"\\n      >\\n        <table class=\\"cf-table cf-table--compact\\">\\n          <caption class=\\"cf-table__caption\\">Address ranges</caption>\\n          <thead class=\\"cf-table__head\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Network</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Location</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Range</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Purpose</th>\\n            </tr>\\n          </thead>\\n          <tbody class=\\"cf-table__body\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                Corporate core router\\n              </th>\\n              <td class=\\"cf-table__cell\\">Corporate data center</td>\\n              <td class=\\"cf-table__cell\\">\\n                <code class=\\"cf-monospace-text\\">10.10.0.0/16</code>\\n              </td>\\n              <td class=\\"cf-table__cell\\">On-premises core network</td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                Shared network hub\\n              </th>\\n              <td class=\\"cf-table__cell\\">Networking project, region one</td>\\n              <td class=\\"cf-table__cell\\">\\n                <code class=\\"cf-monospace-text\\">10.20.0.0/20</code>\\n              </td>\\n              <td class=\\"cf-table__cell\\">Hub for VPN and peering</td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                Records team subnet\\n              </th>\\n              <td class=\\"cf-table__cell\\">\\n                Records production project, region one\\n              </td>\\n              <td class=\\"cf-table__cell\\">\\n                <code class=\\"cf-monospace-text\\">10.20.16.0/24</code>\\n              </td>\\n              <td class=\\"cf-table__cell\\">\\n                Booking service and database access\\n              </td>\\n            </tr>\\n          </tbody>\\n        </table>\\n      </div>\\n    </div>\\n    <div class=\\"cf-network-diagram-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"4\\"\\n                    width=\\"48\\"\\n                    height=\\"18\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Network node, with its range\\n              </span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Link</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Link\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"nd1l-bidirectional-bidir\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M6 13 L46 13\\"\\n                    marker-start=\\"url(#nd1l-bidirectional-bidir)\\"\\n                    marker-end=\\"url(#nd1l-bidirectional-bidir)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Two-way link: type, count, capacity\\n              </span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Boundaries\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-boundary cf-boundary--brand\\">\\n                  <rect\\n                    class=\\"cf-boundary__frame\\"\\n                    x=\\"2\\"\\n                    y=\\"3\\"\\n                    width=\\"48\\"\\n                    height=\\"20\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Corporate network or organization\\n              </span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-boundary\\">\\n                  <rect\\n                    class=\\"cf-boundary__frame\\"\\n                    x=\\"2\\"\\n                    y=\\"3\\"\\n                    width=\\"48\\"\\n                    height=\\"20\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Other site</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-nested-container\\">\\n                  <rect\\n                    class=\\"cf-nested-container__frame\\"\\n                    x=\\"2\\"\\n                    y=\\"3\\"\\n                    width=\\"48\\"\\n                    height=\\"20\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Project</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-network-diagram-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Connectivity between the corporate network and the cloud\\n            organization\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Greenfield networking\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Approved</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2.0.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Cloud only",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-network-diagram-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Network diagram canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-network-diagram-canvas__sheet\\">\\n    <div class=\\"cf-network-diagram-canvas__body\\">\\n      <div class=\\"cf-network-diagram-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-network-diagram-canvas__canvas\\"\\n          viewBox=\\"-4 -4 1232 632\\"\\n          role=\\"img\\"\\n          aria-label=\\"Connectivity inside the cloud organization. The shared network hub in the networking project connects to the Records production project subnet and to the Storefront production project subnet.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"nd2-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"nd2-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"nd2-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"nd2-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"0\\"\\n              y=\\"0\\"\\n              width=\\"1224\\"\\n              height=\\"624\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"14\\" y=\\"20\\">\\n              Cloud organization\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"32\\"\\n              y=\\"48\\"\\n              width=\\"400\\"\\n              height=\\"528\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"44\\" y=\\"66\\">\\n              Networking project\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"728\\"\\n              y=\\"48\\"\\n              width=\\"424\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"740\\" y=\\"66\\">\\n              Records production project\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"728\\"\\n              y=\\"232\\"\\n              width=\\"424\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"740\\" y=\\"250\\">\\n              Storefront production project\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"728\\"\\n              y=\\"416\\"\\n              width=\\"424\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"740\\" y=\\"434\\">\\n              Archive production project\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M304 280 L360 280 Q368 280 368 272 L368 136 Q368 128 376 128 L944 128\\"\\n              marker-start=\\"url(#nd2-bidir)\\"\\n              marker-end=\\"url(#nd2-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M304 312 L944 312\\"\\n              marker-start=\\"url(#nd2-bidir)\\"\\n              marker-end=\\"url(#nd2-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M304 344 L392 344 Q400 344 400 352 L400 488 Q400 496 408 496 L944 496\\"\\n              marker-start=\\"url(#nd2-bidir)\\"\\n              marker-end=\\"url(#nd2-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"144\\"\\n              y=\\"252\\"\\n              width=\\"160\\"\\n              height=\\"120\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"224\\" y=\\"304.5\\">\\n              Shared network hub\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"224\\"\\n              y=\\"320.5\\"\\n            >\\n              10.20.0.0/20\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"944\\"\\n              y=\\"96\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1024\\" y=\\"112\\">\\n              Records team\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1024\\" y=\\"129\\">subnet</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1024\\"\\n              y=\\"145\\"\\n            >\\n              10.20.16.0/24\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"944\\"\\n              y=\\"280\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1024\\" y=\\"296\\">\\n              Storefront team\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1024\\" y=\\"313\\">subnet</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1024\\"\\n              y=\\"329\\"\\n            >\\n              10.20.32.0/24\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"944\\"\\n              y=\\"464\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1024\\" y=\\"480\\">\\n              Archive team\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1024\\" y=\\"497\\">subnet</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1024\\"\\n              y=\\"513\\"\\n            >\\n              10.20.48.0/24\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"450.9\\"\\n              y=\\"118\\"\\n              width=\\"258.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"580\\" y=\\"128\\">\\n              Shared network, 1 project, /24 subnet\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"450.9\\"\\n              y=\\"302\\"\\n              width=\\"258.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"580\\" y=\\"312\\">\\n              Shared network, 1 project, /24 subnet\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"450.9\\"\\n              y=\\"486\\"\\n              width=\\"258.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"580\\" y=\\"496\\">\\n              Shared network, 1 project, /24 subnet\\n            </text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-network-diagram-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"4\\"\\n                    width=\\"48\\"\\n                    height=\\"18\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Network node, with its range\\n              </span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Link</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Link\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"nd2l-bidirectional-bidir\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M6 13 L46 13\\"\\n                    marker-start=\\"url(#nd2l-bidirectional-bidir)\\"\\n                    marker-end=\\"url(#nd2l-bidirectional-bidir)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Two-way link: type, count, capacity\\n              </span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Boundaries\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-boundary cf-boundary--brand\\">\\n                  <rect\\n                    class=\\"cf-boundary__frame\\"\\n                    x=\\"2\\"\\n                    y=\\"3\\"\\n                    width=\\"48\\"\\n                    height=\\"20\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Corporate network or organization\\n              </span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-boundary\\">\\n                  <rect\\n                    class=\\"cf-boundary__frame\\"\\n                    x=\\"2\\"\\n                    y=\\"3\\"\\n                    width=\\"48\\"\\n                    height=\\"20\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Other site</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-nested-container\\">\\n                  <rect\\n                    class=\\"cf-nested-container__frame\\"\\n                    x=\\"2\\"\\n                    y=\\"3\\"\\n                    width=\\"48\\"\\n                    height=\\"20\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Project</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-network-diagram-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Shared network connectivity in the cloud organization\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Greenfield networking\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Approved</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2.0.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Site to cloud in review",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-network-diagram-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Network diagram canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-network-diagram-canvas__sheet\\">\\n    <div class=\\"cf-network-diagram-canvas__body\\">\\n      <div class=\\"cf-network-diagram-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-network-diagram-canvas__canvas\\"\\n          viewBox=\\"-4 -4 1640 368\\"\\n          role=\\"img\\"\\n          aria-label=\\"Connectivity between the corporate network and the cloud organization. The data center connects over an VPN with 2 tunnels to the VPN gateway in the networking project. The shared network hub in the networking project connects to the Records production project subnet.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"nd3-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"nd3-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"nd3-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"nd3-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"0\\"\\n              y=\\"0\\"\\n              width=\\"352\\"\\n              height=\\"216\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"14\\" y=\\"20\\">\\n              Corporate data center\\n            </text>\\n          </g>\\n          <g class=\\"cf-boundary cf-boundary--brand\\">\\n            <rect\\n              class=\\"cf-boundary__frame\\"\\n              x=\\"720\\"\\n              y=\\"0\\"\\n              width=\\"912\\"\\n              height=\\"360\\"\\n            ></rect>\\n            <text class=\\"cf-boundary__label\\" x=\\"734\\" y=\\"20\\">\\n              Cloud organization\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"744\\"\\n              y=\\"40\\"\\n              width=\\"312\\"\\n              height=\\"280\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"756\\" y=\\"58\\">\\n              Networking project\\n            </text>\\n          </g>\\n          <g class=\\"cf-nested-container\\">\\n            <rect\\n              class=\\"cf-nested-container__frame\\"\\n              x=\\"1088\\"\\n              y=\\"40\\"\\n              width=\\"520\\"\\n              height=\\"232\\"\\n            ></rect>\\n            <text class=\\"cf-nested-container__label\\" x=\\"1100\\" y=\\"58\\">\\n              Records production project\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M256 120 L772 120\\"\\n              marker-start=\\"url(#nd3-bidir)\\"\\n              marker-end=\\"url(#nd3-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M852 152 L852 236\\"\\n              marker-start=\\"url(#nd3-bidir)\\"\\n              marker-end=\\"url(#nd3-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M932 268 L1012 268 Q1020 268 1020 260 L1020 128 Q1020 120 1028 120 L1396 120\\"\\n              marker-start=\\"url(#nd3-bidir)\\"\\n              marker-end=\\"url(#nd3-bidir)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"96\\"\\n              y=\\"88\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"176\\" y=\\"104\\">\\n              Corporate core\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"176\\" y=\\"121\\">router</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"176\\"\\n              y=\\"137\\"\\n            >\\n              10.10.0.0/16\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"772\\"\\n              y=\\"88\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"852\\" y=\\"112.5\\">\\n              VPN gateway\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"852\\"\\n              y=\\"128.5\\"\\n            >\\n              Region one\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"772\\"\\n              y=\\"236\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"852\\" y=\\"260.5\\">\\n              Shared network hub\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"852\\"\\n              y=\\"276.5\\"\\n            >\\n              10.20.0.0/20\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"1396\\"\\n              y=\\"88\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1476\\" y=\\"104\\">\\n              Records team\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1476\\" y=\\"121\\">subnet</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1476\\"\\n              y=\\"137\\"\\n            >\\n              10.20.16.0/24\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"406\\"\\n              y=\\"110\\"\\n              width=\\"212\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"512\\" y=\\"120\\">\\n              VPN, 2 tunnels, 3 Gbps each\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"1112.9\\"\\n              y=\\"110\\"\\n              width=\\"258.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1242\\" y=\\"120\\">\\n              Shared network, 1 project, /24 subnet\\n            </text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-network-diagram-canvas__below\\">\\n      <div\\n        class=\\"cf-table__wrapper\\"\\n        tabindex=\\"0\\"\\n        role=\\"region\\"\\n        aria-label=\\"Address ranges\\"\\n      >\\n        <table class=\\"cf-table cf-table--compact\\">\\n          <caption class=\\"cf-table__caption\\">Address ranges</caption>\\n          <thead class=\\"cf-table__head\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Network</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Location</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Range</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Purpose</th>\\n            </tr>\\n          </thead>\\n          <tbody class=\\"cf-table__body\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                Corporate core router\\n              </th>\\n              <td class=\\"cf-table__cell\\">Corporate data center</td>\\n              <td class=\\"cf-table__cell\\">\\n                <code class=\\"cf-monospace-text\\">10.10.0.0/16</code>\\n              </td>\\n              <td class=\\"cf-table__cell\\">On-premises core network</td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                Shared network hub\\n              </th>\\n              <td class=\\"cf-table__cell\\">Networking project, region one</td>\\n              <td class=\\"cf-table__cell\\">\\n                <code class=\\"cf-monospace-text\\">10.20.0.0/20</code>\\n              </td>\\n              <td class=\\"cf-table__cell\\">Hub for VPN and peering</td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n                Records team subnet\\n              </th>\\n              <td class=\\"cf-table__cell\\">\\n                Records production project, region one\\n              </td>\\n              <td class=\\"cf-table__cell\\">\\n                <code class=\\"cf-monospace-text\\">10.20.16.0/24</code>\\n              </td>\\n              <td class=\\"cf-table__cell\\">\\n                Booking service and database access\\n              </td>\\n            </tr>\\n          </tbody>\\n        </table>\\n      </div>\\n    </div>\\n    <div class=\\"cf-network-diagram-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"4\\"\\n                    width=\\"48\\"\\n                    height=\\"18\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Network node, with its range\\n              </span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Link</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Link\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"nd3l-bidirectional-bidir\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M6 13 L46 13\\"\\n                    marker-start=\\"url(#nd3l-bidirectional-bidir)\\"\\n                    marker-end=\\"url(#nd3l-bidirectional-bidir)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Two-way link: type, count, capacity\\n              </span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Boundaries</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Boundaries\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-boundary cf-boundary--brand\\">\\n                  <rect\\n                    class=\\"cf-boundary__frame\\"\\n                    x=\\"2\\"\\n                    y=\\"3\\"\\n                    width=\\"48\\"\\n                    height=\\"20\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Corporate network or organization\\n              </span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-boundary\\">\\n                  <rect\\n                    class=\\"cf-boundary__frame\\"\\n                    x=\\"2\\"\\n                    y=\\"3\\"\\n                    width=\\"48\\"\\n                    height=\\"20\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Other site</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-nested-container\\">\\n                  <rect\\n                    class=\\"cf-nested-container__frame\\"\\n                    x=\\"2\\"\\n                    y=\\"3\\"\\n                    width=\\"48\\"\\n                    height=\\"20\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Project</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-network-diagram-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Connectivity between the corporate network and the cloud\\n            organization\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Greenfield networking\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">In review</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2.1.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...L.parameters?.docs?.source}}}})))()}var on=t({Sample1:()=>R,Sample2:()=>z,Sample3:()=>B,__namedExportsOrder:()=>cn,default:()=>sn}),sn,R,z,B,cn;function ln(){return(ln=e((()=>{n(),sn={render:r,title:`Components/Diagram/Org chart canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`The org chart canvas shows roles and the reporting lines between them as a tree that reads from the top down.

\`.cf-org-chart-canvas\``}},confection:{guidance:`## When to use

- Show the structure of the Example Company support team and the roles it works with.
- Show who an account role reports to in a workload's governance.

## When not to use

- The flow of work between teams: use [\`swimlane-canvas\`](?path=/docs/components-diagram-swimlane-canvas--docs).
- Systems and their connections: use [\`architecture-sheet\`](?path=/docs/components-diagram-architecture-sheet--docs).
- A list of contacts: use a table in a document.

## Content rules

1. Example title: "Example Company support team reporting structure".
2. Example roles: "Deputy CTO, Infrastructure" at the top; "support team lead" below it; "Platform engineers", "Security engineers", and "Cloud architects" at the third level; one "Open position" under "Platform engineers".
3. Roles are titles in sentence case. A name appears only in the Roles and names variant and comes from the HR system of record.
4. The title block date is the date the chart was checked against the HR system of record.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an \`svg\` it is the \`title\` and the \`desc\`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is the root, then each level from left to right, parent before children.
- 1.3.1 Info and relationships: the text description is a nested list, with each role listed under the role it reports to.
- ARIA pattern: none. An \`svg\` diagram has \`role="img"\` with a title and description when it has no interactive parts.

## Related items

- [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs): one role.
- [\`swimlane-canvas\`](?path=/docs/components-diagram-swimlane-canvas--docs): work across teams.
- [\`diagram-legend\`](?path=/docs/components-diagram-diagram-legend--docs): the legend.`,components:{},events:[]}}},R={name:`Roles only`,args:{innerHTML:`<div
  class="cf-org-chart-canvas"
  role="region"
  tabindex="0"
  aria-label="Org chart canvas. Scroll sideways to see all of it."
>
  <div class="cf-org-chart-canvas__sheet">
    <div class="cf-org-chart-canvas__body">
      <div class="cf-org-chart-canvas__drawing">
        <svg
          class="cf-org-chart-canvas__canvas"
          viewBox="-4 -4 968 440"
          role="img"
          aria-label="Platform team reporting structure. The Deputy CTO for Infrastructure has 2 direct reports: the team lead and the Cloud program manager. The team lead has 3 reports: Platform engineers, Security engineers, and Cloud architects. The Cloud program manager has 1 report: Project coordinators. Platform engineers have 1 open position. Cloud architects have an advisory relationship with the Cloud program manager."
          focusable="false"
        >
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M592 72 L592 88 Q592 96 584 96 L376 96 Q368 96 368 104 L368 120"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M592 72 L592 88 Q592 96 600 96 L808 96 Q816 96 816 104 L816 120"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M368 192 L368 208 Q368 216 360 216 L152 216 Q144 216 144 224 L144 240"
            ></path>
          </g>
          <g class="cf-connector">
            <path class="cf-connector__line" d="M368 192 L368 240"></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M368 192 L368 208 Q368 216 376 216 L584 216 Q592 216 592 224 L592 240"
            ></path>
          </g>
          <g class="cf-connector">
            <path class="cf-connector__line" d="M816 192 L816 240"></path>
          </g>
          <g class="cf-connector">
            <path class="cf-connector__line" d="M144 312 L144 360"></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M688 276 L696 276 Q704 276 704 268 L704 164 Q704 156 712 156 L720 156"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="496"
              y="0"
              width="192"
              height="72"
            ></rect>
            <svg x="510" y="25" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="612" y="27.5">
              Deputy CTO,
            </text>
            <text class="cf-connector__label" x="612" y="44.5">
              Infrastructure
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="272"
              y="120"
              width="192"
              height="72"
            ></rect>
            <svg x="286" y="145" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="388" y="156">Team lead</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="720"
              y="120"
              width="192"
              height="72"
            ></rect>
            <svg x="734" y="145" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="836" y="147.5">
              Cloud program
            </text>
            <text class="cf-connector__label" x="836" y="164.5">manager</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="48"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="62" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="164" y="267.5">Platform</text>
            <text class="cf-connector__label" x="164" y="284.5">engineers</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="272"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="286" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="388" y="267.5">Security</text>
            <text class="cf-connector__label" x="388" y="284.5">engineers</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="496"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="510" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="612" y="276">
              Cloud architects
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="720"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="734" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="836" y="267.5">Project</text>
            <text class="cf-connector__label" x="836" y="284.5">
              coordinators
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="48"
              y="360"
              width="192"
              height="72"
              stroke-dasharray="6 4"
            ></rect>
            <text class="cf-connector__label" x="164" y="388.5">
              Platform engineer
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="164"
              y="404.5"
            >
              Open position
            </text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-org-chart-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Roles</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Roles">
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
              <span class="cf-diagram-legend__label">Filled role</span>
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
                    stroke-dasharray="4 3"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Open position</span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Lines</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Lines">
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-connector">
                  <path class="cf-connector__line" d="M2 13H50"></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Reporting line</span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-connector cf-connector--dotted">
                  <path class="cf-connector__line" d="M2 13H50"></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Advisory line</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-org-chart-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Platform team reporting structure
          </h2>
        </div>
        <dl class="cf-drawing-title-block__fields">
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Project</dt>
            <dd class="cf-drawing-title-block__field-value">
              Platform Infrastructure
            </dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Status</dt>
            <dd class="cf-drawing-title-block__field-value">Approved</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Date</dt>
            <dd class="cf-drawing-title-block__field-value">2026-10-30</dd>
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
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},z={name:`Roles and names`,args:{innerHTML:`<div
  class="cf-org-chart-canvas"
  role="region"
  tabindex="0"
  aria-label="Org chart canvas. Scroll sideways to see all of it."
>
  <div class="cf-org-chart-canvas__sheet">
    <div class="cf-org-chart-canvas__body">
      <div class="cf-org-chart-canvas__drawing">
        <svg
          class="cf-org-chart-canvas__canvas"
          viewBox="-4 -4 968 440"
          role="img"
          aria-label="Platform team reporting structure. The Deputy CTO for Infrastructure has 2 direct reports: the team lead and the Cloud program manager. The team lead has 3 reports: Platform engineers, Security engineers, and Cloud architects. The Cloud program manager has 1 report: Project coordinators. Platform engineers have 1 open position. Cloud architects have an advisory relationship with the Cloud program manager."
          focusable="false"
        >
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M592 72 L592 88 Q592 96 584 96 L376 96 Q368 96 368 104 L368 120"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M592 72 L592 88 Q592 96 600 96 L808 96 Q816 96 816 104 L816 120"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M368 192 L368 208 Q368 216 360 216 L152 216 Q144 216 144 224 L144 240"
            ></path>
          </g>
          <g class="cf-connector">
            <path class="cf-connector__line" d="M368 192 L368 240"></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M368 192 L368 208 Q368 216 376 216 L584 216 Q592 216 592 224 L592 240"
            ></path>
          </g>
          <g class="cf-connector">
            <path class="cf-connector__line" d="M816 192 L816 240"></path>
          </g>
          <g class="cf-connector">
            <path class="cf-connector__line" d="M144 312 L144 360"></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M688 276 L696 276 Q704 276 704 268 L704 164 Q704 156 712 156 L720 156"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="496"
              y="0"
              width="192"
              height="72"
            ></rect>
            <svg x="510" y="25" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="612" y="20">Deputy CTO,</text>
            <text class="cf-connector__label" x="612" y="37">
              Infrastructure
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="612"
              y="53"
            >
              Alex Morgan
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="272"
              y="120"
              width="192"
              height="72"
            ></rect>
            <svg x="286" y="145" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="388" y="148.5">Team lead</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="388"
              y="164.5"
            >
              Dana Ortiz
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="720"
              y="120"
              width="192"
              height="72"
            ></rect>
            <svg x="734" y="145" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="836" y="140">
              Cloud program
            </text>
            <text class="cf-connector__label" x="836" y="157">manager</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="836"
              y="173"
            >
              Sam Patel
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="48"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="62" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="164" y="260">Platform</text>
            <text class="cf-connector__label" x="164" y="277">engineers</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="164"
              y="293"
            >
              Jordan Rivera
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="272"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="286" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="388" y="260">Security</text>
            <text class="cf-connector__label" x="388" y="277">engineers</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="388"
              y="293"
            >
              Priya Rao
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="496"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="510" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="612" y="268.5">
              Cloud architects
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="612"
              y="284.5"
            >
              Lee Chen
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="720"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="734" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="836" y="260">Project</text>
            <text class="cf-connector__label" x="836" y="277">
              coordinators
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="836"
              y="293"
            >
              Maria Torres
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="48"
              y="360"
              width="192"
              height="72"
              stroke-dasharray="6 4"
            ></rect>
            <text class="cf-connector__label" x="164" y="388.5">
              Platform engineer
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="164"
              y="404.5"
            >
              Open position
            </text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-org-chart-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Roles</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Roles">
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
              <span class="cf-diagram-legend__label">Filled role</span>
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
                    stroke-dasharray="4 3"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Open position</span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Lines</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Lines">
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-connector">
                  <path class="cf-connector__line" d="M2 13H50"></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Reporting line</span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-connector cf-connector--dotted">
                  <path class="cf-connector__line" d="M2 13H50"></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Advisory line</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-org-chart-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Platform team reporting structure
          </h2>
        </div>
        <dl class="cf-drawing-title-block__fields">
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Project</dt>
            <dd class="cf-drawing-title-block__field-value">
              Platform Infrastructure
            </dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Status</dt>
            <dd class="cf-drawing-title-block__field-value">Approved</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Date</dt>
            <dd class="cf-drawing-title-block__field-value">2026-10-30</dd>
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
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},B={name:`Draft chart`,args:{innerHTML:`<div
  class="cf-org-chart-canvas"
  role="region"
  tabindex="0"
  aria-label="Org chart canvas. Scroll sideways to see all of it."
>
  <div class="cf-org-chart-canvas__sheet">
    <div class="cf-org-chart-canvas__body">
      <div class="cf-org-chart-canvas__drawing">
        <svg
          class="cf-org-chart-canvas__canvas"
          viewBox="-4 -4 968 440"
          role="img"
          aria-label="Platform team reporting structure. The Deputy CTO for Infrastructure has 2 direct reports: the team lead and the Cloud program manager. The team lead has 3 reports: Platform engineers, Security engineers, and Cloud architects. The Cloud program manager has 1 report: Project coordinators. Platform engineers have 1 open position. Cloud architects have an advisory relationship with the Cloud program manager."
          focusable="false"
        >
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M592 72 L592 88 Q592 96 584 96 L376 96 Q368 96 368 104 L368 120"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M592 72 L592 88 Q592 96 600 96 L808 96 Q816 96 816 104 L816 120"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M368 192 L368 208 Q368 216 360 216 L152 216 Q144 216 144 224 L144 240"
            ></path>
          </g>
          <g class="cf-connector">
            <path class="cf-connector__line" d="M368 192 L368 240"></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M368 192 L368 208 Q368 216 376 216 L584 216 Q592 216 592 224 L592 240"
            ></path>
          </g>
          <g class="cf-connector">
            <path class="cf-connector__line" d="M816 192 L816 240"></path>
          </g>
          <g class="cf-connector">
            <path class="cf-connector__line" d="M144 312 L144 360"></path>
          </g>
          <g class="cf-connector cf-connector--dotted">
            <path
              class="cf-connector__line"
              d="M688 276 L696 276 Q704 276 704 268 L704 164 Q704 156 712 156 L720 156"
            ></path>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="496"
              y="0"
              width="192"
              height="72"
            ></rect>
            <svg x="510" y="25" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="612" y="27.5">
              Deputy CTO,
            </text>
            <text class="cf-connector__label" x="612" y="44.5">
              Infrastructure
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="272"
              y="120"
              width="192"
              height="72"
            ></rect>
            <svg x="286" y="145" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="388" y="156">Team lead</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="720"
              y="120"
              width="192"
              height="72"
            ></rect>
            <svg x="734" y="145" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="836" y="147.5">
              Cloud program
            </text>
            <text class="cf-connector__label" x="836" y="164.5">manager</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="48"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="62" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="164" y="267.5">Platform</text>
            <text class="cf-connector__label" x="164" y="284.5">engineers</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="272"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="286" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="388" y="267.5">Security</text>
            <text class="cf-connector__label" x="388" y="284.5">engineers</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="496"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="510" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="612" y="276">
              Cloud architects
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="720"
              y="240"
              width="192"
              height="72"
            ></rect>
            <svg x="734" y="265" width="22" height="22" overflow="visible">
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
            <text class="cf-connector__label" x="836" y="267.5">Project</text>
            <text class="cf-connector__label" x="836" y="284.5">
              coordinators
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))"
              x="48"
              y="360"
              width="192"
              height="72"
              stroke-dasharray="6 4"
            ></rect>
            <text class="cf-connector__label" x="164" y="388.5">
              Platform engineer
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="164"
              y="404.5"
            >
              Open position
            </text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-org-chart-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Roles</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Roles">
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
              <span class="cf-diagram-legend__label">Filled role</span>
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
                    stroke-dasharray="4 3"
                  ></rect>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Open position</span>
            </li>
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Lines</p>
          <ul class="cf-diagram-legend__list" role="list" aria-label="Lines">
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-connector">
                  <path class="cf-connector__line" d="M2 13H50"></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Reporting line</span>
            </li>
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <g class="cf-connector cf-connector--dotted">
                  <path class="cf-connector__line" d="M2 13H50"></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Advisory line</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-org-chart-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Platform team reporting structure
          </h2>
        </div>
        <dl class="cf-drawing-title-block__fields">
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Project</dt>
            <dd class="cf-drawing-title-block__field-value">
              Platform Infrastructure
            </dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Status</dt>
            <dd class="cf-drawing-title-block__field-value">Draft</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Date</dt>
            <dd class="cf-drawing-title-block__field-value">2026-10-30</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Owner</dt>
            <dd class="cf-drawing-title-block__field-value">Platform team</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Version</dt>
            <dd class="cf-drawing-title-block__field-value">0.1.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cn=[`Sample1`,`Sample2`,`Sample3`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Roles only",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-org-chart-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Org chart canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-org-chart-canvas__sheet\\">\\n    <div class=\\"cf-org-chart-canvas__body\\">\\n      <div class=\\"cf-org-chart-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-org-chart-canvas__canvas\\"\\n          viewBox=\\"-4 -4 968 440\\"\\n          role=\\"img\\"\\n          aria-label=\\"Platform team reporting structure. The Deputy CTO for Infrastructure has 2 direct reports: the team lead and the Cloud program manager. The team lead has 3 reports: Platform engineers, Security engineers, and Cloud architects. The Cloud program manager has 1 report: Project coordinators. Platform engineers have 1 open position. Cloud architects have an advisory relationship with the Cloud program manager.\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M592 72 L592 88 Q592 96 584 96 L376 96 Q368 96 368 104 L368 120\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M592 72 L592 88 Q592 96 600 96 L808 96 Q816 96 816 104 L816 120\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M368 192 L368 208 Q368 216 360 216 L152 216 Q144 216 144 224 L144 240\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path class=\\"cf-connector__line\\" d=\\"M368 192 L368 240\\"></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M368 192 L368 208 Q368 216 376 216 L584 216 Q592 216 592 224 L592 240\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path class=\\"cf-connector__line\\" d=\\"M816 192 L816 240\\"></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path class=\\"cf-connector__line\\" d=\\"M144 312 L144 360\\"></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M688 276 L696 276 Q704 276 704 268 L704 164 Q704 156 712 156 L720 156\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"496\\"\\n              y=\\"0\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"510\\" y=\\"25\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"612\\" y=\\"27.5\\">\\n              Deputy CTO,\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"612\\" y=\\"44.5\\">\\n              Infrastructure\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"272\\"\\n              y=\\"120\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"286\\" y=\\"145\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"388\\" y=\\"156\\">Team lead</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"720\\"\\n              y=\\"120\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"734\\" y=\\"145\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"147.5\\">\\n              Cloud program\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"164.5\\">manager</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"48\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"62\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"164\\" y=\\"267.5\\">Platform</text>\\n            <text class=\\"cf-connector__label\\" x=\\"164\\" y=\\"284.5\\">engineers</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"272\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"286\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"388\\" y=\\"267.5\\">Security</text>\\n            <text class=\\"cf-connector__label\\" x=\\"388\\" y=\\"284.5\\">engineers</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"496\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"510\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"612\\" y=\\"276\\">\\n              Cloud architects\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"720\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"734\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"267.5\\">Project</text>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"284.5\\">\\n              coordinators\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"48\\"\\n              y=\\"360\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n              stroke-dasharray=\\"6 4\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"164\\" y=\\"388.5\\">\\n              Platform engineer\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"164\\"\\n              y=\\"404.5\\"\\n            >\\n              Open position\\n            </text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-org-chart-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Roles</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Roles\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Filled role</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                    stroke-dasharray=\\"4 3\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Open position</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Lines</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Lines\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <path class=\\"cf-connector__line\\" d=\\"M2 13H50\\"></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Reporting line</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector cf-connector--dotted\\">\\n                  <path class=\\"cf-connector__line\\" d=\\"M2 13H50\\"></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Advisory line</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-org-chart-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Platform team reporting structure\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Platform Infrastructure\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Approved</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-10-30</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1.0.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Roles and names",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-org-chart-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Org chart canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-org-chart-canvas__sheet\\">\\n    <div class=\\"cf-org-chart-canvas__body\\">\\n      <div class=\\"cf-org-chart-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-org-chart-canvas__canvas\\"\\n          viewBox=\\"-4 -4 968 440\\"\\n          role=\\"img\\"\\n          aria-label=\\"Platform team reporting structure. The Deputy CTO for Infrastructure has 2 direct reports: the team lead and the Cloud program manager. The team lead has 3 reports: Platform engineers, Security engineers, and Cloud architects. The Cloud program manager has 1 report: Project coordinators. Platform engineers have 1 open position. Cloud architects have an advisory relationship with the Cloud program manager.\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M592 72 L592 88 Q592 96 584 96 L376 96 Q368 96 368 104 L368 120\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M592 72 L592 88 Q592 96 600 96 L808 96 Q816 96 816 104 L816 120\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M368 192 L368 208 Q368 216 360 216 L152 216 Q144 216 144 224 L144 240\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path class=\\"cf-connector__line\\" d=\\"M368 192 L368 240\\"></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M368 192 L368 208 Q368 216 376 216 L584 216 Q592 216 592 224 L592 240\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path class=\\"cf-connector__line\\" d=\\"M816 192 L816 240\\"></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path class=\\"cf-connector__line\\" d=\\"M144 312 L144 360\\"></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M688 276 L696 276 Q704 276 704 268 L704 164 Q704 156 712 156 L720 156\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"496\\"\\n              y=\\"0\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"510\\" y=\\"25\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"612\\" y=\\"20\\">Deputy CTO,</text>\\n            <text class=\\"cf-connector__label\\" x=\\"612\\" y=\\"37\\">\\n              Infrastructure\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"612\\"\\n              y=\\"53\\"\\n            >\\n              Alex Morgan\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"272\\"\\n              y=\\"120\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"286\\" y=\\"145\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"388\\" y=\\"148.5\\">Team lead</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"388\\"\\n              y=\\"164.5\\"\\n            >\\n              Dana Ortiz\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"720\\"\\n              y=\\"120\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"734\\" y=\\"145\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"140\\">\\n              Cloud program\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"157\\">manager</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"836\\"\\n              y=\\"173\\"\\n            >\\n              Sam Patel\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"48\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"62\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"164\\" y=\\"260\\">Platform</text>\\n            <text class=\\"cf-connector__label\\" x=\\"164\\" y=\\"277\\">engineers</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"164\\"\\n              y=\\"293\\"\\n            >\\n              Jordan Rivera\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"272\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"286\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"388\\" y=\\"260\\">Security</text>\\n            <text class=\\"cf-connector__label\\" x=\\"388\\" y=\\"277\\">engineers</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"388\\"\\n              y=\\"293\\"\\n            >\\n              Priya Rao\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"496\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"510\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"612\\" y=\\"268.5\\">\\n              Cloud architects\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"612\\"\\n              y=\\"284.5\\"\\n            >\\n              Lee Chen\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"720\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"734\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"260\\">Project</text>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"277\\">\\n              coordinators\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"836\\"\\n              y=\\"293\\"\\n            >\\n              Maria Torres\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"48\\"\\n              y=\\"360\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n              stroke-dasharray=\\"6 4\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"164\\" y=\\"388.5\\">\\n              Platform engineer\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"164\\"\\n              y=\\"404.5\\"\\n            >\\n              Open position\\n            </text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-org-chart-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Roles</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Roles\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Filled role</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                    stroke-dasharray=\\"4 3\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Open position</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Lines</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Lines\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <path class=\\"cf-connector__line\\" d=\\"M2 13H50\\"></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Reporting line</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector cf-connector--dotted\\">\\n                  <path class=\\"cf-connector__line\\" d=\\"M2 13H50\\"></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Advisory line</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-org-chart-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Platform team reporting structure\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Platform Infrastructure\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Approved</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-10-30</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1.0.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Draft chart",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-org-chart-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Org chart canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-org-chart-canvas__sheet\\">\\n    <div class=\\"cf-org-chart-canvas__body\\">\\n      <div class=\\"cf-org-chart-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-org-chart-canvas__canvas\\"\\n          viewBox=\\"-4 -4 968 440\\"\\n          role=\\"img\\"\\n          aria-label=\\"Platform team reporting structure. The Deputy CTO for Infrastructure has 2 direct reports: the team lead and the Cloud program manager. The team lead has 3 reports: Platform engineers, Security engineers, and Cloud architects. The Cloud program manager has 1 report: Project coordinators. Platform engineers have 1 open position. Cloud architects have an advisory relationship with the Cloud program manager.\\"\\n          focusable=\\"false\\"\\n        >\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M592 72 L592 88 Q592 96 584 96 L376 96 Q368 96 368 104 L368 120\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M592 72 L592 88 Q592 96 600 96 L808 96 Q816 96 816 104 L816 120\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M368 192 L368 208 Q368 216 360 216 L152 216 Q144 216 144 224 L144 240\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path class=\\"cf-connector__line\\" d=\\"M368 192 L368 240\\"></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M368 192 L368 208 Q368 216 376 216 L584 216 Q592 216 592 224 L592 240\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path class=\\"cf-connector__line\\" d=\\"M816 192 L816 240\\"></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path class=\\"cf-connector__line\\" d=\\"M144 312 L144 360\\"></path>\\n          </g>\\n          <g class=\\"cf-connector cf-connector--dotted\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M688 276 L696 276 Q704 276 704 268 L704 164 Q704 156 712 156 L720 156\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"496\\"\\n              y=\\"0\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"510\\" y=\\"25\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"612\\" y=\\"27.5\\">\\n              Deputy CTO,\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"612\\" y=\\"44.5\\">\\n              Infrastructure\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"272\\"\\n              y=\\"120\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"286\\" y=\\"145\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"388\\" y=\\"156\\">Team lead</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"720\\"\\n              y=\\"120\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"734\\" y=\\"145\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"147.5\\">\\n              Cloud program\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"164.5\\">manager</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"48\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"62\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"164\\" y=\\"267.5\\">Platform</text>\\n            <text class=\\"cf-connector__label\\" x=\\"164\\" y=\\"284.5\\">engineers</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"272\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"286\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"388\\" y=\\"267.5\\">Security</text>\\n            <text class=\\"cf-connector__label\\" x=\\"388\\" y=\\"284.5\\">engineers</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"496\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"510\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"612\\" y=\\"276\\">\\n              Cloud architects\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"720\\"\\n              y=\\"240\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n            ></rect>\\n            <svg x=\\"734\\" y=\\"265\\" width=\\"22\\" height=\\"22\\" overflow=\\"visible\\">\\n              <svg\\n                color=\\"var(--cf-color-text-secondary)\\"\\n                viewBox=\\"0 0 24 24\\"\\n                fill=\\"none\\"\\n                stroke=\\"currentColor\\"\\n                style=\\"stroke-width: var(--cf-icon-stroke-width); stroke-linecap: var(--cf-icon-line-cap); stroke-linejoin: var(--cf-icon-line-join)\\"\\n                role=\\"presentation\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <circle cx=\\"12\\" cy=\\"8\\" r=\\"4\\" />\\n                <path d=\\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\\" />\\n              </svg>\\n            </svg>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"267.5\\">Project</text>\\n            <text class=\\"cf-connector__label\\" x=\\"836\\" y=\\"284.5\\">\\n              coordinators\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n              x=\\"48\\"\\n              y=\\"360\\"\\n              width=\\"192\\"\\n              height=\\"72\\"\\n              stroke-dasharray=\\"6 4\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"164\\" y=\\"388.5\\">\\n              Platform engineer\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"164\\"\\n              y=\\"404.5\\"\\n            >\\n              Open position\\n            </text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-org-chart-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Roles</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Roles\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Filled role</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: min(var(--cf-radius-container), var(--cf-radius-lg))\\"\\n                    x=\\"2\\"\\n                    y=\\"2\\"\\n                    width=\\"48\\"\\n                    height=\\"22\\"\\n                    stroke-dasharray=\\"4 3\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Open position</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Lines</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Lines\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <path class=\\"cf-connector__line\\" d=\\"M2 13H50\\"></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Reporting line</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector cf-connector--dotted\\">\\n                  <path class=\\"cf-connector__line\\" d=\\"M2 13H50\\"></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Advisory line</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-org-chart-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Platform team reporting structure\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Platform Infrastructure\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Draft</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-10-30</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">0.1.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...B.parameters?.docs?.source}}}})))()}var un=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>er,default:()=>dn}),dn,V,H,U,er;function tr(){return(tr=e((()=>{n(),dn={render:r,title:`Components/Diagram/Process flow canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`The process flow canvas holds one flowchart of steps and decisions that runs from a start node to one or more end nodes.

\`.cf-process-flow-canvas\``}},confection:{guidance:`## When to use

- Document a procedure with decisions, such as how an account requests a new service project.
- Show an approval path before it is built in a pipeline.

## When not to use

- Steps owned by different teams: use [\`swimlane-canvas\`](?path=/docs/components-diagram-swimlane-canvas--docs).
- Parts of a system and their data flows: use [\`architecture-sheet\`](?path=/docs/components-diagram-architecture-sheet--docs).
- Messages between systems over time: use [\`sequence-diagram-canvas\`](?path=/docs/components-diagram-sequence-diagram-canvas--docs).

## Content rules

1. Example title: "Request a service project for an account workload".
2. Example flow: "Account submits a project request" (start); "Review the workload architecture"; decision "Is the workload on the approved list?" with exits "Yes" and "No"; "No" leads to "Request an exception review"; "Yes" leads to "Run the security review"; then "Approve the request"; "Create the project with the bootstrap pipeline"; "Notify the requester" (end).
3. Step labels are imperative: "Review the workload architecture".
4. Decision questions can be answered with the words on the exits.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an \`svg\` it is the \`title\` and the \`desc\`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is the main path from the start node to the first end node, then each branch.
- ARIA pattern: none. An \`svg\` diagram has \`role="img"\` with a title and description when it has no interactive parts.

## Related items

- [\`swimlane-canvas\`](?path=/docs/components-diagram-swimlane-canvas--docs): the same flow split by owner.
- [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs): one step.`,components:{},events:[]}}},V={name:`Full request flow`,args:{innerHTML:`<div
  class="cf-process-flow-canvas"
  role="region"
  tabindex="0"
  aria-label="Process flow canvas. Scroll sideways to see all of it."
>
  <div class="cf-process-flow-canvas__sheet">
    <div class="cf-process-flow-canvas__body">
      <div class="cf-process-flow-canvas__drawing">
        <svg
          class="cf-process-flow-canvas__canvas"
          viewBox="-4 164 1544 328"
          role="img"
          aria-label="Request a cloud project for a team workload. The team submits a project request. The Platform team reviews the workload architecture. If the workload is on the approved list, the security review follows. Otherwise the team requests an exception review first. If the review passes, the request is approved and the project is created. If not, the request returns to the team."
          focusable="false"
        >
          <defs>
            <marker
              id="pf1-flow"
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
              id="pf1-event"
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
              id="pf1-dep"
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
              id="pf1-bidir"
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
              d="M144 240 L176 240"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M336 240 L384 240"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M544 240 L592 240"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M752 240 L800 240"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M960 240 L1008 240"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1168 240 L1216 240"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1376 240 L1424 240"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M464 288 L464 400"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M544 432 L664 432 Q672 432 672 424 L672 272"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M880 288 L880 392"
              marker-end="url(#pf1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M36 204 H108 A36 36 0 0 1 108 276 H36 A36 36 0 0 1 36 204 Z"
            ></path>
            <text class="cf-connector__label" x="72" y="231.5">
              Team submits a
            </text>
            <text class="cf-connector__label" x="72" y="248.5">
              project request
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="176"
              y="208"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="256" y="223">Review the</text>
            <text class="cf-connector__label" x="256" y="240">workload</text>
            <text class="cf-connector__label" x="256" y="257">
              architecture
            </text>
          </g>
          <g class="cf-connector">
            <polygon
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              points="464,192 544,240 464,288 384,240"
            ></polygon>
            <text class="cf-connector__label" x="464" y="231.5">On the</text>
            <text class="cf-connector__label" x="464" y="248.5">
              approved list?
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="592"
              y="208"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="672" y="231.5">
              Run the security
            </text>
            <text class="cf-connector__label" x="672" y="248.5">review</text>
          </g>
          <g class="cf-connector">
            <polygon
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              points="880,192 960,240 880,288 800,240"
            ></polygon>
            <text class="cf-connector__label" x="880" y="240">
              Review passed?
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="1008"
              y="208"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1088" y="231.5">
              Approve the
            </text>
            <text class="cf-connector__label" x="1088" y="248.5">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="1216"
              y="208"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1296" y="224">Create the</text>
            <text class="cf-connector__label" x="1296" y="241">project</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1296"
              y="257"
            >
              Bootstrap pipeline
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M1448 216 H1512 A24 24 0 0 1 1512 264 H1448 A24 24 0 0 1 1448 216 Z"
            ></path>
            <text class="cf-connector__label" x="1480" y="231.5">
              Notify the
            </text>
            <text class="cf-connector__label" x="1480" y="248.5">
              requester
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="384"
              y="400"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="464" y="423.5">
              Request an
            </text>
            <text class="cf-connector__label" x="464" y="440.5">
              exception review
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M828 392 H932 A28 28 0 0 1 932 448 H828 A28 28 0 0 1 828 392 Z"
            ></path>
            <text class="cf-connector__label" x="880" y="403">Return the</text>
            <text class="cf-connector__label" x="880" y="420">
              request to the
            </text>
            <text class="cf-connector__label" x="880" y="437">team</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="551.1"
              y="214"
              width="33.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="568" y="224">Yes</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="450.4"
              y="334"
              width="27.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="464" y="344">No</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="967.1"
              y="214"
              width="33.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="984" y="224">Yes</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="866.4"
              y="330"
              width="27.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="880" y="340">No</text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-process-flow-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Connectors</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Connectors"
          >
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="pf1l-flow-flow"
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
                    marker-end="url(#pf1l-flow-flow)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">
                Flow to the next step
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-process-flow-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Request a cloud project for a team workload
          </h2>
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},H={name:`Draft of the request flow`,args:{innerHTML:`<div
  class="cf-process-flow-canvas"
  role="region"
  tabindex="0"
  aria-label="Process flow canvas. Scroll sideways to see all of it."
>
  <div class="cf-process-flow-canvas__sheet">
    <div class="cf-process-flow-canvas__body">
      <div class="cf-process-flow-canvas__drawing">
        <svg
          class="cf-process-flow-canvas__canvas"
          viewBox="-4 164 1544 328"
          role="img"
          aria-label="Request a cloud project for a team workload. The team submits a project request. The Platform team reviews the workload architecture. If the workload is on the approved list, the security review follows. Otherwise the team requests an exception review first. If the review passes, the request is approved and the project is created. If not, the request returns to the team."
          focusable="false"
        >
          <defs>
            <marker
              id="pf2-flow"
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
              id="pf2-event"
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
              id="pf2-dep"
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
              id="pf2-bidir"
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
              d="M144 240 L176 240"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M336 240 L384 240"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M544 240 L592 240"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M752 240 L800 240"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M960 240 L1008 240"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1168 240 L1216 240"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1376 240 L1424 240"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M464 288 L464 400"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M544 432 L664 432 Q672 432 672 424 L672 272"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M880 288 L880 392"
              marker-end="url(#pf2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M36 204 H108 A36 36 0 0 1 108 276 H36 A36 36 0 0 1 36 204 Z"
            ></path>
            <text class="cf-connector__label" x="72" y="231.5">
              Team submits a
            </text>
            <text class="cf-connector__label" x="72" y="248.5">
              project request
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="176"
              y="208"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="256" y="223">Review the</text>
            <text class="cf-connector__label" x="256" y="240">workload</text>
            <text class="cf-connector__label" x="256" y="257">
              architecture
            </text>
          </g>
          <g class="cf-connector">
            <polygon
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              points="464,192 544,240 464,288 384,240"
            ></polygon>
            <text class="cf-connector__label" x="464" y="231.5">On the</text>
            <text class="cf-connector__label" x="464" y="248.5">
              approved list?
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="592"
              y="208"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="672" y="231.5">
              Run the security
            </text>
            <text class="cf-connector__label" x="672" y="248.5">review</text>
          </g>
          <g class="cf-connector">
            <polygon
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              points="880,192 960,240 880,288 800,240"
            ></polygon>
            <text class="cf-connector__label" x="880" y="240">
              Review passed?
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="1008"
              y="208"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1088" y="231.5">
              Approve the
            </text>
            <text class="cf-connector__label" x="1088" y="248.5">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="1216"
              y="208"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1296" y="224">Create the</text>
            <text class="cf-connector__label" x="1296" y="241">project</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1296"
              y="257"
            >
              Bootstrap pipeline
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M1448 216 H1512 A24 24 0 0 1 1512 264 H1448 A24 24 0 0 1 1448 216 Z"
            ></path>
            <text class="cf-connector__label" x="1480" y="231.5">
              Notify the
            </text>
            <text class="cf-connector__label" x="1480" y="248.5">
              requester
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="384"
              y="400"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="464" y="423.5">
              Request an
            </text>
            <text class="cf-connector__label" x="464" y="440.5">
              exception review
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M828 392 H932 A28 28 0 0 1 932 448 H828 A28 28 0 0 1 828 392 Z"
            ></path>
            <text class="cf-connector__label" x="880" y="403">Return the</text>
            <text class="cf-connector__label" x="880" y="420">
              request to the
            </text>
            <text class="cf-connector__label" x="880" y="437">team</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="551.1"
              y="214"
              width="33.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="568" y="224">Yes</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="450.4"
              y="334"
              width="27.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="464" y="344">No</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="967.1"
              y="214"
              width="33.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="984" y="224">Yes</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="866.4"
              y="330"
              width="27.2"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="880" y="340">No</text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-process-flow-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Connectors</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Connectors"
          >
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="pf2l-flow-flow"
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
                    marker-end="url(#pf2l-flow-flow)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">
                Flow to the next step
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-process-flow-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Request a cloud project for a team workload
          </h2>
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
            <dd class="cf-drawing-title-block__field-value">Draft</dd>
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
            <dd class="cf-drawing-title-block__field-value">0.9.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 2</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},U={name:`Short flow without decisions`,args:{innerHTML:`<div
  class="cf-process-flow-canvas"
  role="region"
  tabindex="0"
  aria-label="Process flow canvas. Scroll sideways to see all of it."
>
  <div class="cf-process-flow-canvas__sheet">
    <div class="cf-process-flow-canvas__body">
      <div class="cf-process-flow-canvas__drawing">
        <svg
          class="cf-process-flow-canvas__canvas"
          viewBox="-4 -4 968 148"
          role="img"
          aria-label="A short request flow: the team submits a request, the Platform team reviews it, and the project is created."
          focusable="false"
        >
          <defs>
            <marker
              id="pf3-flow"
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
              id="pf3-event"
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
              id="pf3-dep"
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
              id="pf3-bidir"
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
              d="M144 60 L176 60"
              marker-end="url(#pf3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M336 60 L384 60"
              marker-end="url(#pf3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M544 60 L592 60"
              marker-end="url(#pf3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M36 24 H108 A36 36 0 0 1 108 96 H36 A36 36 0 0 1 36 24 Z"
            ></path>
            <text class="cf-connector__label" x="72" y="51.5">
              Team submits a
            </text>
            <text class="cf-connector__label" x="72" y="68.5">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="176"
              y="28"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="256" y="51.5">Review the</text>
            <text class="cf-connector__label" x="256" y="68.5">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="384"
              y="28"
              width="160"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="464" y="44">Create the</text>
            <text class="cf-connector__label" x="464" y="61">project</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="464"
              y="77"
            >
              Bootstrap pipeline
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M616 36 H680 A24 24 0 0 1 680 84 H616 A24 24 0 0 1 616 36 Z"
            ></path>
            <text class="cf-connector__label" x="648" y="51.5">Notify the</text>
            <text class="cf-connector__label" x="648" y="68.5">requester</text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-process-flow-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Connectors</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Connectors"
          >
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="pf3l-flow-flow"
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
                    marker-end="url(#pf3l-flow-flow)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">
                Flow to the next step
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-process-flow-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Short project request flow
          </h2>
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
            <dd class="cf-drawing-title-block__field-value">0.2.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},er=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Full request flow",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-process-flow-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Process flow canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-process-flow-canvas__sheet\\">\\n    <div class=\\"cf-process-flow-canvas__body\\">\\n      <div class=\\"cf-process-flow-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-process-flow-canvas__canvas\\"\\n          viewBox=\\"-4 164 1544 328\\"\\n          role=\\"img\\"\\n          aria-label=\\"Request a cloud project for a team workload. The team submits a project request. The Platform team reviews the workload architecture. If the workload is on the approved list, the security review follows. Otherwise the team requests an exception review first. If the review passes, the request is approved and the project is created. If not, the request returns to the team.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"pf1-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"pf1-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"pf1-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"pf1-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M144 240 L176 240\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M336 240 L384 240\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M544 240 L592 240\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M752 240 L800 240\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M960 240 L1008 240\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1168 240 L1216 240\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1376 240 L1424 240\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M464 288 L464 400\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M544 432 L664 432 Q672 432 672 424 L672 272\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M880 288 L880 392\\"\\n              marker-end=\\"url(#pf1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M36 204 H108 A36 36 0 0 1 108 276 H36 A36 36 0 0 1 36 204 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"72\\" y=\\"231.5\\">\\n              Team submits a\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"72\\" y=\\"248.5\\">\\n              project request\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"176\\"\\n              y=\\"208\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"256\\" y=\\"223\\">Review the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"256\\" y=\\"240\\">workload</text>\\n            <text class=\\"cf-connector__label\\" x=\\"256\\" y=\\"257\\">\\n              architecture\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <polygon\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              points=\\"464,192 544,240 464,288 384,240\\"\\n            ></polygon>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"231.5\\">On the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"248.5\\">\\n              approved list?\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"592\\"\\n              y=\\"208\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"672\\" y=\\"231.5\\">\\n              Run the security\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"672\\" y=\\"248.5\\">review</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <polygon\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              points=\\"880,192 960,240 880,288 800,240\\"\\n            ></polygon>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"240\\">\\n              Review passed?\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"1008\\"\\n              y=\\"208\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1088\\" y=\\"231.5\\">\\n              Approve the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1088\\" y=\\"248.5\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"1216\\"\\n              y=\\"208\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1296\\" y=\\"224\\">Create the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"1296\\" y=\\"241\\">project</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1296\\"\\n              y=\\"257\\"\\n            >\\n              Bootstrap pipeline\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M1448 216 H1512 A24 24 0 0 1 1512 264 H1448 A24 24 0 0 1 1448 216 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1480\\" y=\\"231.5\\">\\n              Notify the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1480\\" y=\\"248.5\\">\\n              requester\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"384\\"\\n              y=\\"400\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"423.5\\">\\n              Request an\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"440.5\\">\\n              exception review\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M828 392 H932 A28 28 0 0 1 932 448 H828 A28 28 0 0 1 828 392 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"403\\">Return the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"420\\">\\n              request to the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"437\\">team</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"551.1\\"\\n              y=\\"214\\"\\n              width=\\"33.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"568\\" y=\\"224\\">Yes</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"450.4\\"\\n              y=\\"334\\"\\n              width=\\"27.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"344\\">No</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"967.1\\"\\n              y=\\"214\\"\\n              width=\\"33.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"984\\" y=\\"224\\">Yes</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"866.4\\"\\n              y=\\"330\\"\\n              width=\\"27.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"340\\">No</text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-process-flow-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    d=\\"M10 5 H42 A8 8 0 0 1 42 21 H10 A8 8 0 0 1 10 5 Z\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Start or end</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n                    x=\\"2\\"\\n                    y=\\"4\\"\\n                    width=\\"48\\"\\n                    height=\\"18\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Process step</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <polygon\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    points=\\"26,1 44,13 26,25 8,13\\"\\n                  ></polygon>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Decision</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Connectors\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"pf1l-flow-flow\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M2 13 L48 13\\"\\n                    marker-end=\\"url(#pf1l-flow-flow)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Flow to the next step\\n              </span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-process-flow-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Request a cloud project for a team workload\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Project request process\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Approved</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1.2.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Draft of the request flow",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-process-flow-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Process flow canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-process-flow-canvas__sheet\\">\\n    <div class=\\"cf-process-flow-canvas__body\\">\\n      <div class=\\"cf-process-flow-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-process-flow-canvas__canvas\\"\\n          viewBox=\\"-4 164 1544 328\\"\\n          role=\\"img\\"\\n          aria-label=\\"Request a cloud project for a team workload. The team submits a project request. The Platform team reviews the workload architecture. If the workload is on the approved list, the security review follows. Otherwise the team requests an exception review first. If the review passes, the request is approved and the project is created. If not, the request returns to the team.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"pf2-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"pf2-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"pf2-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"pf2-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M144 240 L176 240\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M336 240 L384 240\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M544 240 L592 240\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M752 240 L800 240\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M960 240 L1008 240\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1168 240 L1216 240\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1376 240 L1424 240\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M464 288 L464 400\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M544 432 L664 432 Q672 432 672 424 L672 272\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M880 288 L880 392\\"\\n              marker-end=\\"url(#pf2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M36 204 H108 A36 36 0 0 1 108 276 H36 A36 36 0 0 1 36 204 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"72\\" y=\\"231.5\\">\\n              Team submits a\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"72\\" y=\\"248.5\\">\\n              project request\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"176\\"\\n              y=\\"208\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"256\\" y=\\"223\\">Review the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"256\\" y=\\"240\\">workload</text>\\n            <text class=\\"cf-connector__label\\" x=\\"256\\" y=\\"257\\">\\n              architecture\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <polygon\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              points=\\"464,192 544,240 464,288 384,240\\"\\n            ></polygon>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"231.5\\">On the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"248.5\\">\\n              approved list?\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"592\\"\\n              y=\\"208\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"672\\" y=\\"231.5\\">\\n              Run the security\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"672\\" y=\\"248.5\\">review</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <polygon\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              points=\\"880,192 960,240 880,288 800,240\\"\\n            ></polygon>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"240\\">\\n              Review passed?\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"1008\\"\\n              y=\\"208\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1088\\" y=\\"231.5\\">\\n              Approve the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1088\\" y=\\"248.5\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"1216\\"\\n              y=\\"208\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1296\\" y=\\"224\\">Create the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"1296\\" y=\\"241\\">project</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1296\\"\\n              y=\\"257\\"\\n            >\\n              Bootstrap pipeline\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M1448 216 H1512 A24 24 0 0 1 1512 264 H1448 A24 24 0 0 1 1448 216 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1480\\" y=\\"231.5\\">\\n              Notify the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1480\\" y=\\"248.5\\">\\n              requester\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"384\\"\\n              y=\\"400\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"423.5\\">\\n              Request an\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"440.5\\">\\n              exception review\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M828 392 H932 A28 28 0 0 1 932 448 H828 A28 28 0 0 1 828 392 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"403\\">Return the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"420\\">\\n              request to the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"437\\">team</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"551.1\\"\\n              y=\\"214\\"\\n              width=\\"33.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"568\\" y=\\"224\\">Yes</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"450.4\\"\\n              y=\\"334\\"\\n              width=\\"27.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"344\\">No</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"967.1\\"\\n              y=\\"214\\"\\n              width=\\"33.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"984\\" y=\\"224\\">Yes</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"866.4\\"\\n              y=\\"330\\"\\n              width=\\"27.2\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"880\\" y=\\"340\\">No</text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-process-flow-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    d=\\"M10 5 H42 A8 8 0 0 1 42 21 H10 A8 8 0 0 1 10 5 Z\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Start or end</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n                    x=\\"2\\"\\n                    y=\\"4\\"\\n                    width=\\"48\\"\\n                    height=\\"18\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Process step</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <polygon\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    points=\\"26,1 44,13 26,25 8,13\\"\\n                  ></polygon>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Decision</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Connectors\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"pf2l-flow-flow\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M2 13 L48 13\\"\\n                    marker-end=\\"url(#pf2l-flow-flow)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Flow to the next step\\n              </span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-process-flow-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Request a cloud project for a team workload\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Project request process\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Draft</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">0.9.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 2</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Short flow without decisions",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-process-flow-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Process flow canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-process-flow-canvas__sheet\\">\\n    <div class=\\"cf-process-flow-canvas__body\\">\\n      <div class=\\"cf-process-flow-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-process-flow-canvas__canvas\\"\\n          viewBox=\\"-4 -4 968 148\\"\\n          role=\\"img\\"\\n          aria-label=\\"A short request flow: the team submits a request, the Platform team reviews it, and the project is created.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"pf3-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"pf3-event\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"pf3-dep\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n            </marker>\\n            <marker\\n              id=\\"pf3-bidir\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M144 60 L176 60\\"\\n              marker-end=\\"url(#pf3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M336 60 L384 60\\"\\n              marker-end=\\"url(#pf3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M544 60 L592 60\\"\\n              marker-end=\\"url(#pf3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M36 24 H108 A36 36 0 0 1 108 96 H36 A36 36 0 0 1 36 24 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"72\\" y=\\"51.5\\">\\n              Team submits a\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"72\\" y=\\"68.5\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"176\\"\\n              y=\\"28\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"256\\" y=\\"51.5\\">Review the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"256\\" y=\\"68.5\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"384\\"\\n              y=\\"28\\"\\n              width=\\"160\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"44\\">Create the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"464\\" y=\\"61\\">project</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"464\\"\\n              y=\\"77\\"\\n            >\\n              Bootstrap pipeline\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M616 36 H680 A24 24 0 0 1 680 84 H616 A24 24 0 0 1 616 36 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"648\\" y=\\"51.5\\">Notify the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"648\\" y=\\"68.5\\">requester</text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-process-flow-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    d=\\"M10 5 H42 A8 8 0 0 1 42 21 H10 A8 8 0 0 1 10 5 Z\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Start or end</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n                    x=\\"2\\"\\n                    y=\\"4\\"\\n                    width=\\"48\\"\\n                    height=\\"18\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Process step</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <polygon\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    points=\\"26,1 44,13 26,25 8,13\\"\\n                  ></polygon>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Decision</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Connectors\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"pf3l-flow-flow\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M2 13 L48 13\\"\\n                    marker-end=\\"url(#pf3l-flow-flow)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">\\n                Flow to the next step\\n              </span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-process-flow-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Short project request flow\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Project request process\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">In review</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">0.2.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var nr=t({Sample1:()=>W,Sample2:()=>G,Sample3:()=>K,__namedExportsOrder:()=>ir,default:()=>rr}),rr,W,G,K,ir;function ar(){return(ar=e((()=>{n(),rr={render:r,title:`Components/Diagram/Sequence diagram canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`The sequence diagram canvas shows the messages between 2 to 6 parties in time order from the top down, with one vertical lifeline for each party.

\`.cf-sequence-diagram-canvas\``}},confection:{guidance:`## When to use

- Explain an interaction between systems, such as how a customer signs in to the service console through the Example Company login.
- Review an API call sequence before building it.

## When not to use

- Steps performed by people with decisions: use [\`process-flow-canvas\`](?path=/docs/components-diagram-process-flow-canvas--docs).
- Systems and their static connections: use [\`architecture-sheet\`](?path=/docs/components-diagram-architecture-sheet--docs).
- Handoffs between teams: use [\`swimlane-canvas\`](?path=/docs/components-diagram-swimlane-canvas--docs).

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
- [\`architecture-sheet\`](?path=/docs/components-diagram-architecture-sheet--docs): the static view of the same systems.`,components:{},events:[]}}},W={name:`Approved sign-in sequence`,args:{innerHTML:`<div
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},G={name:`Sequence in review`,args:{innerHTML:`<div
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},K={name:`The four message kinds`,args:{innerHTML:`<div class="cf-stack">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ir=[`Sample1`,`Sample2`,`Sample3`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}}})))()}var or=t({Sample1:()=>q,Sample2:()=>J,Sample3:()=>Y,__namedExportsOrder:()=>cr,default:()=>sr}),sr,q,J,Y,cr;function lr(){return(lr=e((()=>{n(),sr={render:r,title:`Components/Diagram/Swimlane canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`The swimlane canvas divides a process into horizontal lanes, one for each owner, so that every step sits with the team that performs it.

\`.cf-swimlane-canvas\``}},confection:{guidance:`## When to use

- Show who does what in a handoff-heavy process, such as a project request that passes from an account to the service team, the security office, and a pipeline.
- Find the handoffs that delay a process.

## When not to use

- A process owned by one team: use [\`process-flow-canvas\`](?path=/docs/components-diagram-process-flow-canvas--docs).
- Parts of a system: use [\`architecture-sheet\`](?path=/docs/components-diagram-architecture-sheet--docs).
- Messages between systems: use [\`sequence-diagram-canvas\`](?path=/docs/components-diagram-sequence-diagram-canvas--docs).

## Content rules

1. Example title: "Project request handoffs, from request to access".
2. Example lanes, top to bottom: "Account requester"; "Example Company support team"; "Information security office"; "Bootstrap pipeline".
3. Example steps: Account requester "Submit the project request"; Example Company support team "Review the architecture"; Information security office "Complete the security review"; Example Company support team "Approve the request"; Bootstrap pipeline "Create the project"; Account requester "Confirm access".
4. Lane headers are team names in sentence case. A person's name is never a lane.

## Accessibility

- 1.1.1 Non-text content: the diagram has a text description that states what it shows, in the order of the steps. In an \`svg\` it is the \`title\` and the \`desc\`.
- 1.4.1 Use of color: connector kinds differ by dash and label, and node kinds differ by shape and label. A status on a node has an icon and a word.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its fill.
- 1.4.11 Non-text contrast: lines and shape borders are 3:1 or more against the sheet.
- 1.3.2 Meaningful sequence: the reading order of the text description is lanes from top to bottom, and within each lane the steps from left to right, merged into time order.
- ARIA pattern: none. An \`svg\` diagram has \`role="img"\` with a title and description when it has no interactive parts.

## Related items

- [\`swimlane\`](?path=/docs/components-diagram-swimlane--docs): the lane element.
- [\`process-flow-canvas\`](?path=/docs/components-diagram-process-flow-canvas--docs): a flow with one owner.
- [\`timeline-slide\`](?path=/docs/components-slides-timeline-slide--docs): dates for the same process.`,components:{},events:[]}}},q={name:`Four lanes in review`,args:{innerHTML:`<div
  class="cf-swimlane-canvas"
  role="region"
  tabindex="0"
  aria-label="Swimlane canvas. Scroll sideways to see all of it."
>
  <div class="cf-swimlane-canvas__sheet">
    <div class="cf-swimlane-canvas__body">
      <div class="cf-swimlane-canvas__drawing">
        <svg
          class="cf-swimlane-canvas__canvas"
          viewBox="-4 -4 1568 648"
          role="img"
          aria-label="Project request handoffs, from request to access, in 4 lanes. The team requester submits the request. The Platform team reviews the architecture. The security office completes the security review and decides whether controls are met. If they are, the Platform team approves, the bootstrap pipeline creates the project, and the requester confirms access."
          focusable="false"
        >
          <defs>
            <marker
              id="sw1-flow"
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
          <g class="cf-swimlane">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="0"
              width="1560"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="0"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="72.5">
              Team requester
            </text>
            <text class="cf-swimlane__detail" x="80" y="88">Records team</text>
          </g>
          <g class="cf-swimlane cf-swimlane--alternate">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="160"
              width="1560"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="160"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="232.5">
              Platform team
            </text>
            <text class="cf-swimlane__detail" x="80" y="248">Cloud team</text>
          </g>
          <g class="cf-swimlane">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="320"
              width="1560"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="320"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="392.5">
              Security office
            </text>
            <text class="cf-swimlane__detail" x="80" y="408">
              Security review
            </text>
          </g>
          <g class="cf-swimlane cf-swimlane--alternate">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="480"
              width="1560"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="480"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="552.5">
              Bootstrap pipeline
            </text>
            <text class="cf-swimlane__detail" x="80" y="568">
              Pipeline tool
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M296 80 L344 80"
              marker-end="url(#sw1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M480 80 L496 80 Q504 80 504 88 L504 232 Q504 240 512 240 L528 240"
              marker-end="url(#sw1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M664 240 L680 240 Q688 240 688 248 L688 392 Q688 400 696 400 L712 400"
              marker-end="url(#sw1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M848 400 L896 400"
              marker-end="url(#sw1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1016 400 L1032 400 Q1040 400 1040 392 L1040 248 Q1040 240 1048 240 L1064 240"
              marker-end="url(#sw1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M956 352 L956 112"
              marker-end="url(#sw1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1200 240 L1216 240 Q1224 240 1224 248 L1224 552 Q1224 560 1232 560 L1248 560"
              marker-end="url(#sw1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1384 560 L1400 560 Q1408 560 1408 552 L1408 88 Q1408 80 1416 80 L1432 80"
              marker-end="url(#sw1-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M208 56 H272 A24 24 0 0 1 272 104 H208 A24 24 0 0 1 208 56 Z"
            ></path>
            <text class="cf-connector__label" x="240" y="71.5">Project</text>
            <text class="cf-connector__label" x="240" y="88.5">needed</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="344"
              y="48"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="412" y="63">Submit the</text>
            <text class="cf-connector__label" x="412" y="80">project</text>
            <text class="cf-connector__label" x="412" y="97">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="528"
              y="208"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="596" y="231.5">
              Review the
            </text>
            <text class="cf-connector__label" x="596" y="248.5">
              architecture
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="712"
              y="368"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="780" y="383">
              Complete the
            </text>
            <text class="cf-connector__label" x="780" y="400">security</text>
            <text class="cf-connector__label" x="780" y="417">review</text>
          </g>
          <g class="cf-connector">
            <polygon
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              points="956,352 1016,400 956,448 896,400"
            ></polygon>
            <text class="cf-connector__label" x="956" y="391.5">Controls</text>
            <text class="cf-connector__label" x="956" y="408.5">met?</text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 48 H992 A32 32 0 0 1 992 112 H920 A32 32 0 0 1 920 48 Z"
            ></path>
            <text class="cf-connector__label" x="956" y="71.5">Return the</text>
            <text class="cf-connector__label" x="956" y="88.5">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="1064"
              y="208"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1132" y="231.5">
              Approve the
            </text>
            <text class="cf-connector__label" x="1132" y="248.5">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="1248"
              y="520"
              width="136"
              height="80"
            ></rect>
            <text class="cf-connector__label" x="1316" y="536.5">
              Create the
            </text>
            <text class="cf-connector__label" x="1316" y="553.5">project</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1316"
              y="569.5"
            >
              Bootstrap
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1316"
              y="584.5"
            >
              pipeline
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M1456 56 H1520 A24 24 0 0 1 1520 104 H1456 A24 24 0 0 1 1456 56 Z"
            ></path>
            <text class="cf-connector__label" x="1488" y="71.5">Confirm</text>
            <text class="cf-connector__label" x="1488" y="88.5">access</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="447.5"
              y="120"
              width="113"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="504" y="130">
              Project request
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="631.5"
              y="280"
              width="113"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="688" y="290">
              Reviewed design
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="1023.1"
              y="280"
              width="33.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="1040" y="290">Yes</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="879.7"
              y="222"
              width="152.6"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="956" y="232">
              No: findings returned
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="1164.2"
              y="390"
              width="119.6"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="1224" y="400">
              Approved request
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="1358.1"
              y="280"
              width="99.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="1408" y="290">
              Project ready
            </text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-swimlane-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Connectors</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Connectors"
          >
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="sw1l-flow-flow"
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
                    marker-end="url(#sw1l-flow-flow)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Flow or handoff</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-swimlane-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Project request handoffs, from request to access
          </h2>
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
            <dd class="cf-drawing-title-block__field-value">0.4.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},J={name:`Four lanes approved`,args:{innerHTML:`<div
  class="cf-swimlane-canvas"
  role="region"
  tabindex="0"
  aria-label="Swimlane canvas. Scroll sideways to see all of it."
>
  <div class="cf-swimlane-canvas__sheet">
    <div class="cf-swimlane-canvas__body">
      <div class="cf-swimlane-canvas__drawing">
        <svg
          class="cf-swimlane-canvas__canvas"
          viewBox="-4 -4 1568 648"
          role="img"
          aria-label="Project request handoffs, from request to access, in 4 lanes. The team requester submits the request. The Platform team reviews the architecture. The security office completes the security review and decides whether controls are met. If they are, the Platform team approves, the bootstrap pipeline creates the project, and the requester confirms access."
          focusable="false"
        >
          <defs>
            <marker
              id="sw2-flow"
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
          <g class="cf-swimlane">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="0"
              width="1560"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="0"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="72.5">
              Team requester
            </text>
            <text class="cf-swimlane__detail" x="80" y="88">Records team</text>
          </g>
          <g class="cf-swimlane cf-swimlane--alternate">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="160"
              width="1560"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="160"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="232.5">
              Platform team
            </text>
            <text class="cf-swimlane__detail" x="80" y="248">Cloud team</text>
          </g>
          <g class="cf-swimlane">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="320"
              width="1560"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="320"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="392.5">
              Security office
            </text>
            <text class="cf-swimlane__detail" x="80" y="408">
              Security review
            </text>
          </g>
          <g class="cf-swimlane cf-swimlane--alternate">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="480"
              width="1560"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="480"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="552.5">
              Bootstrap pipeline
            </text>
            <text class="cf-swimlane__detail" x="80" y="568">
              Pipeline tool
            </text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M296 80 L344 80"
              marker-end="url(#sw2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M480 80 L496 80 Q504 80 504 88 L504 232 Q504 240 512 240 L528 240"
              marker-end="url(#sw2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M664 240 L680 240 Q688 240 688 248 L688 392 Q688 400 696 400 L712 400"
              marker-end="url(#sw2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M848 400 L896 400"
              marker-end="url(#sw2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1016 400 L1032 400 Q1040 400 1040 392 L1040 248 Q1040 240 1048 240 L1064 240"
              marker-end="url(#sw2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M956 352 L956 112"
              marker-end="url(#sw2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1200 240 L1216 240 Q1224 240 1224 248 L1224 552 Q1224 560 1232 560 L1248 560"
              marker-end="url(#sw2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M1384 560 L1400 560 Q1408 560 1408 552 L1408 88 Q1408 80 1416 80 L1432 80"
              marker-end="url(#sw2-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M208 56 H272 A24 24 0 0 1 272 104 H208 A24 24 0 0 1 208 56 Z"
            ></path>
            <text class="cf-connector__label" x="240" y="71.5">Project</text>
            <text class="cf-connector__label" x="240" y="88.5">needed</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="344"
              y="48"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="412" y="63">Submit the</text>
            <text class="cf-connector__label" x="412" y="80">project</text>
            <text class="cf-connector__label" x="412" y="97">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="528"
              y="208"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="596" y="231.5">
              Review the
            </text>
            <text class="cf-connector__label" x="596" y="248.5">
              architecture
            </text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="712"
              y="368"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="780" y="383">
              Complete the
            </text>
            <text class="cf-connector__label" x="780" y="400">security</text>
            <text class="cf-connector__label" x="780" y="417">review</text>
          </g>
          <g class="cf-connector">
            <polygon
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              points="956,352 1016,400 956,448 896,400"
            ></polygon>
            <text class="cf-connector__label" x="956" y="391.5">Controls</text>
            <text class="cf-connector__label" x="956" y="408.5">met?</text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M920 48 H992 A32 32 0 0 1 992 112 H920 A32 32 0 0 1 920 48 Z"
            ></path>
            <text class="cf-connector__label" x="956" y="71.5">Return the</text>
            <text class="cf-connector__label" x="956" y="88.5">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="1064"
              y="208"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="1132" y="231.5">
              Approve the
            </text>
            <text class="cf-connector__label" x="1132" y="248.5">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="1248"
              y="520"
              width="136"
              height="80"
            ></rect>
            <text class="cf-connector__label" x="1316" y="536.5">
              Create the
            </text>
            <text class="cf-connector__label" x="1316" y="553.5">project</text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1316"
              y="569.5"
            >
              Bootstrap
            </text>
            <text
              class="cf-connector__label"
              style="fill: var(--cf-color-text-secondary)"
              x="1316"
              y="584.5"
            >
              pipeline
            </text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M1456 56 H1520 A24 24 0 0 1 1520 104 H1456 A24 24 0 0 1 1456 56 Z"
            ></path>
            <text class="cf-connector__label" x="1488" y="71.5">Confirm</text>
            <text class="cf-connector__label" x="1488" y="88.5">access</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="447.5"
              y="120"
              width="113"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="504" y="130">
              Project request
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="631.5"
              y="280"
              width="113"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="688" y="290">
              Reviewed design
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="1023.1"
              y="280"
              width="33.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="1040" y="290">Yes</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="879.7"
              y="222"
              width="152.6"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="956" y="232">
              No: findings returned
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="1164.2"
              y="390"
              width="119.6"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="1224" y="400">
              Approved request
            </text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="1358.1"
              y="280"
              width="99.8"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="1408" y="290">
              Project ready
            </text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-swimlane-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Connectors</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Connectors"
          >
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="sw2l-flow-flow"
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
                    marker-end="url(#sw2l-flow-flow)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Flow or handoff</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-swimlane-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Project request handoffs, from request to access
          </h2>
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
            <dd class="cf-drawing-title-block__field-value">1.0.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y={name:`Two lanes`,args:{innerHTML:`<div
  class="cf-swimlane-canvas"
  role="region"
  tabindex="0"
  aria-label="Swimlane canvas. Scroll sideways to see all of it."
>
  <div class="cf-swimlane-canvas__sheet">
    <div class="cf-swimlane-canvas__body">
      <div class="cf-swimlane-canvas__drawing">
        <svg
          class="cf-swimlane-canvas__canvas"
          viewBox="-4 -4 1008 328"
          role="img"
          aria-label="A two-lane handoff: the team requester submits a request and the Platform team approves it."
          focusable="false"
        >
          <defs>
            <marker
              id="sw3-flow"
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
          <g class="cf-swimlane">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="0"
              width="1000"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="0"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="72.5">
              Team requester
            </text>
            <text class="cf-swimlane__detail" x="80" y="88">Records team</text>
          </g>
          <g class="cf-swimlane cf-swimlane--alternate">
            <rect
              class="cf-swimlane__band"
              x="0"
              y="160"
              width="1000"
              height="160"
            ></rect>
            <rect
              class="cf-swimlane__header"
              x="0"
              y="160"
              width="160"
              height="160"
            ></rect>
            <text class="cf-swimlane__title" x="80" y="232.5">
              Platform team
            </text>
            <text class="cf-swimlane__detail" x="80" y="248">Cloud team</text>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M296 80 L344 80"
              marker-end="url(#sw3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M480 80 L496 80 Q504 80 504 88 L504 232 Q504 240 512 240 L528 240"
              marker-end="url(#sw3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              class="cf-connector__line"
              d="M664 240 L720 240"
              marker-end="url(#sw3-flow)"
            ></path>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M208 56 H272 A24 24 0 0 1 272 104 H208 A24 24 0 0 1 208 56 Z"
            ></path>
            <text class="cf-connector__label" x="240" y="71.5">Project</text>
            <text class="cf-connector__label" x="240" y="88.5">needed</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="344"
              y="48"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="412" y="63">Submit the</text>
            <text class="cf-connector__label" x="412" y="80">project</text>
            <text class="cf-connector__label" x="412" y="97">request</text>
          </g>
          <g class="cf-connector">
            <rect
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
              x="528"
              y="208"
              width="136"
              height="64"
            ></rect>
            <text class="cf-connector__label" x="596" y="231.5">
              Approve the
            </text>
            <text class="cf-connector__label" x="596" y="248.5">request</text>
          </g>
          <g class="cf-connector">
            <path
              style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)"
              d="M744 216 H808 A24 24 0 0 1 808 264 H744 A24 24 0 0 1 744 216 Z"
            ></path>
            <text class="cf-connector__label" x="776" y="231.5">Request</text>
            <text class="cf-connector__label" x="776" y="248.5">approved</text>
          </g>
          <g class="cf-connector">
            <rect
              fill="var(--cf-color-background-canvas)"
              x="447.5"
              y="120"
              width="113"
              height="20"
            ></rect>
            <text class="cf-connector__label" x="504" y="130">
              Project request
            </text>
          </g>
        </svg>
      </div>
    </div>
    <div class="cf-swimlane-canvas__strip">
      <div class="cf-diagram-legend" role="group" aria-label="Diagram legend">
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
          </ul>
        </div>
        <div class="cf-diagram-legend__group">
          <p class="cf-diagram-legend__title">Connectors</p>
          <ul
            class="cf-diagram-legend__list"
            role="list"
            aria-label="Connectors"
          >
            <li class="cf-diagram-legend__item">
              <svg
                class="cf-diagram-legend__symbol"
                viewBox="0 0 52 26"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <marker
                    id="sw3l-flow-flow"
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
                    marker-end="url(#sw3l-flow-flow)"
                  ></path>
                </g>
              </svg>
              <span class="cf-diagram-legend__label">Flow or handoff</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
    <div class="cf-swimlane-canvas__title-block">
      <div class="cf-drawing-title-block">
        <div class="cf-drawing-title-block__header">
          <h2 class="cf-drawing-title-block__title">
            Two-lane request handoff
          </h2>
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
            <dd class="cf-drawing-title-block__field-value">Draft</dd>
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
            <dd class="cf-drawing-title-block__field-value">0.1.0</dd>
          </div>
          <div class="cf-drawing-title-block__field">
            <dt class="cf-drawing-title-block__field-label">Sheet</dt>
            <dd class="cf-drawing-title-block__field-value">1 of 1</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cr=[`Sample1`,`Sample2`,`Sample3`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Four lanes in review",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-swimlane-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Swimlane canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-swimlane-canvas__sheet\\">\\n    <div class=\\"cf-swimlane-canvas__body\\">\\n      <div class=\\"cf-swimlane-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-swimlane-canvas__canvas\\"\\n          viewBox=\\"-4 -4 1568 648\\"\\n          role=\\"img\\"\\n          aria-label=\\"Project request handoffs, from request to access, in 4 lanes. The team requester submits the request. The Platform team reviews the architecture. The security office completes the security review and decides whether controls are met. If they are, the Platform team approves, the bootstrap pipeline creates the project, and the requester confirms access.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"sw1-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-swimlane\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"0\\"\\n              width=\\"1560\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"0\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"72.5\\">\\n              Team requester\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"88\\">Records team</text>\\n          </g>\\n          <g class=\\"cf-swimlane cf-swimlane--alternate\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"160\\"\\n              width=\\"1560\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"160\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"232.5\\">\\n              Platform team\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"248\\">Cloud team</text>\\n          </g>\\n          <g class=\\"cf-swimlane\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"320\\"\\n              width=\\"1560\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"320\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"392.5\\">\\n              Security office\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"408\\">\\n              Security review\\n            </text>\\n          </g>\\n          <g class=\\"cf-swimlane cf-swimlane--alternate\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"480\\"\\n              width=\\"1560\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"480\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"552.5\\">\\n              Bootstrap pipeline\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"568\\">\\n              Pipeline tool\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M296 80 L344 80\\"\\n              marker-end=\\"url(#sw1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M480 80 L496 80 Q504 80 504 88 L504 232 Q504 240 512 240 L528 240\\"\\n              marker-end=\\"url(#sw1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M664 240 L680 240 Q688 240 688 248 L688 392 Q688 400 696 400 L712 400\\"\\n              marker-end=\\"url(#sw1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M848 400 L896 400\\"\\n              marker-end=\\"url(#sw1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1016 400 L1032 400 Q1040 400 1040 392 L1040 248 Q1040 240 1048 240 L1064 240\\"\\n              marker-end=\\"url(#sw1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M956 352 L956 112\\"\\n              marker-end=\\"url(#sw1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1200 240 L1216 240 Q1224 240 1224 248 L1224 552 Q1224 560 1232 560 L1248 560\\"\\n              marker-end=\\"url(#sw1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1384 560 L1400 560 Q1408 560 1408 552 L1408 88 Q1408 80 1416 80 L1432 80\\"\\n              marker-end=\\"url(#sw1-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M208 56 H272 A24 24 0 0 1 272 104 H208 A24 24 0 0 1 208 56 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"240\\" y=\\"71.5\\">Project</text>\\n            <text class=\\"cf-connector__label\\" x=\\"240\\" y=\\"88.5\\">needed</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"344\\"\\n              y=\\"48\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"412\\" y=\\"63\\">Submit the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"412\\" y=\\"80\\">project</text>\\n            <text class=\\"cf-connector__label\\" x=\\"412\\" y=\\"97\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"528\\"\\n              y=\\"208\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"596\\" y=\\"231.5\\">\\n              Review the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"596\\" y=\\"248.5\\">\\n              architecture\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"712\\"\\n              y=\\"368\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"780\\" y=\\"383\\">\\n              Complete the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"780\\" y=\\"400\\">security</text>\\n            <text class=\\"cf-connector__label\\" x=\\"780\\" y=\\"417\\">review</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <polygon\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              points=\\"956,352 1016,400 956,448 896,400\\"\\n            ></polygon>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"391.5\\">Controls</text>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"408.5\\">met?</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 48 H992 A32 32 0 0 1 992 112 H920 A32 32 0 0 1 920 48 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"71.5\\">Return the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"88.5\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"1064\\"\\n              y=\\"208\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1132\\" y=\\"231.5\\">\\n              Approve the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1132\\" y=\\"248.5\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"1248\\"\\n              y=\\"520\\"\\n              width=\\"136\\"\\n              height=\\"80\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1316\\" y=\\"536.5\\">\\n              Create the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1316\\" y=\\"553.5\\">project</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1316\\"\\n              y=\\"569.5\\"\\n            >\\n              Bootstrap\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1316\\"\\n              y=\\"584.5\\"\\n            >\\n              pipeline\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M1456 56 H1520 A24 24 0 0 1 1520 104 H1456 A24 24 0 0 1 1456 56 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1488\\" y=\\"71.5\\">Confirm</text>\\n            <text class=\\"cf-connector__label\\" x=\\"1488\\" y=\\"88.5\\">access</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"447.5\\"\\n              y=\\"120\\"\\n              width=\\"113\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"504\\" y=\\"130\\">\\n              Project request\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"631.5\\"\\n              y=\\"280\\"\\n              width=\\"113\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"688\\" y=\\"290\\">\\n              Reviewed design\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"1023.1\\"\\n              y=\\"280\\"\\n              width=\\"33.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1040\\" y=\\"290\\">Yes</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"879.7\\"\\n              y=\\"222\\"\\n              width=\\"152.6\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"232\\">\\n              No: findings returned\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"1164.2\\"\\n              y=\\"390\\"\\n              width=\\"119.6\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1224\\" y=\\"400\\">\\n              Approved request\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"1358.1\\"\\n              y=\\"280\\"\\n              width=\\"99.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1408\\" y=\\"290\\">\\n              Project ready\\n            </text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-swimlane-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    d=\\"M10 5 H42 A8 8 0 0 1 42 21 H10 A8 8 0 0 1 10 5 Z\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Start or end</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n                    x=\\"2\\"\\n                    y=\\"4\\"\\n                    width=\\"48\\"\\n                    height=\\"18\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Process step</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <polygon\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    points=\\"26,1 44,13 26,25 8,13\\"\\n                  ></polygon>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Decision</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Connectors\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"sw1l-flow-flow\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M2 13 L48 13\\"\\n                    marker-end=\\"url(#sw1l-flow-flow)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Flow or handoff</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-swimlane-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Project request handoffs, from request to access\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Project request process\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">In review</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">0.4.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Four lanes approved",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-swimlane-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Swimlane canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-swimlane-canvas__sheet\\">\\n    <div class=\\"cf-swimlane-canvas__body\\">\\n      <div class=\\"cf-swimlane-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-swimlane-canvas__canvas\\"\\n          viewBox=\\"-4 -4 1568 648\\"\\n          role=\\"img\\"\\n          aria-label=\\"Project request handoffs, from request to access, in 4 lanes. The team requester submits the request. The Platform team reviews the architecture. The security office completes the security review and decides whether controls are met. If they are, the Platform team approves, the bootstrap pipeline creates the project, and the requester confirms access.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"sw2-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-swimlane\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"0\\"\\n              width=\\"1560\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"0\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"72.5\\">\\n              Team requester\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"88\\">Records team</text>\\n          </g>\\n          <g class=\\"cf-swimlane cf-swimlane--alternate\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"160\\"\\n              width=\\"1560\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"160\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"232.5\\">\\n              Platform team\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"248\\">Cloud team</text>\\n          </g>\\n          <g class=\\"cf-swimlane\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"320\\"\\n              width=\\"1560\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"320\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"392.5\\">\\n              Security office\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"408\\">\\n              Security review\\n            </text>\\n          </g>\\n          <g class=\\"cf-swimlane cf-swimlane--alternate\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"480\\"\\n              width=\\"1560\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"480\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"552.5\\">\\n              Bootstrap pipeline\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"568\\">\\n              Pipeline tool\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M296 80 L344 80\\"\\n              marker-end=\\"url(#sw2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M480 80 L496 80 Q504 80 504 88 L504 232 Q504 240 512 240 L528 240\\"\\n              marker-end=\\"url(#sw2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M664 240 L680 240 Q688 240 688 248 L688 392 Q688 400 696 400 L712 400\\"\\n              marker-end=\\"url(#sw2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M848 400 L896 400\\"\\n              marker-end=\\"url(#sw2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1016 400 L1032 400 Q1040 400 1040 392 L1040 248 Q1040 240 1048 240 L1064 240\\"\\n              marker-end=\\"url(#sw2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M956 352 L956 112\\"\\n              marker-end=\\"url(#sw2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1200 240 L1216 240 Q1224 240 1224 248 L1224 552 Q1224 560 1232 560 L1248 560\\"\\n              marker-end=\\"url(#sw2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M1384 560 L1400 560 Q1408 560 1408 552 L1408 88 Q1408 80 1416 80 L1432 80\\"\\n              marker-end=\\"url(#sw2-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M208 56 H272 A24 24 0 0 1 272 104 H208 A24 24 0 0 1 208 56 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"240\\" y=\\"71.5\\">Project</text>\\n            <text class=\\"cf-connector__label\\" x=\\"240\\" y=\\"88.5\\">needed</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"344\\"\\n              y=\\"48\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"412\\" y=\\"63\\">Submit the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"412\\" y=\\"80\\">project</text>\\n            <text class=\\"cf-connector__label\\" x=\\"412\\" y=\\"97\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"528\\"\\n              y=\\"208\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"596\\" y=\\"231.5\\">\\n              Review the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"596\\" y=\\"248.5\\">\\n              architecture\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"712\\"\\n              y=\\"368\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"780\\" y=\\"383\\">\\n              Complete the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"780\\" y=\\"400\\">security</text>\\n            <text class=\\"cf-connector__label\\" x=\\"780\\" y=\\"417\\">review</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <polygon\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              points=\\"956,352 1016,400 956,448 896,400\\"\\n            ></polygon>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"391.5\\">Controls</text>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"408.5\\">met?</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M920 48 H992 A32 32 0 0 1 992 112 H920 A32 32 0 0 1 920 48 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"71.5\\">Return the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"88.5\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"1064\\"\\n              y=\\"208\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1132\\" y=\\"231.5\\">\\n              Approve the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1132\\" y=\\"248.5\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"1248\\"\\n              y=\\"520\\"\\n              width=\\"136\\"\\n              height=\\"80\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1316\\" y=\\"536.5\\">\\n              Create the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"1316\\" y=\\"553.5\\">project</text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1316\\"\\n              y=\\"569.5\\"\\n            >\\n              Bootstrap\\n            </text>\\n            <text\\n              class=\\"cf-connector__label\\"\\n              style=\\"fill: var(--cf-color-text-secondary)\\"\\n              x=\\"1316\\"\\n              y=\\"584.5\\"\\n            >\\n              pipeline\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M1456 56 H1520 A24 24 0 0 1 1520 104 H1456 A24 24 0 0 1 1456 56 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"1488\\" y=\\"71.5\\">Confirm</text>\\n            <text class=\\"cf-connector__label\\" x=\\"1488\\" y=\\"88.5\\">access</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"447.5\\"\\n              y=\\"120\\"\\n              width=\\"113\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"504\\" y=\\"130\\">\\n              Project request\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"631.5\\"\\n              y=\\"280\\"\\n              width=\\"113\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"688\\" y=\\"290\\">\\n              Reviewed design\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"1023.1\\"\\n              y=\\"280\\"\\n              width=\\"33.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1040\\" y=\\"290\\">Yes</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"879.7\\"\\n              y=\\"222\\"\\n              width=\\"152.6\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"956\\" y=\\"232\\">\\n              No: findings returned\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"1164.2\\"\\n              y=\\"390\\"\\n              width=\\"119.6\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1224\\" y=\\"400\\">\\n              Approved request\\n            </text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"1358.1\\"\\n              y=\\"280\\"\\n              width=\\"99.8\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"1408\\" y=\\"290\\">\\n              Project ready\\n            </text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-swimlane-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    d=\\"M10 5 H42 A8 8 0 0 1 42 21 H10 A8 8 0 0 1 10 5 Z\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Start or end</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n                    x=\\"2\\"\\n                    y=\\"4\\"\\n                    width=\\"48\\"\\n                    height=\\"18\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Process step</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <polygon\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    points=\\"26,1 44,13 26,25 8,13\\"\\n                  ></polygon>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Decision</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Connectors\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"sw2l-flow-flow\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M2 13 L48 13\\"\\n                    marker-end=\\"url(#sw2l-flow-flow)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Flow or handoff</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-swimlane-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Project request handoffs, from request to access\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Project request process\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Approved</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1.0.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Two lanes",
  "args": {
    "innerHTML": "<div\\n  class=\\"cf-swimlane-canvas\\"\\n  role=\\"region\\"\\n  tabindex=\\"0\\"\\n  aria-label=\\"Swimlane canvas. Scroll sideways to see all of it.\\"\\n>\\n  <div class=\\"cf-swimlane-canvas__sheet\\">\\n    <div class=\\"cf-swimlane-canvas__body\\">\\n      <div class=\\"cf-swimlane-canvas__drawing\\">\\n        <svg\\n          class=\\"cf-swimlane-canvas__canvas\\"\\n          viewBox=\\"-4 -4 1008 328\\"\\n          role=\\"img\\"\\n          aria-label=\\"A two-lane handoff: the team requester submits a request and the Platform team approves it.\\"\\n          focusable=\\"false\\"\\n        >\\n          <defs>\\n            <marker\\n              id=\\"sw3-flow\\"\\n              viewBox=\\"0 0 10 10\\"\\n              refX=\\"9\\"\\n              refY=\\"5\\"\\n              markerWidth=\\"7\\"\\n              markerHeight=\\"7\\"\\n              orient=\\"auto-start-reverse\\"\\n            >\\n              <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n            </marker>\\n          </defs>\\n          <g class=\\"cf-swimlane\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"0\\"\\n              width=\\"1000\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"0\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"72.5\\">\\n              Team requester\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"88\\">Records team</text>\\n          </g>\\n          <g class=\\"cf-swimlane cf-swimlane--alternate\\">\\n            <rect\\n              class=\\"cf-swimlane__band\\"\\n              x=\\"0\\"\\n              y=\\"160\\"\\n              width=\\"1000\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <rect\\n              class=\\"cf-swimlane__header\\"\\n              x=\\"0\\"\\n              y=\\"160\\"\\n              width=\\"160\\"\\n              height=\\"160\\"\\n            ></rect>\\n            <text class=\\"cf-swimlane__title\\" x=\\"80\\" y=\\"232.5\\">\\n              Platform team\\n            </text>\\n            <text class=\\"cf-swimlane__detail\\" x=\\"80\\" y=\\"248\\">Cloud team</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M296 80 L344 80\\"\\n              marker-end=\\"url(#sw3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M480 80 L496 80 Q504 80 504 88 L504 232 Q504 240 512 240 L528 240\\"\\n              marker-end=\\"url(#sw3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              class=\\"cf-connector__line\\"\\n              d=\\"M664 240 L720 240\\"\\n              marker-end=\\"url(#sw3-flow)\\"\\n            ></path>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M208 56 H272 A24 24 0 0 1 272 104 H208 A24 24 0 0 1 208 56 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"240\\" y=\\"71.5\\">Project</text>\\n            <text class=\\"cf-connector__label\\" x=\\"240\\" y=\\"88.5\\">needed</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"344\\"\\n              y=\\"48\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"412\\" y=\\"63\\">Submit the</text>\\n            <text class=\\"cf-connector__label\\" x=\\"412\\" y=\\"80\\">project</text>\\n            <text class=\\"cf-connector__label\\" x=\\"412\\" y=\\"97\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n              x=\\"528\\"\\n              y=\\"208\\"\\n              width=\\"136\\"\\n              height=\\"64\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"596\\" y=\\"231.5\\">\\n              Approve the\\n            </text>\\n            <text class=\\"cf-connector__label\\" x=\\"596\\" y=\\"248.5\\">request</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <path\\n              style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n              d=\\"M744 216 H808 A24 24 0 0 1 808 264 H744 A24 24 0 0 1 744 216 Z\\"\\n            ></path>\\n            <text class=\\"cf-connector__label\\" x=\\"776\\" y=\\"231.5\\">Request</text>\\n            <text class=\\"cf-connector__label\\" x=\\"776\\" y=\\"248.5\\">approved</text>\\n          </g>\\n          <g class=\\"cf-connector\\">\\n            <rect\\n              fill=\\"var(--cf-color-background-canvas)\\"\\n              x=\\"447.5\\"\\n              y=\\"120\\"\\n              width=\\"113\\"\\n              height=\\"20\\"\\n            ></rect>\\n            <text class=\\"cf-connector__label\\" x=\\"504\\" y=\\"130\\">\\n              Project request\\n            </text>\\n          </g>\\n        </svg>\\n      </div>\\n    </div>\\n    <div class=\\"cf-swimlane-canvas__strip\\">\\n      <div class=\\"cf-diagram-legend\\" role=\\"group\\" aria-label=\\"Diagram legend\\">\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Nodes</p>\\n          <ul class=\\"cf-diagram-legend__list\\" role=\\"list\\" aria-label=\\"Nodes\\">\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    d=\\"M10 5 H42 A8 8 0 0 1 42 21 H10 A8 8 0 0 1 10 5 Z\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Start or end</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <rect\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n                    x=\\"2\\"\\n                    y=\\"4\\"\\n                    width=\\"48\\"\\n                    height=\\"18\\"\\n                  ></rect>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Process step</span>\\n            </li>\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <g class=\\"cf-connector\\">\\n                  <polygon\\n                    style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin)\\"\\n                    points=\\"26,1 44,13 26,25 8,13\\"\\n                  ></polygon>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Decision</span>\\n            </li>\\n          </ul>\\n        </div>\\n        <div class=\\"cf-diagram-legend__group\\">\\n          <p class=\\"cf-diagram-legend__title\\">Connectors</p>\\n          <ul\\n            class=\\"cf-diagram-legend__list\\"\\n            role=\\"list\\"\\n            aria-label=\\"Connectors\\"\\n          >\\n            <li class=\\"cf-diagram-legend__item\\">\\n              <svg\\n                class=\\"cf-diagram-legend__symbol\\"\\n                viewBox=\\"0 0 52 26\\"\\n                aria-hidden=\\"true\\"\\n                focusable=\\"false\\"\\n              >\\n                <defs>\\n                  <marker\\n                    id=\\"sw3l-flow-flow\\"\\n                    viewBox=\\"0 0 10 10\\"\\n                    refX=\\"9\\"\\n                    refY=\\"5\\"\\n                    markerWidth=\\"7\\"\\n                    markerHeight=\\"7\\"\\n                    orient=\\"auto-start-reverse\\"\\n                  >\\n                    <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n                  </marker>\\n                </defs>\\n                <g class=\\"cf-connector\\">\\n                  <path\\n                    class=\\"cf-connector__line\\"\\n                    d=\\"M2 13 L48 13\\"\\n                    marker-end=\\"url(#sw3l-flow-flow)\\"\\n                  ></path>\\n                </g>\\n              </svg>\\n              <span class=\\"cf-diagram-legend__label\\">Flow or handoff</span>\\n            </li>\\n          </ul>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"cf-swimlane-canvas__title-block\\">\\n      <div class=\\"cf-drawing-title-block\\">\\n        <div class=\\"cf-drawing-title-block__header\\">\\n          <h2 class=\\"cf-drawing-title-block__title\\">\\n            Two-lane request handoff\\n          </h2>\\n        </div>\\n        <dl class=\\"cf-drawing-title-block__fields\\">\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">\\n              Project request process\\n            </dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Draft</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">2026-11-12</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">0.1.0</dd>\\n          </div>\\n          <div class=\\"cf-drawing-title-block__field\\">\\n            <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n            <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n          </div>\\n        </dl>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Y.parameters?.docs?.source}}}})))()}var ur=t({Sample1:()=>X,Sample2:()=>Z,Sample3:()=>Q,__namedExportsOrder:()=>ei,default:()=>dr}),dr,X,Z,Q,ei;function $(){return($=e((()=>{n(),dr={render:r,title:`Components/Diagram/Swimlane`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A swimlane is a labeled band that groups the steps of a process by their owner.

\`.cf-swimlane\``}},confection:{guidance:`## When to use

- Show which team performs each step of a process, such as a project request that passes from an account to the service team and the security office.
- Show handoffs between owners.

## When not to use

- A process owned by one team: use [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs) without lanes.
- Zones of trust: use [\`boundary\`](?path=/docs/components-diagram-boundary--docs).

## Content rules

1. The title names the owner: "Example Company support team".
2. Lanes run in the order that the work first passes between them, from the requester down.
3. A lane header is horizontal text.

## Accessibility

- 1.1.1 Non-text content: the drawing has \`role="img"\` and an \`aria-label\` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes. Node borders use [\`color.border.default\`](?path=/story/tokens-colors--all); the node fill and the label carry the shape.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs): the steps placed in a lane.
- [\`swimlane-canvas\`](?path=/docs/components-diagram-swimlane-canvas--docs): the layout that uses lanes.`,components:{},events:[]}}},X={name:`Plain lane`,args:{innerHTML:`<svg
  viewBox="0 0 480 130"
  width="720"
  height="195"
  role="img"
  aria-label="Swimlane: Platform team"
  focusable="false"
>
  <g class="cf-swimlane">
    <rect class="cf-swimlane__band" x="10" y="10" width="460" height="110"></rect>
    <rect class="cf-swimlane__header" x="10" y="10" width="130" height="110"></rect>
    <text class="cf-swimlane__title" x="75" y="57.5">Platform team</text>
    <text class="cf-swimlane__detail" x="75" y="73">Cloud team</text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Z={name:`Alternate lane`,args:{innerHTML:`<svg
  viewBox="0 0 480 130"
  width="720"
  height="195"
  role="img"
  aria-label="Swimlane: Security office"
  focusable="false"
>
  <g class="cf-swimlane cf-swimlane--alternate">
    <rect class="cf-swimlane__band" x="10" y="10" width="460" height="110"></rect>
    <rect class="cf-swimlane__header" x="10" y="10" width="130" height="110"></rect>
    <text class="cf-swimlane__title" x="75" y="57.5">Security office</text>
    <text class="cf-swimlane__detail" x="75" y="73">Security review</text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Q={name:`Two lanes with a handoff`,args:{innerHTML:`<svg
  viewBox="0 0 640 280"
  width="960"
  height="420"
  role="img"
  aria-label="Swimlane: two lanes with a handoff from the requester to the platform team"
  focusable="false"
>
  <defs>
    <marker
      id="sl3-flow"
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
      id="sl3-event"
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
      id="sl3-dep"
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
      id="sl3-bidir"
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
  <g class="cf-swimlane">
    <rect class="cf-swimlane__band" x="10" y="10" width="620" height="120"></rect>
    <rect class="cf-swimlane__header" x="10" y="10" width="130" height="120"></rect>
    <text class="cf-swimlane__title" x="75" y="62.5">Requester</text>
    <text class="cf-swimlane__detail" x="75" y="78">Records team</text>
  </g>
  <g class="cf-swimlane cf-swimlane--alternate">
    <rect class="cf-swimlane__band" x="10" y="130" width="620" height="120"></rect>
    <rect class="cf-swimlane__header" x="10" y="130" width="130" height="120"></rect>
    <text class="cf-swimlane__title" x="75" y="182.5">Platform team</text>
    <text class="cf-swimlane__detail" x="75" y="198">Cloud team</text>
  </g>
  <g class="cf-connector">
    <path
      class="cf-connector__line"
      d="M330 100 L330 160"
      marker-end="url(#sl3-flow)"
    ></path>
  </g>
  <g class="cf-connector">
    <rect
      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
      x="180"
      y="44"
      width="150"
      height="56"
    ></rect>
    <text class="cf-connector__label" x="255" y="72">Submit request</text>
  </g>
  <g class="cf-connector">
    <rect
      style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)"
      x="260"
      y="160"
      width="150"
      height="56"
    ></rect>
    <text class="cf-connector__label" x="335" y="188">Review request</text>
  </g>
</svg>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ei=[`Sample1`,`Sample2`,`Sample3`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Plain lane",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 480 130\\"\\n  width=\\"720\\"\\n  height=\\"195\\"\\n  role=\\"img\\"\\n  aria-label=\\"Swimlane: Platform team\\"\\n  focusable=\\"false\\"\\n>\\n  <g class=\\"cf-swimlane\\">\\n    <rect class=\\"cf-swimlane__band\\" x=\\"10\\" y=\\"10\\" width=\\"460\\" height=\\"110\\"></rect>\\n    <rect class=\\"cf-swimlane__header\\" x=\\"10\\" y=\\"10\\" width=\\"130\\" height=\\"110\\"></rect>\\n    <text class=\\"cf-swimlane__title\\" x=\\"75\\" y=\\"57.5\\">Platform team</text>\\n    <text class=\\"cf-swimlane__detail\\" x=\\"75\\" y=\\"73\\">Cloud team</text>\\n  </g>\\n</svg>"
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
  "name": "Alternate lane",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 480 130\\"\\n  width=\\"720\\"\\n  height=\\"195\\"\\n  role=\\"img\\"\\n  aria-label=\\"Swimlane: Security office\\"\\n  focusable=\\"false\\"\\n>\\n  <g class=\\"cf-swimlane cf-swimlane--alternate\\">\\n    <rect class=\\"cf-swimlane__band\\" x=\\"10\\" y=\\"10\\" width=\\"460\\" height=\\"110\\"></rect>\\n    <rect class=\\"cf-swimlane__header\\" x=\\"10\\" y=\\"10\\" width=\\"130\\" height=\\"110\\"></rect>\\n    <text class=\\"cf-swimlane__title\\" x=\\"75\\" y=\\"57.5\\">Security office</text>\\n    <text class=\\"cf-swimlane__detail\\" x=\\"75\\" y=\\"73\\">Security review</text>\\n  </g>\\n</svg>"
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
  "name": "Two lanes with a handoff",
  "args": {
    "innerHTML": "<svg\\n  viewBox=\\"0 0 640 280\\"\\n  width=\\"960\\"\\n  height=\\"420\\"\\n  role=\\"img\\"\\n  aria-label=\\"Swimlane: two lanes with a handoff from the requester to the platform team\\"\\n  focusable=\\"false\\"\\n>\\n  <defs>\\n    <marker\\n      id=\\"sl3-flow\\"\\n      viewBox=\\"0 0 10 10\\"\\n      refX=\\"9\\"\\n      refY=\\"5\\"\\n      markerWidth=\\"7\\"\\n      markerHeight=\\"7\\"\\n      orient=\\"auto-start-reverse\\"\\n    >\\n      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n    </marker>\\n    <marker\\n      id=\\"sl3-event\\"\\n      viewBox=\\"0 0 10 10\\"\\n      refX=\\"9\\"\\n      refY=\\"5\\"\\n      markerWidth=\\"7\\"\\n      markerHeight=\\"7\\"\\n      orient=\\"auto-start-reverse\\"\\n    >\\n      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n    </marker>\\n    <marker\\n      id=\\"sl3-dep\\"\\n      viewBox=\\"0 0 10 10\\"\\n      refX=\\"9\\"\\n      refY=\\"5\\"\\n      markerWidth=\\"7\\"\\n      markerHeight=\\"7\\"\\n      orient=\\"auto-start-reverse\\"\\n    >\\n      <path class=\\"cf-connector__arrowhead\\" d=\\"M1 1L9 5L1 9\\"></path>\\n    </marker>\\n    <marker\\n      id=\\"sl3-bidir\\"\\n      viewBox=\\"0 0 10 10\\"\\n      refX=\\"9\\"\\n      refY=\\"5\\"\\n      markerWidth=\\"7\\"\\n      markerHeight=\\"7\\"\\n      orient=\\"auto-start-reverse\\"\\n    >\\n      <path class=\\"cf-connector__arrowhead\\" d=\\"M0 0L10 5L0 10z\\"></path>\\n    </marker>\\n  </defs>\\n  <g class=\\"cf-swimlane\\">\\n    <rect class=\\"cf-swimlane__band\\" x=\\"10\\" y=\\"10\\" width=\\"620\\" height=\\"120\\"></rect>\\n    <rect class=\\"cf-swimlane__header\\" x=\\"10\\" y=\\"10\\" width=\\"130\\" height=\\"120\\"></rect>\\n    <text class=\\"cf-swimlane__title\\" x=\\"75\\" y=\\"62.5\\">Requester</text>\\n    <text class=\\"cf-swimlane__detail\\" x=\\"75\\" y=\\"78\\">Records team</text>\\n  </g>\\n  <g class=\\"cf-swimlane cf-swimlane--alternate\\">\\n    <rect class=\\"cf-swimlane__band\\" x=\\"10\\" y=\\"130\\" width=\\"620\\" height=\\"120\\"></rect>\\n    <rect class=\\"cf-swimlane__header\\" x=\\"10\\" y=\\"130\\" width=\\"130\\" height=\\"120\\"></rect>\\n    <text class=\\"cf-swimlane__title\\" x=\\"75\\" y=\\"182.5\\">Platform team</text>\\n    <text class=\\"cf-swimlane__detail\\" x=\\"75\\" y=\\"198\\">Cloud team</text>\\n  </g>\\n  <g class=\\"cf-connector\\">\\n    <path\\n      class=\\"cf-connector__line\\"\\n      d=\\"M330 100 L330 160\\"\\n      marker-end=\\"url(#sl3-flow)\\"\\n    ></path>\\n  </g>\\n  <g class=\\"cf-connector\\">\\n    <rect\\n      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n      x=\\"180\\"\\n      y=\\"44\\"\\n      width=\\"150\\"\\n      height=\\"56\\"\\n    ></rect>\\n    <text class=\\"cf-connector__label\\" x=\\"255\\" y=\\"72\\">Submit request</text>\\n  </g>\\n  <g class=\\"cf-connector\\">\\n    <rect\\n      style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-strong); stroke-width: var(--cf-border-width-thin); rx: var(--cf-radius-detail)\\"\\n      x=\\"260\\"\\n      y=\\"160\\"\\n      width=\\"150\\"\\n      height=\\"56\\"\\n    ></rect>\\n    <text class=\\"cf-connector__label\\" x=\\"335\\" y=\\"188\\">Review request</text>\\n  </g>\\n</svg>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{ee as annotation_note_stories_exports,re as architecture_sheet_stories_exports,oe as boundary_stories_exports,le as connector_stories_exports,et as diagram_legend_stories_exports,it as diagram_node_stories_exports,ct as drawing_title_block_stories_exports,ne as init_annotation_note_stories,ae as init_architecture_sheet_stories,h as init_boundary_stories,de as init_connector_stories,rt as init_diagram_legend_stories,st as init_diagram_node_stories,A as init_drawing_title_block_stories,en as init_nested_container_stories,an as init_network_diagram_canvas_stories,ln as init_org_chart_canvas_stories,tr as init_process_flow_canvas_stories,ar as init_sequence_diagram_canvas_stories,lr as init_swimlane_canvas_stories,$ as init_swimlane_stories,ut as nested_container_stories_exports,tn as network_diagram_canvas_stories_exports,on as org_chart_canvas_stories_exports,un as process_flow_canvas_stories_exports,nr as sequence_diagram_canvas_stories_exports,or as swimlane_canvas_stories_exports,ur as swimlane_stories_exports};