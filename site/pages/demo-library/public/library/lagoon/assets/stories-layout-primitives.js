import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>s,default:()=>te}),te,i,a,o,s;function c(){return(c=e((()=>{n(),te={render:r,title:`Components/Layout primitives/Aspect ratio`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},fit:{control:`select`,options:[`cover`,`contain`],name:`fit`,description:`What a picture or a video of another shape does: cover fills the box and cuts the edges, contain shows all of it and leaves room beside it.`,table:{category:`Settings`,type:{summary:`'cover' | 'contain'`},defaultValue:{summary:`"cover"`}}},ratio:{control:`text`,name:`ratio`,description:`The shape of the box, as width x height: 16x9, 21x9, 4x3, 3x2, 1x1, 2x3, 3x4, 9x16, or any other two numbers, such as 5x2.`,table:{category:`Settings`,type:{summary:`Ratio`,detail:"`${number}x${number}`"},defaultValue:{summary:`"16x9"`}}},"cf-aspect-ratio slot ":{name:`default`,description:`The content: one element. It fills the box.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`A box that keeps its shape at every width, whatever is in it: a map, a frame from another site, a video, or a picture. The page does not move when the content arrives, because the box has its height from the start. The content fills the box, also when it has a width and a height of its own.

\`<cf-aspect-ratio>\``}},confection:{guidance:`## When to use

- Hold a map, a frame from another site, a drawing, or anything else that has no height of its own.
- Keep the page from moving while the content loads: the box has its height from the start.
- Give a row of different contents the same shape.

## When not to use

- A picture with a caption, corners or a border: use [\`image\`](?path=/docs/components-media-image--docs). It has the same shapes.
- A video with a title and a transcript: use [\`media-player\`](?path=/docs/components-media-media-player--docs). It has the same shapes.
- Text, a form, or a card. Text that is longer than the box is cut off, above all when a reader makes it larger.
- A chart of this library: it sets its own height with \`size\`.

## Content rules

1. Put one element in the box. It takes the whole width and height.
2. Choose the shape by the content: 16x9 for a video or a map, 1x1 for a picture of a product, 9x16 for a video made on a phone.
3. Use one shape for all boxes in a row.
4. Use \`fit="contain"\` when the edges of a picture matter, as in a drawing with labels. A picture that only sets a mood can be cut with \`cover\`.
5. An \`svg\` cuts or fits itself by its own \`preserveAspectRatio\`: \`slice\` fills the box, and \`meet\` shows all of it.

## Accessibility

- 1.1.1 Non-text content: the content brings its own name: an \`alt\` on a picture, a \`title\` on a frame.
- 1.4.4 Resize text: the box does not grow with text, so it holds none of the text of the page.
- 1.4.10 Reflow: the box is as wide as its place, so it never makes the page scroll sideways.
- ARIA pattern: none. The element is a layout and says nothing itself.

## Related items

- [\`image\`](?path=/docs/components-media-image--docs): a picture with a caption, corners, and a border.
- [\`media-player\`](?path=/docs/components-media-media-player--docs): a video with its controls, its title, and its transcript.
- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs): places several boxes in equal columns.`,components:{"cf-aspect-ratio":{attributes:{fit:`fit`,ratio:`ratio`},defaults:{fit:`cover`,ratio:`16x9`}}},events:[]}}},i={name:`A map, 16 by 9`,args:{fit:`cover`,ratio:`16x9`,innerHTML:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 640 360"
  preserveAspectRatio="xMidYMid slice"
  role="img"
  aria-label="Map of the way from the station to the office"
>
  <rect width="640" height="360" fill="#dfe8dc" />
  <path d="M0 250C160 210 260 330 640 220V360H0Z" fill="#b7d3ea" />
  <path
    d="M60 0V360M0 110H640M420 0L300 360"
    stroke="#ffffff"
    stroke-width="18"
    fill="none"
  />
  <path d="M60 110H384L340 240" stroke="#b3402e" stroke-width="8" fill="none" />
  <circle cx="60" cy="110" r="12" fill="#b3402e" />
  <circle cx="340" cy="240" r="12" fill="#b3402e" />
</svg>`},parameters:{confection:{tag:`cf-aspect-ratio`}}},a={name:`A frame of another page, 21 by 9`,args:{fit:`cover`,ratio:`21x9`,innerHTML:`<iframe
  title="Opening hours"
  srcdoc="<body style='margin:0;display:grid;place-items:center;height:100vh;font:16px sans-serif;background:#eef1f6;color:#1a1d21'>Open Monday to Friday, 8 to 5</body>"
></iframe>`},parameters:{confection:{tag:`cf-aspect-ratio`}}},o={name:`A whole drawing in a box of 5 by 2`,args:{fit:`contain`,ratio:`5x2`,innerHTML:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 640 360"
  preserveAspectRatio="xMidYMid meet"
  role="img"
  aria-label="Map of the way from the station to the office"
>
  <rect width="640" height="360" fill="#dfe8dc" />
  <path d="M0 250C160 210 260 330 640 220V360H0Z" fill="#b7d3ea" />
  <path
    d="M60 0V360M0 110H640M420 0L300 360"
    stroke="#ffffff"
    stroke-width="18"
    fill="none"
  />
  <path d="M60 110H384L340 240" stroke="#b3402e" stroke-width="8" fill="none" />
  <circle cx="60" cy="110" r="12" fill="#b3402e" />
  <circle cx="340" cy="240" r="12" fill="#b3402e" />
</svg>`},parameters:{confection:{tag:`cf-aspect-ratio`}}},s=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "A map, 16 by 9",
  "args": {
    "fit": "cover",
    "ratio": "16x9",
    "innerHTML": "<svg\\n  xmlns=\\"http://www.w3.org/2000/svg\\"\\n  viewBox=\\"0 0 640 360\\"\\n  preserveAspectRatio=\\"xMidYMid slice\\"\\n  role=\\"img\\"\\n  aria-label=\\"Map of the way from the station to the office\\"\\n>\\n  <rect width=\\"640\\" height=\\"360\\" fill=\\"#dfe8dc\\" />\\n  <path d=\\"M0 250C160 210 260 330 640 220V360H0Z\\" fill=\\"#b7d3ea\\" />\\n  <path\\n    d=\\"M60 0V360M0 110H640M420 0L300 360\\"\\n    stroke=\\"#ffffff\\"\\n    stroke-width=\\"18\\"\\n    fill=\\"none\\"\\n  />\\n  <path d=\\"M60 110H384L340 240\\" stroke=\\"#b3402e\\" stroke-width=\\"8\\" fill=\\"none\\" />\\n  <circle cx=\\"60\\" cy=\\"110\\" r=\\"12\\" fill=\\"#b3402e\\" />\\n  <circle cx=\\"340\\" cy=\\"240\\" r=\\"12\\" fill=\\"#b3402e\\" />\\n</svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-aspect-ratio"
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "A frame of another page, 21 by 9",
  "args": {
    "fit": "cover",
    "ratio": "21x9",
    "innerHTML": "<iframe\\n  title=\\"Opening hours\\"\\n  srcdoc=\\"<body style='margin:0;display:grid;place-items:center;height:100vh;font:16px sans-serif;background:#eef1f6;color:#1a1d21'>Open Monday to Friday, 8 to 5</body>\\"\\n></iframe>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-aspect-ratio"
    }
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "A whole drawing in a box of 5 by 2",
  "args": {
    "fit": "contain",
    "ratio": "5x2",
    "innerHTML": "<svg\\n  xmlns=\\"http://www.w3.org/2000/svg\\"\\n  viewBox=\\"0 0 640 360\\"\\n  preserveAspectRatio=\\"xMidYMid meet\\"\\n  role=\\"img\\"\\n  aria-label=\\"Map of the way from the station to the office\\"\\n>\\n  <rect width=\\"640\\" height=\\"360\\" fill=\\"#dfe8dc\\" />\\n  <path d=\\"M0 250C160 210 260 330 640 220V360H0Z\\" fill=\\"#b7d3ea\\" />\\n  <path\\n    d=\\"M60 0V360M0 110H640M420 0L300 360\\"\\n    stroke=\\"#ffffff\\"\\n    stroke-width=\\"18\\"\\n    fill=\\"none\\"\\n  />\\n  <path d=\\"M60 110H384L340 240\\" stroke=\\"#b3402e\\" stroke-width=\\"8\\" fill=\\"none\\" />\\n  <circle cx=\\"60\\" cy=\\"110\\" r=\\"12\\" fill=\\"#b3402e\\" />\\n  <circle cx=\\"340\\" cy=\\"240\\" r=\\"12\\" fill=\\"#b3402e\\" />\\n</svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-aspect-ratio"
    }
  }
}`,...o.parameters?.docs?.source}}}})))()}var ne=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>re,default:()=>l}),l,u,d,f,re;function ie(){return(ie=e((()=>{n(),l={render:r,title:`Components/Layout primitives/Carousel`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},heading:{control:`text`,name:`heading`,description:`The heading above the row. It also names the carousel for screen readers.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},itemWidth:{control:`select`,options:[`sm`,`md`,`lg`,`full`],name:`itemWidth`,description:`The width of an item: sm (200 px), md (280 px), lg (384 px), or full, which shows one item at a time.`,table:{category:`Settings`,type:{summary:`'sm' | 'md' | 'lg' | 'full'`},defaultValue:{summary:`"md"`}}},label:{control:`text`,name:`label`,description:`The name for screen readers when there is no heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-carousel slot ":{name:`default`,description:`The items, one element for each.`,control:!1,table:{category:`Slots`}},"cf-carousel event cf-items-change":{name:`cf-items-change`,description:"When other items show. `detail.first` and `detail.last` are positions counted from 1.",control:!1,table:{category:`Events`,type:{summary:`{ first: number; last: number; }`}}}},parameters:{docs:{description:{component:`One row of items of equal width that scrolls sideways. The reader swipes or scrolls the row, or uses the two buttons, which go to the items before and after the ones that show. It never moves on its own. The buttons are left out when every item fits.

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
3. Give every item the same build, such as one [\`card\`](?path=/docs/components-cards-card--docs) with \`href\` each. They all take the height of the tallest one.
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
- [\`card\`](?path=/docs/components-cards-card--docs) with \`href\`: an item that leads to another page.`,components:{"cf-carousel":{attributes:{heading:`heading`,headingLevel:`heading-level`,itemWidth:`item-width`,label:`label`},defaults:{heading:``,headingLevel:2,itemWidth:`md`,label:``}}},events:[`cf-items-change`]}}},u={name:`Guides`,args:{heading:`Related guides`,headingLevel:2,itemWidth:`md`,label:``,innerHTML:`<cf-card heading="Request a new project" href="#request">What to prepare, who approves, and how long it takes.</cf-card>
<cf-card heading="Give a person access" href="#access">Add a person to a project and choose what they can do.</cf-card>
<cf-card heading="Read the cost report" href="#costs">What each line means, and when the figures are final.</cf-card>
<cf-card heading="Restore a backup" href="#backup">Bring back a file, a folder, or a whole project.</cf-card>
<cf-card heading="Set up alerts" href="#alerts">Get a message before a limit is reached.</cf-card>
<cf-card heading="Close a project" href="#close">What is kept, what is deleted, and after how many days.</cf-card>
<cf-card heading="Prepare for an audit" href="#audit">The records to have ready, and where each one is.</cf-card>`},parameters:{confection:{tag:`cf-carousel`}}},d={name:`One picture at a time, without a heading`,args:{heading:``,headingLevel:2,itemWidth:`full`,label:`Pictures of the trail`,innerHTML:`<cf-image ratio="21x9" caption="The trail head below the ridge.">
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
</cf-image>`},parameters:{confection:{tag:`cf-carousel`}}},f={name:`Narrow items that all fit`,args:{heading:`Offices`,headingLevel:3,itemWidth:`sm`,label:``,innerHTML:`<article class="cf-card cf-card--subtle">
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
</article>`},parameters:{confection:{tag:`cf-carousel`}}},re=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "Guides",
  "args": {
    "heading": "Related guides",
    "headingLevel": 2,
    "itemWidth": "md",
    "label": "",
    "innerHTML": "<cf-card heading=\\"Request a new project\\" href=\\"#request\\">What to prepare, who approves, and how long it takes.</cf-card>\\n<cf-card heading=\\"Give a person access\\" href=\\"#access\\">Add a person to a project and choose what they can do.</cf-card>\\n<cf-card heading=\\"Read the cost report\\" href=\\"#costs\\">What each line means, and when the figures are final.</cf-card>\\n<cf-card heading=\\"Restore a backup\\" href=\\"#backup\\">Bring back a file, a folder, or a whole project.</cf-card>\\n<cf-card heading=\\"Set up alerts\\" href=\\"#alerts\\">Get a message before a limit is reached.</cf-card>\\n<cf-card heading=\\"Close a project\\" href=\\"#close\\">What is kept, what is deleted, and after how many days.</cf-card>\\n<cf-card heading=\\"Prepare for an audit\\" href=\\"#audit\\">The records to have ready, and where each one is.</cf-card>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-carousel"
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}})))()}var ae=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>oe}),oe,p,m,h,g;function _(){return(_=e((()=>{n(),oe={render:r,title:`Components/Layout primitives/Cell grid`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},available:{control:`select`,options:[`none`,`cells`,`columns`],name:`available`,description:`Which parts can be chosen: none, cells, or columns.`,table:{category:`Settings`,type:{summary:`'none' | 'cells' | 'columns'`},defaultValue:{summary:`"none"`}}},brand:{control:`boolean`,name:`brand`,description:`Draws the grid on the brand surface.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},byColumn:{control:`boolean`,name:`byColumn`,description:`Draws columns in place of rows, and numbers the cells down the columns.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},cellName:{control:`text`,name:`cellName`,description:'The word before the number in the accessible name of a cell. Without it, the text `cell` of the language of the page: "Cell" in English.',table:{category:`Settings`,type:{summary:`string`}}},columnName:{control:`text`,name:`columnName`,description:'The word before the number in the accessible name of a column. Without it, the text `column` of the language of the page: "Column" in English.',table:{category:`Settings`,type:{summary:`string`}}},columns:{control:`number`,name:`columns`,description:`How many columns of cells the grid has.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},label:{control:`text`,name:`label`,description:`The accessible name of the grid as an image. Used with the small form only.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},labels:{control:`boolean`,name:`labels`,description:`Shows the numbers of the columns under the grid.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},locked:{control:`boolean`,name:`locked`,description:`Fades the grid and turns its cells and columns off.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},mini:{control:`boolean`,name:`mini`,description:`Draws a small grid that sits in a line of text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},round:{control:`boolean`,name:`round`,description:`Draws the cells as circles.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},rows:{control:`number`,name:`rows`,description:`How many rows of cells the grid has.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},scrim:{control:`text`,name:`scrim`,description:`A message over the dimmed grid, shown while the grid cannot be used.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},spaced:{control:`boolean`,name:`spaced`,description:`Puts more space between the cells.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-cell-grid slot ":{name:`default`,description:"The cells that differ from an empty cell: `cf-cell-grid-cell` elements.",control:!1,table:{category:`Slots`}},"cf-cell-grid slot overlay":{name:`overlay`,description:"A layer over the cells for lines and marks, drawn on the same rows and columns as the cells. Place a child with the `grid-row` and `grid-column` styles.",control:!1,table:{category:`Slots`}},"cf-cell-grid-cell column":{control:!1,name:`column`,description:`The column of the cell, counted from 1.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`number`}}},"cf-cell-grid-cell current":{control:!1,name:`current`,description:`Marks the cell as the current one.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-cell-grid-cell emphasis":{control:!1,name:`emphasis`,description:`Marks the cell with a brand border and background.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-cell-grid-cell label":{control:!1,name:`label`,description:`An accessible name that makes the cell an image.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`string`}}},"cf-cell-grid-cell number":{control:!1,name:`number`,description:`The place of the cell, counted from 1 along the rows, in place of a row and a column.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`number`}}},"cf-cell-grid-cell participant":{control:!1,name:`participant`,description:`Which of 2 participants owns the cell: 1 or 2.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`number`}}},"cf-cell-grid-cell row":{control:!1,name:`row`,description:`The row of the cell, counted from 1.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`number`}}},"cf-cell-grid-cell slot ":{name:`default`,description:"What the cell holds: a letter, or a marker. A cell with a `label` is an image to assistive technology, so what it holds is hidden from it.",control:!1,table:{category:`Slots of cf-cell-grid-cell`}}},parameters:{docs:{description:{component:"A cell grid is a plot of square cells in rows or columns, such as a map of the slots of a resource. The `rows` and `columns` attributes set its size, and the element draws every cell. A cell that needs a name, a state, or content is a `cf-cell-grid-cell` between the tags, placed by `row` and `column` (each counted from 1, and 1 when left out) or by `number`. The `available` attribute makes the empty cells, or the columns, buttons. Never set a width on the grid: limit it with a layout primitive.\n\n`<cf-cell-grid>` `<cf-cell-grid-cell>`"}},confection:{guidance:'## When to use\n\n- Build a component of your own that shows places in rows and columns, such as a slot map, a floor plan, or a tile picker. The grid gives equal cells, their states and their colors. The application adds the content, the meaning of a cell, and its own motion.\n- Show a small position inside text or a table, with the `mini` variant.\n\n## When not to use\n\n- Tabular data with headers that a reader sorts or compares: use [`data-table`](?path=/docs/components-data-display-data-table--docs).\n- Cards or figures that vary in size: use [`grid`](?path=/docs/components-layout-primitives-grid--docs).\n- A calendar or a date choice: use [`date-picker`](?path=/docs/components-inputs-date-picker--docs).\n- A chart of values in cells: use [`matrix-grid`](?path=/docs/components-data-visualization-matrix-grid--docs).\n\n## Content rules\n\n1. A cell holds one short piece of content: a number, a letter, or a mark.\n2. Every `button` cell and every `button` column has an accessible name that states its place and action, such as "Assign slot 7". The `cell-name` attribute is the text before the number of an empty `button` cell, and the `column-name` attribute is the text before the number of a `button` column.\n3. Labels under columns are short numbers or letters.\n4. A message in the scrim overlay is one sentence that states why the grid cannot be used and when it will be.\n\n## Accessibility\n\n- 1.4.1 Use of color: color never carries the meaning alone. The current and emphasis states add a thick border, and the content of a cell states its fact in text. A cell that holds only a mark has a name that states the fact.\n- 1.4.11 Non-text contrast: the current and emphasis borders and the focus ring meet 3:1 on their backgrounds.\n- 1.4.3 Contrast (minimum): cell text meets 4.5:1 on the cell background in both modes.\n- 2.1.1 Keyboard: every `button` cell and column is reachable and works by keyboard.\n- 2.4.7 Focus visible: an enabled `button` cell shows the system focus ring.\n- 2.5.8 Target size (minimum): a `button` cell is at least [`size.target.min`](?path=/story/tokens-sizes--all) wide.\n- 4.1.2 Name, role, value: a `button` has a name, `aria-current` marks the current cell, and `aria-disabled` marks a locked grid.\n- ARIA pattern: none for the grid. The application adds `role="grid"` and arrow-key movement only when it builds that behavior.\n\n## Related items\n\n- [`grid`](?path=/docs/components-layout-primitives-grid--docs): equal columns of content that collapse on narrow widths.\n- [`marker`](?path=/docs/components-data-display-marker--docs): a disc, square, or letter that an application places in a cell.\n- [`matrix-grid`](?path=/docs/components-data-visualization-matrix-grid--docs): values shown in cells as a chart.',components:{"cf-cell-grid":{attributes:{available:`available`,brand:`brand`,byColumn:`by-column`,cellName:`cell-name`,columnName:`column-name`,columns:`columns`,label:`label`,labels:`labels`,locked:`locked`,mini:`mini`,round:`round`,rows:`rows`,scrim:`scrim`,spaced:`spaced`},defaults:{available:`none`,brand:!1,byColumn:!1,columns:1,label:``,labels:!1,locked:!1,mini:!1,round:!1,rows:1,scrim:``,spaced:!1}},"cf-cell-grid-cell":{attributes:{column:`column`,current:`current`,emphasis:`emphasis`,label:`label`,number:`number`,participant:`participant`,row:`row`},defaults:{current:!1,emphasis:!1}}},events:[]}}},p={name:`Five rows by six columns`,args:{available:`none`,brand:!1,byColumn:!1,columns:6,label:``,labels:!1,locked:!1,mini:!1,round:!1,rows:5,scrim:``,spaced:!1,cellName:`Assign slot`,innerHTML:`<cf-cell-grid-cell row="2" column="2" emphasis></cf-cell-grid-cell>
<cf-cell-grid-cell row="2" column="3" emphasis></cf-cell-grid-cell>
<cf-cell-grid-cell row="3" column="3" current></cf-cell-grid-cell>`},parameters:{confection:{tag:`cf-cell-grid`}}},m={name:`Round brand cells by column, with labels`,args:{available:`columns`,brand:!0,byColumn:!0,columns:7,label:``,labels:!0,locked:!1,mini:!1,round:!0,rows:6,scrim:``,spaced:!1,cellName:`Assign slot`,innerHTML:``},parameters:{confection:{tag:`cf-cell-grid`}}},h={name:`Spaced, locked, with a notice over it`,args:{available:`cells`,brand:!1,byColumn:!1,columns:3,label:``,labels:!1,locked:!0,mini:!1,round:!1,rows:3,scrim:`Paused for maintenance until 6:00 p.m. UTC`,spaced:!0,innerHTML:``},parameters:{confection:{tag:`cf-cell-grid`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Five rows by six columns",
  "args": {
    "available": "none",
    "brand": false,
    "byColumn": false,
    "columns": 6,
    "label": "",
    "labels": false,
    "locked": false,
    "mini": false,
    "round": false,
    "rows": 5,
    "scrim": "",
    "spaced": false,
    "cellName": "Assign slot",
    "innerHTML": "<cf-cell-grid-cell row=\\"2\\" column=\\"2\\" emphasis></cf-cell-grid-cell>\\n<cf-cell-grid-cell row=\\"2\\" column=\\"3\\" emphasis></cf-cell-grid-cell>\\n<cf-cell-grid-cell row=\\"3\\" column=\\"3\\" current></cf-cell-grid-cell>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-cell-grid"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Round brand cells by column, with labels",
  "args": {
    "available": "columns",
    "brand": true,
    "byColumn": true,
    "columns": 7,
    "label": "",
    "labels": true,
    "locked": false,
    "mini": false,
    "round": true,
    "rows": 6,
    "scrim": "",
    "spaced": false,
    "cellName": "Assign slot",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-cell-grid"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Spaced, locked, with a notice over it",
  "args": {
    "available": "cells",
    "brand": false,
    "byColumn": false,
    "columns": 3,
    "label": "",
    "labels": false,
    "locked": true,
    "mini": false,
    "round": false,
    "rows": 3,
    "scrim": "Paused for maintenance until 6:00 p.m. UTC",
    "spaced": true,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-cell-grid"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var se=t({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ce,default:()=>v}),v,y,b,x,ce;function le(){return(le=e((()=>{n(),v={render:r,title:`Components/Layout primitives/Cluster`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A cluster places its children in a row that wraps onto more lines when it runs out of width.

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

- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs), [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).`,components:{},events:[]}}},y={name:`Eight items that wrap`,args:{innerHTML:`<div class="cf-cluster">
  <cf-card variant="subtle">Virtual machines</cf-card>
  <cf-card variant="subtle">Data warehouse</cf-card>
  <cf-card variant="subtle">Object storage</cf-card>
  <cf-card variant="subtle">Relational database</cf-card>
  <cf-card variant="subtle">Message queue</cf-card>
  <cf-card variant="subtle">Pipelines</cf-card>
  <cf-card variant="subtle">Secrets</cf-card>
  <cf-card variant="subtle">Name service</cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},b={name:`Two items spread apart`,args:{innerHTML:`<div class="cf-cluster cf-cluster--between">
  <cf-card variant="subtle">Virtual machines</cf-card>
  <cf-card variant="subtle">Data warehouse</cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},x={name:`Three items at the end, tight`,args:{innerHTML:`<div class="cf-cluster cf-cluster--tight cf-cluster--end">
  <cf-card variant="subtle">Virtual machines</cf-card>
  <cf-card variant="subtle">Data warehouse</cf-card>
  <cf-card variant="subtle">Object storage</cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ce=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}}})))()}var ue=t({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>et,default:()=>de}),de,S,C,w,et;function T(){return(T=e((()=>{n(),de={render:r,title:`Components/Layout primitives/Container`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A container limits content to the maximum content width, centers it, and keeps the page margin at its sides. The margin steps at 480 and 800 pixels, as that of the header, the shell and the footer does, so their edges line up. An element cannot ask for its own size in a container query, so each step is a length that goes from far below the margin to far above it within one pixel of the width around the container.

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

- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs), [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).`,components:{},events:[]}}},S={name:`Container with side padding`,args:{innerHTML:`<div class="cf-container">
  <cf-card variant="subtle">
    <p>Content inside the container stops at the maximum content width.</p>
  </cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C={name:`Flush container, no side padding`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <cf-card variant="subtle">
    <p>Content inside the container stops at the maximum content width.</p>
  </cf-card>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},w={name:`Container holding a stack`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack">
    <h2 class="cf-section-heading">Requirements</h2>
    <p class="cf-body-text">
      Each workload meets these requirements before it moves to production.
    </p>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},et=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}})))()}var tt=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,title:`Components/Layout primitives/Form layout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},columns:{control:`number`,name:`columns`,description:`The number of columns, from 1 to 12.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},wrapBelow:{control:`text`,name:`wrapBelow`,description:`The width of the form, as a CSS length, under which fields start to move down.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"35rem"`}}},"cf-form-layout slot ":{name:`default`,description:"The fields. Each is one element between the tags, with `data-columns` from 2 to 12 when it takes more than one column.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A form layout places the fields of a form in columns. `columns` says how many the form has, and `data-columns` on a field says how many of them the field takes: 1 when it says nothing. With less room, a field that no longer fits starts the next line, and the fields of a line share its width. The order never changes. A field that does not fit in the rest of a line leaves the rest empty, and no later field moves up into it, so the eye and the Tab key go the same way.\n\n`<cf-form-layout>`"}},confection:{guidance:`## When to use

- A form on a wide page has short fields that belong together, such as a city and a postal code, or a first and a last name.
- Fields of different widths line up in one set of columns, such as a card number beside its expiry date.

## When not to use

- A form with one field on each line: that is the usual form, and [\`form-page\`](?path=/docs/components-page-form-page--docs) gives it. People finish it faster than a form in columns.
- A postal address in the United States: use [\`address-entry\`](?path=/docs/components-inputs-address-entry--docs), which has this layout in it.
- Cards or figures in columns: use [\`grid\`](?path=/docs/components-layout-primitives-grid--docs).
- Two fields that are one answer, such as a start and an end: use the \`row\` slot of [\`fieldset\`](?path=/docs/components-inputs-fieldset--docs).

## Content rules

1. Fields on one line belong together. Never put two unrelated questions side by side to save space.
2. The width of a field says how long its answer is: a postal code takes fewer columns than a street.
3. Put the fields in the order in which people answer them. The layout never changes that order.
4. Keep labels short enough for one line in the columns they have.

## Accessibility

- 1.3.2 Meaningful sequence and 2.4.3 Focus order: the fields are drawn in the order in which they stand in the page. No field moves up into space that an earlier one left empty.
- 1.4.10 Reflow: in a narrow window, and at 400 percent zoom, the fields go one under the other. Nothing scrolls to the side.
- 1.3.1 Info and relationships: the layout adds no role. A group of fields with one question needs a \`fieldset\`.
- ARIA pattern: none.

## Related items

- [\`form-page\`](?path=/docs/components-page-form-page--docs): the page around a form.
- [\`fieldset\`](?path=/docs/components-inputs-fieldset--docs): a legend for fields that answer one question.
- [\`address-entry\`](?path=/docs/components-inputs-address-entry--docs): an address with this layout.
- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs): equal columns for content that is no form.`,components:{"cf-form-layout":{attributes:{columns:`columns`,wrapBelow:`wrap-below`},defaults:{columns:2,wrapBelow:`35rem`}}},events:[]}}},D={name:`Two columns, with fields that take both`,args:{columns:2,wrapBelow:`35rem`,innerHTML:`<cf-text-input label="First name" autocomplete="given-name"></cf-text-input>
<cf-text-input label="Last name" autocomplete="family-name"></cf-text-input>
<cf-text-input data-columns="2" label="Email" type="email" autocomplete="email"></cf-text-input>
<cf-textarea data-columns="2" label="Message"></cf-textarea>`},parameters:{confection:{tag:`cf-form-layout`}}},O={name:`Six columns, with fields of different widths`,args:{columns:6,wrapBelow:`35rem`,innerHTML:`<cf-text-input data-columns="4" label="Name on the card" autocomplete="cc-name"></cf-text-input>
<cf-text-input data-columns="2" label="Postal code" autocomplete="postal-code"></cf-text-input>
<cf-text-input
  data-columns="3"
  label="Card number"
  inputmode="numeric"
  autocomplete="cc-number"
></cf-text-input>
<cf-text-input
  data-columns="2"
  label="Expires"
  hint="Month and year"
  autocomplete="cc-exp"
></cf-text-input>
<cf-text-input label="CVC" inputmode="numeric" autocomplete="cc-csc"></cf-text-input>`},parameters:{confection:{tag:`cf-form-layout`}}},k={name:`A field that does not fit starts the next line, and the order stays`,args:{columns:3,wrapBelow:`28rem`,innerHTML:`<cf-text-input label="1. City"></cf-text-input>
<cf-text-input label="2. Region"></cf-text-input>
<cf-text-input data-columns="2" label="3. Contact, two columns wide"></cf-text-input>
<cf-text-input label="4. Extension"></cf-text-input>`},parameters:{confection:{tag:`cf-form-layout`}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Two columns, with fields that take both",
  "args": {
    "columns": 2,
    "wrapBelow": "35rem",
    "innerHTML": "<cf-text-input label=\\"First name\\" autocomplete=\\"given-name\\"></cf-text-input>\\n<cf-text-input label=\\"Last name\\" autocomplete=\\"family-name\\"></cf-text-input>\\n<cf-text-input data-columns=\\"2\\" label=\\"Email\\" type=\\"email\\" autocomplete=\\"email\\"></cf-text-input>\\n<cf-textarea data-columns=\\"2\\" label=\\"Message\\"></cf-textarea>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form-layout"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Six columns, with fields of different widths",
  "args": {
    "columns": 6,
    "wrapBelow": "35rem",
    "innerHTML": "<cf-text-input data-columns=\\"4\\" label=\\"Name on the card\\" autocomplete=\\"cc-name\\"></cf-text-input>\\n<cf-text-input data-columns=\\"2\\" label=\\"Postal code\\" autocomplete=\\"postal-code\\"></cf-text-input>\\n<cf-text-input\\n  data-columns=\\"3\\"\\n  label=\\"Card number\\"\\n  inputmode=\\"numeric\\"\\n  autocomplete=\\"cc-number\\"\\n></cf-text-input>\\n<cf-text-input\\n  data-columns=\\"2\\"\\n  label=\\"Expires\\"\\n  hint=\\"Month and year\\"\\n  autocomplete=\\"cc-exp\\"\\n></cf-text-input>\\n<cf-text-input label=\\"CVC\\" inputmode=\\"numeric\\" autocomplete=\\"cc-csc\\"></cf-text-input>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form-layout"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "A field that does not fit starts the next line, and the order stays",
  "args": {
    "columns": 3,
    "wrapBelow": "28rem",
    "innerHTML": "<cf-text-input label=\\"1. City\\"></cf-text-input>\\n<cf-text-input label=\\"2. Region\\"></cf-text-input>\\n<cf-text-input data-columns=\\"2\\" label=\\"3. Contact, two columns wide\\"></cf-text-input>\\n<cf-text-input label=\\"4. Extension\\"></cf-text-input>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-form-layout"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var nt=t({Sample1:()=>N,Sample2:()=>P,Sample3:()=>F,__namedExportsOrder:()=>I,default:()=>M}),M,N,P,F,I;function L(){return(L=e((()=>{n(),M={render:r,title:`Components/Layout primitives/Grid`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A grid places its children in equal columns, and reduces the number of columns as its container narrows.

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

- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs), [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs), [\`container\`](?path=/docs/components-layout-primitives-container--docs), [\`card\`](?path=/docs/components-cards-card--docs).`,components:{},events:[]}}},N={name:`Three columns`,args:{innerHTML:`<div class="cf-container cf-container--flush">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},P={name:`Two columns, loose gap`,args:{innerHTML:`<div class="cf-container cf-container--flush">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},F={name:`Four columns, tight gap`,args:{innerHTML:`<div class="cf-container cf-container--flush">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},I=[`Sample1`,`Sample2`,`Sample3`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}}})))()}var rt=t({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>it,default:()=>R}),R,z,B,V,it;function H(){return(H=e((()=>{n(),R={render:r,title:`Components/Layout primitives/Masonry`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},columnWidth:{control:`select`,options:[`sm`,`md`,`lg`],name:`columnWidth`,description:`The least width of a column: sm (200 px), md (280 px), or lg (384 px). As many columns as fit are used.`,table:{category:`Settings`,type:{summary:`'sm' | 'md' | 'lg'`},defaultValue:{summary:`"md"`}}},gap:{control:`select`,options:[`tight`,`default`,`loose`],name:`gap`,description:`The space between the items: tight, default, or loose.`,table:{category:`Settings`,type:{summary:`'tight' | 'default' | 'loose'`},defaultValue:{summary:`"default"`}}},"cf-masonry slot ":{name:`default`,description:`The items, one element for each.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`Columns of equal width whose items keep their own height, with the same gap everywhere. Each item goes in the column that is the shortest so far, so items are read, and reached with Tab, in the order of the page. The number of columns follows the width of the element.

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
- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs), [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs).`,components:{"cf-masonry":{attributes:{columnWidth:`column-width`,gap:`gap`},defaults:{columnWidth:`md`,gap:`default`}}},events:[]}}},z={name:`News cards`,args:{columnWidth:`md`,gap:`default`,innerHTML:`<article class="cf-card cf-card--subtle">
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
</article>`},parameters:{confection:{tag:`cf-masonry`}}},B={name:`Quotes in narrow columns, tight gap`,args:{columnWidth:`sm`,gap:`tight`,innerHTML:`<blockquote class="cf-card">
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
</blockquote>`},parameters:{confection:{tag:`cf-masonry`}}},V={name:`Wide columns, loose gap`,args:{columnWidth:`lg`,gap:`loose`,innerHTML:`<article class="cf-card cf-card--subtle">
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
</article>`},parameters:{confection:{tag:`cf-masonry`}}},it=[`Sample1`,`Sample2`,`Sample3`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}}})))()}var at=t({Sample1:()=>U,Sample2:()=>W,Sample3:()=>G,__namedExportsOrder:()=>st,default:()=>ot}),ot,U,W,G,st;function ct(){return(ct=e((()=>{n(),ot={render:r,title:`Components/Layout primitives/Scroll wrapper`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},framed:{control:`boolean`,name:`framed`,description:`Draws a border and a surface around the scrolling region.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},hiddenLabel:{control:`text`,name:`hiddenLabel`,description:`The accessible name of the scrolling region when it has no visible label.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-scroll-wrapper slot ":{name:`default`,description:`The content that scrolls: a table, a chart, or a code sample.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A scroll wrapper lets content that is wider than the page, such as a table or a code sample, scroll sideways inside its own region, so the page does not scroll sideways. The content is what is between the tags. The region has a name: the visible `label`, or the `hidden-label` when there is no visible one. Edge shadows show where more content lies past an edge.\n\n`<cf-scroll-wrapper>`"}},confection:{guidance:`## When to use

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
- [\`stack\`](?path=/docs/components-layout-primitives-stack--docs): spaces the wrapper from other blocks.`,components:{"cf-scroll-wrapper":{attributes:{framed:`framed`,hiddenLabel:`hidden-label`,label:`label`},defaults:{framed:!1,hiddenLabel:``,label:``}}},events:[]}}},U={name:`Framed chart that scrolls`,args:{innerHTML:`<div style="max-inline-size: 40rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W={name:`Plain chart that scrolls`,args:{innerHTML:`<div style="max-inline-size: 40rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},G={name:`Nothing to scroll`,args:{innerHTML:`<div style="max-inline-size: 40rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},st=[`Sample1`,`Sample2`,`Sample3`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}}})))()}var lt=t({Sample1:()=>K,Sample2:()=>q,Sample3:()=>J,__namedExportsOrder:()=>Y,default:()=>ut}),ut,K,q,J,Y;function dt(){return(dt=e((()=>{n(),ut={render:r,title:`Components/Layout primitives/Stack`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A stack places its children in one column with an equal gap between each child.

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

- [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs), [\`grid\`](?path=/docs/components-layout-primitives-grid--docs), [\`container\`](?path=/docs/components-layout-primitives-container--docs).`,components:{},events:[]}}},K={name:`Default gap`,args:{innerHTML:`<div class="cf-stack">
  <div class="cf-card cf-card--subtle">
    <p>Child 1</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 2</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 3</p>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},q={name:`Tight gap`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},J={name:`Section gap`,args:{innerHTML:`<div class="cf-stack cf-stack--section">
  <div class="cf-card cf-card--subtle">
    <p>Child 1</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 2</p>
  </div>
  <div class="cf-card cf-card--subtle">
    <p>Child 3</p>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y=[`Sample1`,`Sample2`,`Sample3`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}}})))()}var en=t({Sample1:()=>X,Sample2:()=>Z,Sample3:()=>Q,__namedExportsOrder:()=>nn,default:()=>tn}),tn,X,Z,Q,nn;function $(){return($=e((()=>{n(),tn={render:r,title:`Components/Layout primitives/Text columns`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`Text columns run a text from one column to the next, as a newspaper does, with fewer columns when there is less room.

\`.cf-text-columns\``}},confection:{guidance:`## When to use

- Text of many short parts that a reader scans, such as a newsletter, a list of changes or a glossary, on a page or on paper.
- A wide area of text whose lines are too long to read well in one column.

## When not to use

- Cards or panels side by side: use [\`grid\`](?path=/docs/components-layout-primitives-grid--docs), which starts each one at the same height.
- Images of different heights: use [\`masonry\`](?path=/docs/components-layout-primitives-masonry--docs).
- A long text on a screen that is taller than the window: the reader has to scroll up for the next column. Use one column in a [\`container\`](?path=/docs/components-layout-primitives-container--docs).

## Content rules

1. Use 2 columns on a sheet of paper and at most 3 on a wide page. A narrow area gets fewer columns by itself.
2. Put each part in an \`article\` or a [\`section\`](?path=/docs/components-content-section--docs) with its own heading.
3. Put the class \`cf-text-columns__across\` on a heading, a table or a figure that needs the whole width. The text before it ends above it.
4. Put the class \`cf-text-columns__whole\` on a block that must not continue in the next column, such as a card.
5. A table of more than 3 columns lies across.
6. Align the text at the start and leave the other edge uneven.

## Accessibility

- 1.3.2 Meaningful sequence: the source has the order of reading: down the first column, then the next.
- 1.4.10 Reflow: the text is in 1 column at 320 CSS pixels.
- 1.4.12 Text spacing: the columns grow with the text and clip nothing.
- ARIA pattern: none.

## Related items

- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs), [\`masonry\`](?path=/docs/components-layout-primitives-masonry--docs): children in columns that each start at the top.
- [\`container\`](?path=/docs/components-layout-primitives-container--docs): one column with a width that is good to read.
- [\`document-page\`](?path=/docs/components-document-document-page--docs): the sheet of a printed document. The example "Newsletter" shows both together.`,components:{},events:[]}}},X={name:`Articles in two columns`,args:{innerHTML:`<div class="cf-text-columns">
  <article>
    <h3 class="cf-heading cf-heading--title-md">
      Project portal opens November 16
    </h3>
    <p>
      Staff request projects, track approvals, and see monthly cost in one
      place.
    </p>
    <p>Each department names 2 portal administrators by November 13, 2026.</p>
  </article>
  <article>
    <h3 class="cf-heading cf-heading--title-md">
      Project IDs follow a new standard
    </h3>
    <p>
      Every new project ID has the form department-workload-environment, such as
      parks-portal-prod.
    </p>
    <p>Existing projects keep their IDs.</p>
  </article>
  <article>
    <h3 class="cf-heading cf-heading--title-md">
      Virtual machine discount ends November 30
    </h3>
    <p>
      A commitment of 12 months at $18,500 per month saves about $61,000 over
      the year.
    </p>
  </article>
  <article>
    <h3 class="cf-heading cf-heading--title-md">Critical findings fell to 3</h3>
    <p>
      Open Critical findings fell from 5 to 3 in October 2026. One of them is
      past its target of 7 days.
    </p>
  </article>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Z={name:`Up to three columns, with a line between them`,args:{innerHTML:`<div class="cf-text-columns cf-text-columns--three cf-text-columns--ruled">
  <article>
    <h3 class="cf-heading cf-heading--title-md">
      Project IDs follow a new standard
    </h3>
    <p>
      Every new project ID has the form department-workload-environment, such as
      parks-portal-prod.
    </p>
    <p>Existing projects keep their IDs.</p>
  </article>
  <article>
    <h3 class="cf-heading cf-heading--title-md">
      Project portal opens November 16
    </h3>
    <p>
      Staff request projects, track approvals, and see monthly cost in one
      place.
    </p>
    <p>Each department names 2 portal administrators by November 13, 2026.</p>
  </article>
  <article>
    <h3 class="cf-heading cf-heading--title-md">Critical findings fell to 3</h3>
    <p>
      Open Critical findings fell from 5 to 3 in October 2026. One of them is
      past its target of 7 days.
    </p>
  </article>
  <article>
    <h3 class="cf-heading cf-heading--title-md">
      Virtual machine discount ends November 30
    </h3>
    <p>
      A commitment of 12 months at $18,500 per month saves about $61,000 over
      the year.
    </p>
  </article>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Q={name:`A heading across the columns, and a card that stays whole`,args:{innerHTML:`<div class="cf-text-columns">
  <h2 class="cf-heading cf-text-columns__across">
    Platform update, November 2026
  </h2>
  <article>
    <h3 class="cf-heading cf-heading--title-md">
      Project portal opens November 16
    </h3>
    <p>
      Staff request projects, track approvals, and see monthly cost in one
      place.
    </p>
    <p>Each department names 2 portal administrators by November 13, 2026.</p>
  </article>
  <article>
    <h3 class="cf-heading cf-heading--title-md">
      Virtual machine discount ends November 30
    </h3>
    <p>
      A commitment of 12 months at $18,500 per month saves about $61,000 over
      the year.
    </p>
  </article>
  <cf-card class="cf-text-columns__whole" heading="Office hours">
    The platform team answers questions on November 9, 2026 at 10:00 UTC.
  </cf-card>
  <article>
    <h3 class="cf-heading cf-heading--title-md">Critical findings fell to 3</h3>
    <p>
      Open Critical findings fell from 5 to 3 in October 2026. One of them is
      past its target of 7 days.
    </p>
  </article>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},nn=[`Sample1`,`Sample2`,`Sample3`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Articles in two columns",
  "args": {
    "innerHTML": "<div class=\\"cf-text-columns\\">\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">\\n      Project portal opens November 16\\n    </h3>\\n    <p>\\n      Staff request projects, track approvals, and see monthly cost in one\\n      place.\\n    </p>\\n    <p>Each department names 2 portal administrators by November 13, 2026.</p>\\n  </article>\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">\\n      Project IDs follow a new standard\\n    </h3>\\n    <p>\\n      Every new project ID has the form department-workload-environment, such as\\n      parks-portal-prod.\\n    </p>\\n    <p>Existing projects keep their IDs.</p>\\n  </article>\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">\\n      Virtual machine discount ends November 30\\n    </h3>\\n    <p>\\n      A commitment of 12 months at $18,500 per month saves about $61,000 over\\n      the year.\\n    </p>\\n  </article>\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">Critical findings fell to 3</h3>\\n    <p>\\n      Open Critical findings fell from 5 to 3 in October 2026. One of them is\\n      past its target of 7 days.\\n    </p>\\n  </article>\\n</div>"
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
  "name": "Up to three columns, with a line between them",
  "args": {
    "innerHTML": "<div class=\\"cf-text-columns cf-text-columns--three cf-text-columns--ruled\\">\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">\\n      Project IDs follow a new standard\\n    </h3>\\n    <p>\\n      Every new project ID has the form department-workload-environment, such as\\n      parks-portal-prod.\\n    </p>\\n    <p>Existing projects keep their IDs.</p>\\n  </article>\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">\\n      Project portal opens November 16\\n    </h3>\\n    <p>\\n      Staff request projects, track approvals, and see monthly cost in one\\n      place.\\n    </p>\\n    <p>Each department names 2 portal administrators by November 13, 2026.</p>\\n  </article>\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">Critical findings fell to 3</h3>\\n    <p>\\n      Open Critical findings fell from 5 to 3 in October 2026. One of them is\\n      past its target of 7 days.\\n    </p>\\n  </article>\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">\\n      Virtual machine discount ends November 30\\n    </h3>\\n    <p>\\n      A commitment of 12 months at $18,500 per month saves about $61,000 over\\n      the year.\\n    </p>\\n  </article>\\n</div>"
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
  "name": "A heading across the columns, and a card that stays whole",
  "args": {
    "innerHTML": "<div class=\\"cf-text-columns\\">\\n  <h2 class=\\"cf-heading cf-text-columns__across\\">\\n    Platform update, November 2026\\n  </h2>\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">\\n      Project portal opens November 16\\n    </h3>\\n    <p>\\n      Staff request projects, track approvals, and see monthly cost in one\\n      place.\\n    </p>\\n    <p>Each department names 2 portal administrators by November 13, 2026.</p>\\n  </article>\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">\\n      Virtual machine discount ends November 30\\n    </h3>\\n    <p>\\n      A commitment of 12 months at $18,500 per month saves about $61,000 over\\n      the year.\\n    </p>\\n  </article>\\n  <cf-card class=\\"cf-text-columns__whole\\" heading=\\"Office hours\\">\\n    The platform team answers questions on November 9, 2026 at 10:00 UTC.\\n  </cf-card>\\n  <article>\\n    <h3 class=\\"cf-heading cf-heading--title-md\\">Critical findings fell to 3</h3>\\n    <p>\\n      Open Critical findings fell from 5 to 3 in October 2026. One of them is\\n      past its target of 7 days.\\n    </p>\\n  </article>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Q.parameters?.docs?.source}}}})))()}export{ee as aspect_ratio_stories_exports,ne as carousel_stories_exports,ae as cell_grid_stories_exports,se as cluster_stories_exports,ue as container_stories_exports,tt as form_layout_stories_exports,nt as grid_stories_exports,c as init_aspect_ratio_stories,ie as init_carousel_stories,_ as init_cell_grid_stories,le as init_cluster_stories,T as init_container_stories,j as init_form_layout_stories,L as init_grid_stories,H as init_masonry_stories,ct as init_scroll_wrapper_stories,dt as init_stack_stories,$ as init_text_columns_stories,rt as masonry_stories_exports,at as scroll_wrapper_stories_exports,lt as stack_stories_exports,en as text_columns_stories_exports};