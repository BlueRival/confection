import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_GV3GD7JQ as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,title:`Components/Layout primitives/Carousel`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The heading above the row. It also names the carousel for screen readers.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},itemWidth:{control:`select`,options:[`sm`,`md`,`lg`,`full`],name:`itemWidth`,description:`The width of an item: sm (200 px), md (280 px), lg (384 px), or full, which shows one item at a time.`,table:{category:`Settings`,type:{summary:`'sm' | 'md' | 'lg' | 'full'`},defaultValue:{summary:`"md"`}}},label:{control:`text`,name:`label`,description:`The name for screen readers when there is no heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-carousel slot ":{name:`default`,description:`The items, one element for each.`,control:!1,table:{category:`Slots`}},"cf-carousel event cf-items-change":{name:`cf-items-change`,description:"When other items show. `detail.first` and `detail.last` are positions counted from 1.",control:!1,table:{category:`Events`,type:{summary:`{ first: number; last: number; }`}}}},parameters:{docs:{description:{component:`One row of items of equal width that scrolls sideways. The reader swipes or scrolls the row, or uses the two buttons, which go to the items before and after the ones that show. It never moves on its own. The buttons are left out when every item fits.

\`<cf-carousel>\``}},confection:{guidance:`## When to use

- Show a set of 4 to 12 items of the same kind that the reader may skip, such as related guides or recent news, where a grid would push the rest of the page too far down.

## When not to use

- The reader needs every item, or has to compare them. Items outside the row are easy to miss: use [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).
- An item holds the main message of the page. Put it on the page, not in a row that scrolls.
- The pictures open large: use [\`image-gallery\`](?path=/docs/components-media-image-gallery--docs).
- The items are parts of one task in order: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
- The items are rows of data: use [\`data-table\`](?path=/docs/components-data-display-data-table--docs).

## Content rules

1. Set \`heading\` to say what the items are: "Related guides". When the page already has that heading, set \`label\` to the same words.
2. Put the most important items first. Many readers see only the first ones.
3. Give every item the same build, such as one [\`link-card\`](?path=/docs/components-cards-link-card--docs) each. They all take the height of the tallest one.
4. Use at most 12 items. Link to the full list for more.
5. Set \`item-width\` to \`full\` only when each item needs the whole width, such as a wide picture.

## Accessibility

- 1.4.10 Reflow: at 320 px the row shows one item at a time, and only the row scrolls sideways, never the page.
- 2.1.1 Keyboard: the two buttons reach every item. Tab also reaches the links inside the items, and the row scrolls to the one that has the focus.
- 2.2.2 Pause, stop, hide: the row never moves on its own.
- 2.3.3 Animation from interactions: with reduced motion set, a press of a button changes the items at once.
- 2.5.7 Dragging movements: everything a swipe does, a button does as well.
- 4.1.3 Status messages: after a press of a button, a screen reader says which items show: "4 to 6 of 8".
- ARIA pattern: carousel without automatic rotation. The items are a list, so a screen reader also gives their number.

## Related items

- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs): every item in view, in rows and columns.
- [\`image-gallery\`](?path=/docs/components-media-image-gallery--docs): small pictures that open large.
- [\`masonry\`](?path=/docs/components-layout-primitives-masonry--docs): items of different heights in columns.
- [\`link-card\`](?path=/docs/components-cards-link-card--docs): an item that leads to another page.`,components:{"cf-carousel":{attributes:{heading:`heading`,headingLevel:`heading-level`,itemWidth:`item-width`,label:`label`},defaults:{heading:``,headingLevel:2,itemWidth:`md`,label:``}}},events:[`cf-items-change`]}}},o={name:`Guides`,args:{heading:`Related guides`,headingLevel:2,itemWidth:`md`,label:``,innerHTML:`<cf-link-card heading="Request a new project" href="#request">
  What to prepare, who approves, and how long it takes.
</cf-link-card>
<cf-link-card heading="Give a person access" href="#access">
  Add a person to a project and choose what they can do.
</cf-link-card>
<cf-link-card heading="Read the cost report" href="#costs">
  What each line means, and when the figures are final.
</cf-link-card>
<cf-link-card heading="Restore a backup" href="#backup">Bring back a file, a folder, or a whole project.</cf-link-card>
<cf-link-card heading="Set up alerts" href="#alerts">Get a message before a limit is reached.</cf-link-card>
<cf-link-card heading="Close a project" href="#close">
  What is kept, what is deleted, and after how many days.
</cf-link-card>
<cf-link-card heading="Prepare for an audit" href="#audit">
  The records to have ready, and where each one is.
</cf-link-card>`},parameters:{confection:{tag:`cf-carousel`}}},s={name:`One picture at a time, without a heading`,args:{heading:``,headingLevel:2,itemWidth:`full`,label:`Pictures of the trail`,innerHTML:`<cf-image ratio="21x9" caption="The trail head below the ridge.">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 840 360"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="The trail head below the ridge"
  >
    <rect width="840" height="360" fill="#dbe8f4" />
    <path
      d="M0 300 L240 90 L400 230 L560 60 L840 290 V360 H0Z"
      fill="#4a82b8"
    />
    <path d="M0 290 Q320 240 840 300 V360 H0Z" fill="#2f6b4f" />
  </svg>
</cf-image>
<cf-image ratio="21x9" caption="Dunes at the halfway point.">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 840 360"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="Dunes at the halfway point"
  >
    <rect width="840" height="360" fill="#f8ead2" />
    <circle cx="620" cy="90" r="36" fill="#f2b84b" />
    <path d="M0 250 Q220 130 460 240 T840 210 V360 H0Z" fill="#dba860" />
    <path d="M0 290 Q320 240 840 300 V360 H0Z" fill="#c08440" />
  </svg>
</cf-image>
<cf-image ratio="21x9" caption="The lake at the end of the trail.">
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 840 360"
    preserveAspectRatio="xMidYMid slice"
    role="img"
    aria-label="The lake at the end of the trail"
  >
    <rect width="840" height="360" fill="#f6dcc0" />
    <path
      d="M0 250 L180 130 L380 240 L590 110 L840 250 V360 H0Z"
      fill="#7a5a86"
    />
    <path d="M0 290 Q320 240 840 300 V360 H0Z" fill="#4f7fa8" />
  </svg>
</cf-image>`},parameters:{confection:{tag:`cf-carousel`}}},c={name:`Narrow items that all fit`,args:{heading:`Offices`,headingLevel:3,itemWidth:`sm`,label:``,innerHTML:`<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">Denver</h3>
    <p>Open from 8 to 5.</p>
  </div>
</article>
<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">Pueblo</h3>
    <p>Open from 9 to 4.</p>
  </div>
</article>
<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">Durango</h3>
    <p>Open on Tuesdays.</p>
  </div>
</article>`},parameters:{confection:{tag:`cf-carousel`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Guides",
  "args": {
    "heading": "Related guides",
    "headingLevel": 2,
    "itemWidth": "md",
    "label": "",
    "innerHTML": "<cf-link-card heading=\\"Request a new project\\" href=\\"#request\\">\\n  What to prepare, who approves, and how long it takes.\\n</cf-link-card>\\n<cf-link-card heading=\\"Give a person access\\" href=\\"#access\\">\\n  Add a person to a project and choose what they can do.\\n</cf-link-card>\\n<cf-link-card heading=\\"Read the cost report\\" href=\\"#costs\\">\\n  What each line means, and when the figures are final.\\n</cf-link-card>\\n<cf-link-card heading=\\"Restore a backup\\" href=\\"#backup\\">Bring back a file, a folder, or a whole project.</cf-link-card>\\n<cf-link-card heading=\\"Set up alerts\\" href=\\"#alerts\\">Get a message before a limit is reached.</cf-link-card>\\n<cf-link-card heading=\\"Close a project\\" href=\\"#close\\">\\n  What is kept, what is deleted, and after how many days.\\n</cf-link-card>\\n<cf-link-card heading=\\"Prepare for an audit\\" href=\\"#audit\\">\\n  The records to have ready, and where each one is.\\n</cf-link-card>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-carousel"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "One picture at a time, without a heading",
  "args": {
    "heading": "",
    "headingLevel": 2,
    "itemWidth": "full",
    "label": "Pictures of the trail",
    "innerHTML": "<cf-image ratio=\\"21x9\\" caption=\\"The trail head below the ridge.\\">\\n  <svg\\n    xmlns=\\"http://www.w3.org/2000/svg\\"\\n    viewBox=\\"0 0 840 360\\"\\n    preserveAspectRatio=\\"xMidYMid slice\\"\\n    role=\\"img\\"\\n    aria-label=\\"The trail head below the ridge\\"\\n  >\\n    <rect width=\\"840\\" height=\\"360\\" fill=\\"#dbe8f4\\" />\\n    <path\\n      d=\\"M0 300 L240 90 L400 230 L560 60 L840 290 V360 H0Z\\"\\n      fill=\\"#4a82b8\\"\\n    />\\n    <path d=\\"M0 290 Q320 240 840 300 V360 H0Z\\" fill=\\"#2f6b4f\\" />\\n  </svg>\\n</cf-image>\\n<cf-image ratio=\\"21x9\\" caption=\\"Dunes at the halfway point.\\">\\n  <svg\\n    xmlns=\\"http://www.w3.org/2000/svg\\"\\n    viewBox=\\"0 0 840 360\\"\\n    preserveAspectRatio=\\"xMidYMid slice\\"\\n    role=\\"img\\"\\n    aria-label=\\"Dunes at the halfway point\\"\\n  >\\n    <rect width=\\"840\\" height=\\"360\\" fill=\\"#f8ead2\\" />\\n    <circle cx=\\"620\\" cy=\\"90\\" r=\\"36\\" fill=\\"#f2b84b\\" />\\n    <path d=\\"M0 250 Q220 130 460 240 T840 210 V360 H0Z\\" fill=\\"#dba860\\" />\\n    <path d=\\"M0 290 Q320 240 840 300 V360 H0Z\\" fill=\\"#c08440\\" />\\n  </svg>\\n</cf-image>\\n<cf-image ratio=\\"21x9\\" caption=\\"The lake at the end of the trail.\\">\\n  <svg\\n    xmlns=\\"http://www.w3.org/2000/svg\\"\\n    viewBox=\\"0 0 840 360\\"\\n    preserveAspectRatio=\\"xMidYMid slice\\"\\n    role=\\"img\\"\\n    aria-label=\\"The lake at the end of the trail\\"\\n  >\\n    <rect width=\\"840\\" height=\\"360\\" fill=\\"#f6dcc0\\" />\\n    <path\\n      d=\\"M0 250 L180 130 L380 240 L590 110 L840 250 V360 H0Z\\"\\n      fill=\\"#7a5a86\\"\\n    />\\n    <path d=\\"M0 290 Q320 240 840 300 V360 H0Z\\" fill=\\"#4f7fa8\\" />\\n  </svg>\\n</cf-image>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-carousel"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Narrow items that all fit",
  "args": {
    "heading": "Offices",
    "headingLevel": 3,
    "itemWidth": "sm",
    "label": "",
    "innerHTML": "<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">Denver</h3>\\n    <p>Open from 8 to 5.</p>\\n  </div>\\n</article>\\n<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">Pueblo</h3>\\n    <p>Open from 9 to 4.</p>\\n  </div>\\n</article>\\n<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">Durango</h3>\\n    <p>Open on Tuesdays.</p>\\n  </div>\\n</article>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-carousel"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,title:`Components/Layout primitives/Cluster`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A cluster places its children in a row that wraps onto more lines when it runs out of width.

\`.cf-cluster\``}},confection:{guidance:`## When to use

- Lay out a group of badges, tags, or buttons.
- Place a title and an action at opposite ends of a row.

## When not to use

- Children that must line up in columns across rows: use [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).
- Children placed one above the other: use [\`stack\`](?path=/docs/components-layout-primitives-stack--docs).

## Content rules

None.

## Accessibility

- 1.3.2 Meaningful sequence: the visual order equals the source order.
- 1.4.10 Reflow: wrapping prevents horizontal scrolling at 320 CSS pixels.
- ARIA pattern: none.

## Related items

- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs), [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).`,components:{},events:[]}}},p={name:`Eight items that wrap`,args:{innerHTML:`<div class="cf-cluster">
  <cf-card variant="subtle">Virtual machines</cf-card>
  <cf-card variant="subtle">Data warehouse</cf-card>
  <cf-card variant="subtle">Object storage</cf-card>
  <cf-card variant="subtle">Relational database</cf-card>
  <cf-card variant="subtle">Message queue</cf-card>
  <cf-card variant="subtle">Pipelines</cf-card>
  <cf-card variant="subtle">Secrets</cf-card>
  <cf-card variant="subtle">Name service</cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m={name:`Two items spread apart`,args:{innerHTML:`<div class="cf-cluster cf-cluster--between">
  <cf-card variant="subtle">Virtual machines</cf-card>
  <cf-card variant="subtle">Data warehouse</cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},h={name:`Three items at the end, tight`,args:{innerHTML:`<div class="cf-cluster cf-cluster--tight cf-cluster--end">
  <cf-card variant="subtle">Virtual machines</cf-card>
  <cf-card variant="subtle">Data warehouse</cf-card>
  <cf-card variant="subtle">Object storage</cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Eight items that wrap",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\">\\n  <cf-card variant=\\"subtle\\">Virtual machines</cf-card>\\n  <cf-card variant=\\"subtle\\">Data warehouse</cf-card>\\n  <cf-card variant=\\"subtle\\">Object storage</cf-card>\\n  <cf-card variant=\\"subtle\\">Relational database</cf-card>\\n  <cf-card variant=\\"subtle\\">Message queue</cf-card>\\n  <cf-card variant=\\"subtle\\">Pipelines</cf-card>\\n  <cf-card variant=\\"subtle\\">Secrets</cf-card>\\n  <cf-card variant=\\"subtle\\">Name service</cf-card>\\n</div>"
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
  "name": "Two items spread apart",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster cf-cluster--between\\">\\n  <cf-card variant=\\"subtle\\">Virtual machines</cf-card>\\n  <cf-card variant=\\"subtle\\">Data warehouse</cf-card>\\n</div>"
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
  "name": "Three items at the end, tight",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster cf-cluster--tight cf-cluster--end\\">\\n  <cf-card variant=\\"subtle\\">Virtual machines</cf-card>\\n  <cf-card variant=\\"subtle\\">Data warehouse</cf-card>\\n  <cf-card variant=\\"subtle\\">Object storage</cf-card>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,title:`Components/Layout primitives/Container`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A container limits content to the maximum content width, centers it, and keeps the page margin at its sides. The margin steps at 480 and 800 pixels, as that of the header, the shell and the footer does, so their edges line up. An element cannot ask for its own size in a container query, so each step is a length that goes from far below the margin to far above it within one pixel of the width around the container.

\`.cf-container\``}},confection:{guidance:`## When to use

- Wrap the content of each page region, such as the header, the main content, and the footer, so their edges line up.

## When not to use

- Spacing between children: use [\`stack\`](?path=/docs/components-layout-primitives-stack--docs).
- Full-width bands, such as the brand band: place them outside the container and put a container inside them.

## Content rules

None.

## Accessibility

- 1.4.10 Reflow: the container never sets a minimum width.
- ARIA pattern: none.

## Related items

- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs), [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).`,components:{},events:[]}}},b={name:`Container with side padding`,args:{innerHTML:`<div class="cf-container">
  <cf-card variant="subtle">
    <p>Content inside the container stops at the maximum content width.</p>
  </cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},x={name:`Flush container, no side padding`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <cf-card variant="subtle">
    <p>Content inside the container stops at the maximum content width.</p>
  </cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`Container holding a stack`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack">
    <h2 class="cf-section-heading">Requirements</h2>
    <p class="cf-body-text">
      Each workload meets these requirements before it moves to production.
    </p>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Container with side padding",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <cf-card variant=\\"subtle\\">\\n    <p>Content inside the container stops at the maximum content width.</p>\\n  </cf-card>\\n</div>"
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
  "name": "Flush container, no side padding",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <cf-card variant=\\"subtle\\">\\n    <p>Content inside the container stops at the maximum content width.</p>\\n  </cf-card>\\n</div>"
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
  "name": "Container holding a stack",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-stack\\">\\n    <h2 class=\\"cf-section-heading\\">Requirements</h2>\\n    <p class=\\"cf-body-text\\">\\n      Each workload meets these requirements before it moves to production.\\n    </p>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,title:`Components/Layout primitives/Grid`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A grid places its children in equal columns, and reduces the number of columns as its container narrows.

\`.cf-grid\``}},confection:{guidance:`## When to use

- Lay out cards, stat blocks, or figures of equal importance in columns.
- Place 2 related panels side by side on wider screens.

## When not to use

- The 12-column page grid of a page layout: use the layout items.
- Children of different widths in one row: use [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs).

## Content rules

None.

## Accessibility

- 1.3.2 Meaningful sequence: cells fill rows in source order. The grid never reorders cells.
- 1.4.10 Reflow: the grid is 1 column at the narrow range.
- ARIA pattern: none. The grid is a layout. Use [\`table\`](?path=/docs/components-data-display-table--docs) for data in rows and columns.

## Related items

- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs), [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs), [\`container\`](?path=/docs/components-layout-primitives-container--docs), [\`card\`](?path=/docs/components-cards-card--docs).`,components:{},events:[]}}},D={name:`Three columns`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-grid cf-grid--cols-3">
    <div class="cf-card cf-card--subtle">
      <p>Cell 1</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 2</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 3</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 4</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 5</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 6</p>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`Two columns, loose gap`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-grid cf-grid--cols-2 cf-grid--loose">
    <div class="cf-card cf-card--subtle">
      <p>Cell 1</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 2</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 3</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 4</p>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k={name:`Four columns, tight gap`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-grid cf-grid--cols-4 cf-grid--tight">
    <div class="cf-card cf-card--subtle">
      <p>Cell 1</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 2</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 3</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 4</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 5</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 6</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 7</p>
    </div>
    <div class="cf-card cf-card--subtle">
      <p>Cell 8</p>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Three columns",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-grid cf-grid--cols-3\\">\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 1</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 2</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 3</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 4</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 5</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 6</p>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Two columns, loose gap",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-grid cf-grid--cols-2 cf-grid--loose\\">\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 1</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 2</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 3</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 4</p>\\n    </div>\\n  </div>\\n</div>"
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
  "name": "Four columns, tight gap",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-grid cf-grid--cols-4 cf-grid--tight\\">\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 1</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 2</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 3</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 4</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 5</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 6</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 7</p>\\n    </div>\\n    <div class=\\"cf-card cf-card--subtle\\">\\n      <p>Cell 8</p>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,title:`Components/Layout primitives/Masonry`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},columnWidth:{control:`select`,options:[`sm`,`md`,`lg`],name:`columnWidth`,description:`The least width of a column: sm (200 px), md (280 px), or lg (384 px). As many columns as fit are used.`,table:{category:`Settings`,type:{summary:`'sm' | 'md' | 'lg'`},defaultValue:{summary:`"md"`}}},gap:{control:`select`,options:[`tight`,`default`,`loose`],name:`gap`,description:`The space between the items: tight, default, or loose.`,table:{category:`Settings`,type:{summary:`'tight' | 'default' | 'loose'`},defaultValue:{summary:`"default"`}}},"cf-masonry slot ":{name:`default`,description:`The items, one element for each.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`Columns of equal width whose items keep their own height, with the same gap everywhere. Each item goes in the column that is the shortest so far, so items are read, and reached with Tab, in the order of the page. The number of columns follows the width of the element.

\`<cf-masonry>\``}},confection:{guidance:`## When to use

- Show items of clearly different heights, such as notes, quotes, or pictures, where cutting them to one height would lose something.
- The items are browsed, not compared.

## When not to use

- The items have about the same height, or the reader compares them: use [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).
- The items have a rank or a date that matters: use a list or [\`timeline\`](?path=/docs/components-data-display-timeline--docs). In columns, the reader cannot tell quickly which item comes next.
- A set of pictures that open larger: use [\`image-gallery\`](?path=/docs/components-media-image-gallery--docs).

## Content rules

1. Put each item in one element. Text outside an element is not shown.
2. Put the most important items first. They are at the top.
3. Use one kind of item. A mix of cards, quotes, and pictures looks like a page that has not finished loading.
4. Set the width and height of each picture, so the items do not move when it arrives.
5. Use at most about 100 items, and a button that loads more after that.

## Accessibility

- 1.3.2 Meaningful sequence: no item starts above the one before it, and Tab and screen readers follow the order of the page.
- 1.4.10 Reflow: the layout is 1 column when only 1 fits.
- 2.4.3 Focus order: the order is the same at every width.
- ARIA pattern: none. The element is a layout. Give each item a heading, or set \`role="list"\` on a wrapper and \`role="listitem"\` on each item when the number of items matters.

## Related items

- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs): items of equal height.
- [\`image-gallery\`](?path=/docs/components-media-image-gallery--docs): pictures that open larger.
- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs), [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs).`,components:{"cf-masonry":{attributes:{columnWidth:`column-width`,gap:`gap`},defaults:{columnWidth:`md`,gap:`default`}}},events:[]}}},P={name:`News cards`,args:{columnWidth:`md`,gap:`default`,innerHTML:`<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">
      <a class="cf-link" href="#intake">Intake moved to one form</a>
    </h3>
    <p>
      Residents now send one form where they sent four. The old forms still work
      until the end of June.
    </p>
  </div>
</article>
<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">
      <a class="cf-link" href="#office">Office closed on Monday</a>
    </h3>
    <p>The Denver office is closed on Monday.</p>
  </div>
</article>
<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">
      <a class="cf-link" href="#how">How we count open cases</a>
    </h3>
    <p>
      A case is open from the day it arrives until the day a decision is sent.
      Cases on hold count as open. Cases sent to another office do not, because
      that office counts them from the day it receives them.
    </p>
  </div>
</article>
<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">
      <a class="cf-link" href="#new">New report</a>
    </h3>
    <p>The March report is ready.</p>
  </div>
</article>
<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">
      <a class="cf-link" href="#training">Training in May</a>
    </h3>
    <p>
      Two sessions, on May 6 and May 20. Each one takes an hour and covers the
      new search and the saved views.
    </p>
  </div>
</article>
<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">
      <a class="cf-link" href="#phone">Phone line restored</a>
    </h3>
    <p>Calls to the help line work again.</p>
  </div>
</article>`},parameters:{confection:{tag:`cf-masonry`}}},F={name:`Quotes in narrow columns, tight gap`,args:{columnWidth:`sm`,gap:`tight`,innerHTML:`<blockquote class="cf-card">
  <div class="cf-card__content">It took me 5 minutes.</div>
</blockquote>
<blockquote class="cf-card">
  <div class="cf-card__content">
    I sent the form from my phone on the bus, and the answer came the next
    morning. Before, I took half a day off for this.
  </div>
</blockquote>
<blockquote class="cf-card">
  <div class="cf-card__content">
    Clear questions, and no words I had to look up.
  </div>
</blockquote>
<blockquote class="cf-card">
  <div class="cf-card__content">
    The page told me what was missing before I sent it.
  </div>
</blockquote>
<blockquote class="cf-card">
  <div class="cf-card__content">
    I called first, and the person on the phone saw the same page as I did.
  </div>
</blockquote>`},parameters:{confection:{tag:`cf-masonry`}}},I={name:`Wide columns, loose gap`,args:{columnWidth:`lg`,gap:`loose`,innerHTML:`<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">
      <a class="cf-link" href="#office">Office closed on Monday</a>
    </h3>
    <p>The Denver office is closed on Monday.</p>
  </div>
</article>
<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">
      <a class="cf-link" href="#how">How we count open cases</a>
    </h3>
    <p>
      A case is open from the day it arrives until the day a decision is sent.
      Cases on hold count as open. Cases sent to another office do not, because
      that office counts them from the day it receives them.
    </p>
  </div>
</article>
<article class="cf-card cf-card--subtle">
  <div class="cf-card__content">
    <h3 class="cf-card__title">
      <a class="cf-link" href="#new">New report</a>
    </h3>
    <p>The March report is ready.</p>
  </div>
</article>`},parameters:{confection:{tag:`cf-masonry`}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "News cards",
  "args": {
    "columnWidth": "md",
    "gap": "default",
    "innerHTML": "<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">\\n      <a class=\\"cf-link\\" href=\\"#intake\\">Intake moved to one form</a>\\n    </h3>\\n    <p>\\n      Residents now send one form where they sent four. The old forms still work\\n      until the end of June.\\n    </p>\\n  </div>\\n</article>\\n<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">\\n      <a class=\\"cf-link\\" href=\\"#office\\">Office closed on Monday</a>\\n    </h3>\\n    <p>The Denver office is closed on Monday.</p>\\n  </div>\\n</article>\\n<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">\\n      <a class=\\"cf-link\\" href=\\"#how\\">How we count open cases</a>\\n    </h3>\\n    <p>\\n      A case is open from the day it arrives until the day a decision is sent.\\n      Cases on hold count as open. Cases sent to another office do not, because\\n      that office counts them from the day it receives them.\\n    </p>\\n  </div>\\n</article>\\n<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">\\n      <a class=\\"cf-link\\" href=\\"#new\\">New report</a>\\n    </h3>\\n    <p>The March report is ready.</p>\\n  </div>\\n</article>\\n<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">\\n      <a class=\\"cf-link\\" href=\\"#training\\">Training in May</a>\\n    </h3>\\n    <p>\\n      Two sessions, on May 6 and May 20. Each one takes an hour and covers the\\n      new search and the saved views.\\n    </p>\\n  </div>\\n</article>\\n<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">\\n      <a class=\\"cf-link\\" href=\\"#phone\\">Phone line restored</a>\\n    </h3>\\n    <p>Calls to the help line work again.</p>\\n  </div>\\n</article>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-masonry"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Quotes in narrow columns, tight gap",
  "args": {
    "columnWidth": "sm",
    "gap": "tight",
    "innerHTML": "<blockquote class=\\"cf-card\\">\\n  <div class=\\"cf-card__content\\">It took me 5 minutes.</div>\\n</blockquote>\\n<blockquote class=\\"cf-card\\">\\n  <div class=\\"cf-card__content\\">\\n    I sent the form from my phone on the bus, and the answer came the next\\n    morning. Before, I took half a day off for this.\\n  </div>\\n</blockquote>\\n<blockquote class=\\"cf-card\\">\\n  <div class=\\"cf-card__content\\">\\n    Clear questions, and no words I had to look up.\\n  </div>\\n</blockquote>\\n<blockquote class=\\"cf-card\\">\\n  <div class=\\"cf-card__content\\">\\n    The page told me what was missing before I sent it.\\n  </div>\\n</blockquote>\\n<blockquote class=\\"cf-card\\">\\n  <div class=\\"cf-card__content\\">\\n    I called first, and the person on the phone saw the same page as I did.\\n  </div>\\n</blockquote>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-masonry"
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Wide columns, loose gap",
  "args": {
    "columnWidth": "lg",
    "gap": "loose",
    "innerHTML": "<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">\\n      <a class=\\"cf-link\\" href=\\"#office\\">Office closed on Monday</a>\\n    </h3>\\n    <p>The Denver office is closed on Monday.</p>\\n  </div>\\n</article>\\n<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">\\n      <a class=\\"cf-link\\" href=\\"#how\\">How we count open cases</a>\\n    </h3>\\n    <p>\\n      A case is open from the day it arrives until the day a decision is sent.\\n      Cases on hold count as open. Cases sent to another office do not, because\\n      that office counts them from the day it receives them.\\n    </p>\\n  </div>\\n</article>\\n<article class=\\"cf-card cf-card--subtle\\">\\n  <div class=\\"cf-card__content\\">\\n    <h3 class=\\"cf-card__title\\">\\n      <a class=\\"cf-link\\" href=\\"#new\\">New report</a>\\n    </h3>\\n    <p>The March report is ready.</p>\\n  </div>\\n</article>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-masonry"
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,title:`Components/Layout primitives/Scroll wrapper`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},framed:{control:`boolean`,name:`framed`,description:`Draws a border and a surface around the scrolling region.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hiddenLabel:{control:`text`,name:`hiddenLabel`,description:`The accessible name of the scrolling region when it has no visible label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-scroll-wrapper slot ":{name:`default`,description:`The content that scrolls: a table, a chart, or a code sample.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A scroll wrapper lets content that is wider than the page, such as a table or a code sample, scroll sideways inside its own region, so the page does not scroll sideways. The content is what is between the tags. The region has a name: the visible `label`, or the `hidden-label` when there is no visible one. Edge shadows show where more content lies past an edge.\n\n`<cf-scroll-wrapper>`"}},confection:{guidance:`## When to use

- A wide chart, diagram, or code sample that cannot reflow at 320 CSS pixels.
- A table that has no scrolling frame of its own.
- Content with a fixed width, such as a 600 px email preview.

## When not to use

- A table from [\`table\`](?path=/docs/components-data-display-table--docs) or [\`data-table\`](?path=/docs/components-data-display-data-table--docs): those items contain their own scrolling frame.
- Content that can reflow, such as paragraphs and lists: let it wrap.
- A page that scrolls sideways as a whole: fix the page. Only a region of content scrolls sideways.
- Content that scrolls vertically: give the region a height and use a page layout for it.

## Content rules

1. The label names what scrolls, in sentence case: "Monthly cloud spend by account, July 2025 to October 2026".
2. Do not write "scroll" or "swipe" in the label. The shadows and the focus ring show that the region scrolls.
3. Put the most important content at the start edge, where the region begins.

## Accessibility

- 1.4.10 Reflow: content that cannot reflow, such as a table, a chart, or a diagram in 2 dimensions, is an exception. The region scrolls in 1 direction only.
- 2.1.1 Keyboard: the scroller is focusable with \`tabindex="0"\`, so a keyboard user can reach all of its content.
- 4.1.2 Name, role, value: the scroller has \`role="region"\` and a name from \`aria-labelledby\` (the \`label\` part) or the \`hidden-label\` attribute.
- 2.4.7 Focus visible: the focus ring shows inside the edge of the scroller.
- 1.4.11 Non-text contrast: the shadows are decoration. The scroll position is also available to assistive technology.
- ARIA pattern: none. A region landmark with a name.

## Related items

- [\`table\`](?path=/docs/components-data-display-table--docs), [\`data-table\`](?path=/docs/components-data-display-data-table--docs): contain their own scrolling frame and need no wrapper.
- [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs): a figure whose media frame scrolls sideways for a table.
- [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs): the style of the \`label\` part.
- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs): spaces the wrapper from other blocks.`,components:{"cf-scroll-wrapper":{attributes:{framed:`framed`,hiddenLabel:`hidden-label`,label:`label`},defaults:{framed:!1,hiddenLabel:``,label:``}}},events:[]}}},V={name:`Framed chart that scrolls`,args:{innerHTML:`<div style="max-inline-size: 40rem">
  <cf-scroll-wrapper
    framed
    label="Monthly cloud spend, November 2025 to October 2026"
    hidden-label="Monthly cloud spend across all teams"
  >
    <svg
      width="1152"
      height="200"
      viewBox="0 0 1152 200"
      role="img"
      style="max-inline-size: none"
      aria-label="Monthly cloud spend, Nov 2025 to Oct 2026, from $312K to $412K"
    >
      <rect
        x="24"
        y="69"
        width="48"
        height="91"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="48"
        y="61"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $312K
      </text>
      <text
        x="48"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Nov 2025
      </text>
      <rect
        x="120"
        y="67"
        width="48"
        height="93"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="144"
        y="59"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $318K
      </text>
      <text
        x="144"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Dec 2025
      </text>
      <rect
        x="216"
        y="65"
        width="48"
        height="95"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="240"
        y="57"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $325K
      </text>
      <text
        x="240"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Jan 2026
      </text>
      <rect
        x="312"
        y="64"
        width="48"
        height="96"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="336"
        y="56"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $331K
      </text>
      <text
        x="336"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Feb 2026
      </text>
      <rect
        x="408"
        y="61"
        width="48"
        height="99"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="432"
        y="53"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $340K
      </text>
      <text
        x="432"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Mar 2026
      </text>
      <rect
        x="504"
        y="58"
        width="48"
        height="102"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="528"
        y="50"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $349K
      </text>
      <text
        x="528"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Apr 2026
      </text>
      <rect
        x="600"
        y="57"
        width="48"
        height="103"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="624"
        y="49"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $355K
      </text>
      <text
        x="624"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        May 2026
      </text>
      <rect
        x="696"
        y="53"
        width="48"
        height="107"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="720"
        y="45"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $368K
      </text>
      <text
        x="720"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Jun 2026
      </text>
      <rect
        x="792"
        y="50"
        width="48"
        height="110"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="816"
        y="42"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $377K
      </text>
      <text
        x="816"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Jul 2026
      </text>
      <rect
        x="888"
        y="48"
        width="48"
        height="112"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="912"
        y="40"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $386K
      </text>
      <text
        x="912"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Aug 2026
      </text>
      <rect
        x="984"
        y="44"
        width="48"
        height="116"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="1008"
        y="36"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $399K
      </text>
      <text
        x="1008"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Sep 2026
      </text>
      <rect
        x="1080"
        y="40"
        width="48"
        height="120"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="1104"
        y="32"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $412K
      </text>
      <text
        x="1104"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Oct 2026
      </text>
    </svg>
  </cf-scroll-wrapper>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},H={name:`Plain chart that scrolls`,args:{innerHTML:`<div style="max-inline-size: 40rem">
  <cf-scroll-wrapper hidden-label="Monthly cloud spend across all teams">
    <svg
      width="1152"
      height="200"
      viewBox="0 0 1152 200"
      role="img"
      style="max-inline-size: none"
      aria-label="Monthly cloud spend, Nov 2025 to Oct 2026, from $312K to $412K"
    >
      <rect
        x="24"
        y="69"
        width="48"
        height="91"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="48"
        y="61"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $312K
      </text>
      <text
        x="48"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Nov 2025
      </text>
      <rect
        x="120"
        y="67"
        width="48"
        height="93"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="144"
        y="59"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $318K
      </text>
      <text
        x="144"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Dec 2025
      </text>
      <rect
        x="216"
        y="65"
        width="48"
        height="95"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="240"
        y="57"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $325K
      </text>
      <text
        x="240"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Jan 2026
      </text>
      <rect
        x="312"
        y="64"
        width="48"
        height="96"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="336"
        y="56"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $331K
      </text>
      <text
        x="336"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Feb 2026
      </text>
      <rect
        x="408"
        y="61"
        width="48"
        height="99"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="432"
        y="53"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $340K
      </text>
      <text
        x="432"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Mar 2026
      </text>
      <rect
        x="504"
        y="58"
        width="48"
        height="102"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="528"
        y="50"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $349K
      </text>
      <text
        x="528"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Apr 2026
      </text>
      <rect
        x="600"
        y="57"
        width="48"
        height="103"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="624"
        y="49"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $355K
      </text>
      <text
        x="624"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        May 2026
      </text>
      <rect
        x="696"
        y="53"
        width="48"
        height="107"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="720"
        y="45"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $368K
      </text>
      <text
        x="720"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Jun 2026
      </text>
      <rect
        x="792"
        y="50"
        width="48"
        height="110"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="816"
        y="42"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $377K
      </text>
      <text
        x="816"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Jul 2026
      </text>
      <rect
        x="888"
        y="48"
        width="48"
        height="112"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="912"
        y="40"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $386K
      </text>
      <text
        x="912"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Aug 2026
      </text>
      <rect
        x="984"
        y="44"
        width="48"
        height="116"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="1008"
        y="36"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $399K
      </text>
      <text
        x="1008"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Sep 2026
      </text>
      <rect
        x="1080"
        y="40"
        width="48"
        height="120"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="1104"
        y="32"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $412K
      </text>
      <text
        x="1104"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Oct 2026
      </text>
    </svg>
  </cf-scroll-wrapper>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},U={name:`Nothing to scroll`,args:{innerHTML:`<div style="max-inline-size: 40rem">
  <cf-scroll-wrapper
    framed
    label="Monthly cloud spend, August to October 2026"
    hidden-label="Monthly cloud spend across all teams"
  >
    <svg
      width="288"
      height="200"
      viewBox="0 0 288 200"
      role="img"
      style="max-inline-size: none"
      aria-label="Monthly cloud spend, Aug 2026 to Oct 2026, from $386K to $412K"
    >
      <rect
        x="24"
        y="48"
        width="48"
        height="112"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="48"
        y="40"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $386K
      </text>
      <text
        x="48"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Aug 2026
      </text>
      <rect
        x="120"
        y="44"
        width="48"
        height="116"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="144"
        y="36"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $399K
      </text>
      <text
        x="144"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Sep 2026
      </text>
      <rect
        x="216"
        y="40"
        width="48"
        height="120"
        rx="4"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <text
        x="240"
        y="32"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        $412K
      </text>
      <text
        x="240"
        y="184"
        text-anchor="middle"
        style="font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)"
      >
        Oct 2026
      </text>
    </svg>
  </cf-scroll-wrapper>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Framed chart that scrolls",
  "args": {
    "innerHTML": "<div style=\\"max-inline-size: 40rem\\">\\n  <cf-scroll-wrapper\\n    framed\\n    label=\\"Monthly cloud spend, November 2025 to October 2026\\"\\n    hidden-label=\\"Monthly cloud spend across all teams\\"\\n  >\\n    <svg\\n      width=\\"1152\\"\\n      height=\\"200\\"\\n      viewBox=\\"0 0 1152 200\\"\\n      role=\\"img\\"\\n      style=\\"max-inline-size: none\\"\\n      aria-label=\\"Monthly cloud spend, Nov 2025 to Oct 2026, from $312K to $412K\\"\\n    >\\n      <rect\\n        x=\\"24\\"\\n        y=\\"69\\"\\n        width=\\"48\\"\\n        height=\\"91\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"48\\"\\n        y=\\"61\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $312K\\n      </text>\\n      <text\\n        x=\\"48\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Nov 2025\\n      </text>\\n      <rect\\n        x=\\"120\\"\\n        y=\\"67\\"\\n        width=\\"48\\"\\n        height=\\"93\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"144\\"\\n        y=\\"59\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $318K\\n      </text>\\n      <text\\n        x=\\"144\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Dec 2025\\n      </text>\\n      <rect\\n        x=\\"216\\"\\n        y=\\"65\\"\\n        width=\\"48\\"\\n        height=\\"95\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"240\\"\\n        y=\\"57\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $325K\\n      </text>\\n      <text\\n        x=\\"240\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Jan 2026\\n      </text>\\n      <rect\\n        x=\\"312\\"\\n        y=\\"64\\"\\n        width=\\"48\\"\\n        height=\\"96\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"336\\"\\n        y=\\"56\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $331K\\n      </text>\\n      <text\\n        x=\\"336\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Feb 2026\\n      </text>\\n      <rect\\n        x=\\"408\\"\\n        y=\\"61\\"\\n        width=\\"48\\"\\n        height=\\"99\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"432\\"\\n        y=\\"53\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $340K\\n      </text>\\n      <text\\n        x=\\"432\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Mar 2026\\n      </text>\\n      <rect\\n        x=\\"504\\"\\n        y=\\"58\\"\\n        width=\\"48\\"\\n        height=\\"102\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"528\\"\\n        y=\\"50\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $349K\\n      </text>\\n      <text\\n        x=\\"528\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Apr 2026\\n      </text>\\n      <rect\\n        x=\\"600\\"\\n        y=\\"57\\"\\n        width=\\"48\\"\\n        height=\\"103\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"624\\"\\n        y=\\"49\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $355K\\n      </text>\\n      <text\\n        x=\\"624\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        May 2026\\n      </text>\\n      <rect\\n        x=\\"696\\"\\n        y=\\"53\\"\\n        width=\\"48\\"\\n        height=\\"107\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"720\\"\\n        y=\\"45\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $368K\\n      </text>\\n      <text\\n        x=\\"720\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Jun 2026\\n      </text>\\n      <rect\\n        x=\\"792\\"\\n        y=\\"50\\"\\n        width=\\"48\\"\\n        height=\\"110\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"816\\"\\n        y=\\"42\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $377K\\n      </text>\\n      <text\\n        x=\\"816\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Jul 2026\\n      </text>\\n      <rect\\n        x=\\"888\\"\\n        y=\\"48\\"\\n        width=\\"48\\"\\n        height=\\"112\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"912\\"\\n        y=\\"40\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $386K\\n      </text>\\n      <text\\n        x=\\"912\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Aug 2026\\n      </text>\\n      <rect\\n        x=\\"984\\"\\n        y=\\"44\\"\\n        width=\\"48\\"\\n        height=\\"116\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"1008\\"\\n        y=\\"36\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $399K\\n      </text>\\n      <text\\n        x=\\"1008\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Sep 2026\\n      </text>\\n      <rect\\n        x=\\"1080\\"\\n        y=\\"40\\"\\n        width=\\"48\\"\\n        height=\\"120\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"1104\\"\\n        y=\\"32\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $412K\\n      </text>\\n      <text\\n        x=\\"1104\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Oct 2026\\n      </text>\\n    </svg>\\n  </cf-scroll-wrapper>\\n</div>"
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
  "name": "Plain chart that scrolls",
  "args": {
    "innerHTML": "<div style=\\"max-inline-size: 40rem\\">\\n  <cf-scroll-wrapper hidden-label=\\"Monthly cloud spend across all teams\\">\\n    <svg\\n      width=\\"1152\\"\\n      height=\\"200\\"\\n      viewBox=\\"0 0 1152 200\\"\\n      role=\\"img\\"\\n      style=\\"max-inline-size: none\\"\\n      aria-label=\\"Monthly cloud spend, Nov 2025 to Oct 2026, from $312K to $412K\\"\\n    >\\n      <rect\\n        x=\\"24\\"\\n        y=\\"69\\"\\n        width=\\"48\\"\\n        height=\\"91\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"48\\"\\n        y=\\"61\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $312K\\n      </text>\\n      <text\\n        x=\\"48\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Nov 2025\\n      </text>\\n      <rect\\n        x=\\"120\\"\\n        y=\\"67\\"\\n        width=\\"48\\"\\n        height=\\"93\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"144\\"\\n        y=\\"59\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $318K\\n      </text>\\n      <text\\n        x=\\"144\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Dec 2025\\n      </text>\\n      <rect\\n        x=\\"216\\"\\n        y=\\"65\\"\\n        width=\\"48\\"\\n        height=\\"95\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"240\\"\\n        y=\\"57\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $325K\\n      </text>\\n      <text\\n        x=\\"240\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Jan 2026\\n      </text>\\n      <rect\\n        x=\\"312\\"\\n        y=\\"64\\"\\n        width=\\"48\\"\\n        height=\\"96\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"336\\"\\n        y=\\"56\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $331K\\n      </text>\\n      <text\\n        x=\\"336\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Feb 2026\\n      </text>\\n      <rect\\n        x=\\"408\\"\\n        y=\\"61\\"\\n        width=\\"48\\"\\n        height=\\"99\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"432\\"\\n        y=\\"53\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $340K\\n      </text>\\n      <text\\n        x=\\"432\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Mar 2026\\n      </text>\\n      <rect\\n        x=\\"504\\"\\n        y=\\"58\\"\\n        width=\\"48\\"\\n        height=\\"102\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"528\\"\\n        y=\\"50\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $349K\\n      </text>\\n      <text\\n        x=\\"528\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Apr 2026\\n      </text>\\n      <rect\\n        x=\\"600\\"\\n        y=\\"57\\"\\n        width=\\"48\\"\\n        height=\\"103\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"624\\"\\n        y=\\"49\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $355K\\n      </text>\\n      <text\\n        x=\\"624\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        May 2026\\n      </text>\\n      <rect\\n        x=\\"696\\"\\n        y=\\"53\\"\\n        width=\\"48\\"\\n        height=\\"107\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"720\\"\\n        y=\\"45\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $368K\\n      </text>\\n      <text\\n        x=\\"720\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Jun 2026\\n      </text>\\n      <rect\\n        x=\\"792\\"\\n        y=\\"50\\"\\n        width=\\"48\\"\\n        height=\\"110\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"816\\"\\n        y=\\"42\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $377K\\n      </text>\\n      <text\\n        x=\\"816\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Jul 2026\\n      </text>\\n      <rect\\n        x=\\"888\\"\\n        y=\\"48\\"\\n        width=\\"48\\"\\n        height=\\"112\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"912\\"\\n        y=\\"40\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $386K\\n      </text>\\n      <text\\n        x=\\"912\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Aug 2026\\n      </text>\\n      <rect\\n        x=\\"984\\"\\n        y=\\"44\\"\\n        width=\\"48\\"\\n        height=\\"116\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"1008\\"\\n        y=\\"36\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $399K\\n      </text>\\n      <text\\n        x=\\"1008\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Sep 2026\\n      </text>\\n      <rect\\n        x=\\"1080\\"\\n        y=\\"40\\"\\n        width=\\"48\\"\\n        height=\\"120\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"1104\\"\\n        y=\\"32\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $412K\\n      </text>\\n      <text\\n        x=\\"1104\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Oct 2026\\n      </text>\\n    </svg>\\n  </cf-scroll-wrapper>\\n</div>"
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
  "name": "Nothing to scroll",
  "args": {
    "innerHTML": "<div style=\\"max-inline-size: 40rem\\">\\n  <cf-scroll-wrapper\\n    framed\\n    label=\\"Monthly cloud spend, August to October 2026\\"\\n    hidden-label=\\"Monthly cloud spend across all teams\\"\\n  >\\n    <svg\\n      width=\\"288\\"\\n      height=\\"200\\"\\n      viewBox=\\"0 0 288 200\\"\\n      role=\\"img\\"\\n      style=\\"max-inline-size: none\\"\\n      aria-label=\\"Monthly cloud spend, Aug 2026 to Oct 2026, from $386K to $412K\\"\\n    >\\n      <rect\\n        x=\\"24\\"\\n        y=\\"48\\"\\n        width=\\"48\\"\\n        height=\\"112\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"48\\"\\n        y=\\"40\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $386K\\n      </text>\\n      <text\\n        x=\\"48\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Aug 2026\\n      </text>\\n      <rect\\n        x=\\"120\\"\\n        y=\\"44\\"\\n        width=\\"48\\"\\n        height=\\"116\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"144\\"\\n        y=\\"36\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $399K\\n      </text>\\n      <text\\n        x=\\"144\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Sep 2026\\n      </text>\\n      <rect\\n        x=\\"216\\"\\n        y=\\"40\\"\\n        width=\\"48\\"\\n        height=\\"120\\"\\n        rx=\\"4\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <text\\n        x=\\"240\\"\\n        y=\\"32\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        $412K\\n      </text>\\n      <text\\n        x=\\"240\\"\\n        y=\\"184\\"\\n        text-anchor=\\"middle\\"\\n        style=\\"font-family: var(--cf-type-label-md-font-family); font-size: var(--cf-type-label-md-font-size); fill: var(--cf-color-text-secondary)\\"\\n      >\\n        Oct 2026\\n      </text>\\n    </svg>\\n  </cf-scroll-wrapper>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var K=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>Z,default:()=>q}),q,J,Y,X,Z;function Q(){return(Q=e((()=>{n(),q={render:r,title:`Components/Layout primitives/Stack`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A stack places its children in one column with an equal gap between each child.

\`.cf-stack\``}},confection:{guidance:`## When to use

- Space the parts of a page section, a card body, or a form evenly from top to bottom.
- Create a container, so the items inside respond to the stack width.

## When not to use

- Children placed side by side that wrap: use [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs).
- Children in 2 or more columns: use [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).
- The outer page width and margins: use [\`container\`](?path=/docs/components-layout-primitives-container--docs).

## Content rules

1. A stack is a container (\`container-type: inline-size\`), so its width comes from its parent, never from its content. A stack placed directly inside a flex row, such as a [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs), has no width of its own and collapses to 0. Inside a row, give the stack a width (a \`grid\` cell, or a flex basis set by the row's own item) or use a plain block.

## Accessibility

- 1.3.2 Meaningful sequence: the visual order equals the source order. The stack never reorders children.
- ARIA pattern: none.

## Related items

- [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs), [\`grid\`](?path=/docs/components-layout-primitives-grid--docs), [\`container\`](?path=/docs/components-layout-primitives-container--docs).`,components:{},events:[]}}},J={name:`Default gap`,args:{innerHTML:`<div class="cf-stack">
  <div class="cf-card cf-card--subtle">
    <p>Child 1</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 2</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 3</p>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y={name:`Tight gap`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
  <div class="cf-card cf-card--subtle">
    <p>Child 1</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 2</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 3</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 4</p>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},X={name:`Section gap`,args:{innerHTML:`<div class="cf-stack cf-stack--section">
  <div class="cf-card cf-card--subtle">
    <p>Child 1</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 2</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 3</p>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Z=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Default gap",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 1</p>\\n  </div>\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 2</p>\\n  </div>\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 3</p>\\n  </div>\\n</div>"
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
  "name": "Tight gap",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--tight\\">\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 1</p>\\n  </div>\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 2</p>\\n  </div>\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 3</p>\\n  </div>\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 4</p>\\n  </div>\\n</div>"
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
  "name": "Section gap",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--section\\">\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 1</p>\\n  </div>\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 2</p>\\n  </div>\\n  <div class=\\"cf-card cf-card--subtle\\">\\n    <p>Child 3</p>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}export{i as carousel_stories_exports,d as cluster_stories_exports,v as container_stories_exports,T as grid_stories_exports,u as init_carousel_stories,_ as init_cluster_stories,w as init_container_stories,j as init_grid_stories,R as init_masonry_stories,G as init_scroll_wrapper_stories,Q as init_stack_stories,M as masonry_stories_exports,z as scroll_wrapper_stories_exports,K as stack_stories_exports};