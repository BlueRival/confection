import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_FRFFSHHU as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,title:`Components/Frameworks/Cell grid`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},available:{control:`select`,options:[`none`,`cells`,`columns`],name:`available`,description:`Which parts can be chosen: none, cells, or columns.`,table:{category:`Settings`,type:{summary:`'none' | 'cells' | 'columns'`},defaultValue:{summary:`"none"`}}},brand:{control:`boolean`,name:`brand`,description:`Draws the grid on the brand surface.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},byColumn:{control:`boolean`,name:`byColumn`,description:`Draws columns in place of rows, and numbers the cells down the columns.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},cellName:{control:`text`,name:`cellName`,description:'The word before the number in the accessible name of a cell. Without it, the text `cell` of the language of the page: "Cell" in English.',table:{category:`Settings`,type:{summary:`string`}}},columnName:{control:`text`,name:`columnName`,description:'The word before the number in the accessible name of a column. Without it, the text `column` of the language of the page: "Column" in English.',table:{category:`Settings`,type:{summary:`string`}}},columns:{control:`number`,name:`columns`,description:`How many columns of cells the grid has.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},label:{control:`text`,name:`label`,description:`The accessible name of the grid as an image. Used with the small form only.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},labels:{control:`boolean`,name:`labels`,description:`Shows the numbers of the columns under the grid.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},locked:{control:`boolean`,name:`locked`,description:`Fades the grid and turns its cells and columns off.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},mini:{control:`boolean`,name:`mini`,description:`Draws a small grid that sits in a line of text.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},round:{control:`boolean`,name:`round`,description:`Draws the cells as circles.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},rows:{control:`number`,name:`rows`,description:`How many rows of cells the grid has.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},scrim:{control:`text`,name:`scrim`,description:`A message over the dimmed grid, shown while the grid cannot be used.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},spaced:{control:`boolean`,name:`spaced`,description:`Puts more space between the cells.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-cell-grid slot ":{name:`default`,description:"The cells that differ from an empty cell: `cf-cell-grid-cell` elements.",control:!1,table:{category:`Slots`}},"cf-cell-grid slot overlay":{name:`overlay`,description:"A layer over the cells for lines and marks, drawn on the same rows and columns as the cells. Place a child with the `grid-row` and `grid-column` styles.",control:!1,table:{category:`Slots`}},"cf-cell-grid-cell column":{control:!1,name:`column`,description:`The column of the cell, counted from 1.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`number`}}},"cf-cell-grid-cell current":{control:!1,name:`current`,description:`Marks the cell as the current one.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-cell-grid-cell emphasis":{control:!1,name:`emphasis`,description:`Marks the cell with a brand border and background.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-cell-grid-cell label":{control:!1,name:`label`,description:`An accessible name that makes the cell an image.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`string`}}},"cf-cell-grid-cell number":{control:!1,name:`number`,description:`The place of the cell, counted from 1 along the rows, in place of a row and a column.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`number`}}},"cf-cell-grid-cell participant":{control:!1,name:`participant`,description:`Which of 2 participants owns the cell: 1 or 2.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`number`}}},"cf-cell-grid-cell row":{control:!1,name:`row`,description:`The row of the cell, counted from 1.`,table:{category:`Settings of cf-cell-grid-cell`,type:{summary:`number`}}},"cf-cell-grid-cell slot ":{name:`default`,description:"What the cell holds: a letter, or a marker. A cell with a `label` is an image to assistive technology, so what it holds is hidden from it.",control:!1,table:{category:`Slots of cf-cell-grid-cell`}}},parameters:{docs:{description:{component:"A cell grid is a plot of square cells in rows or columns, such as a map of the slots of a resource. The `rows` and `columns` attributes set its size, and the element draws every cell. A cell that needs a name, a state, or content is a `cf-cell-grid-cell` between the tags, placed by `row` and `column` (each counted from 1, and 1 when left out) or by `number`. The `available` attribute makes the empty cells, or the columns, buttons. Never set a width on the grid: limit it with a layout primitive.\n\n`<cf-cell-grid>` `<cf-cell-grid-cell>`"}},confection:{guidance:'## When to use\n\n- Build a component of your own that shows places in rows and columns, such as a slot map, a floor plan, or a tile picker. This item is a framework: it gives the structure, the states, and the token use, and the application adds the content, the meaning of a cell, and its own motion.\n- Show a small position inside text or a table, with the `mini` variant.\n\n## When not to use\n\n- Tabular data with headers that a reader sorts or compares: use [`data-table`](?path=/docs/components-data-display-data-table--docs).\n- Cards or figures that vary in size: use [`grid`](?path=/docs/components-layout-primitives-grid--docs).\n- A calendar or a date choice: use [`date-picker`](?path=/docs/components-inputs-date-picker--docs).\n- A chart of values in cells: use [`matrix-grid`](?path=/docs/components-data-visualization-matrix-grid--docs).\n\n## Content rules\n\n1. A cell holds one short piece of content: a number, a letter, or a mark.\n2. Every `button` cell and every `button` column has an accessible name that states its place and action, such as "Assign slot 7". The `cell-name` attribute is the text before the number of an empty `button` cell, and the `column-name` attribute is the text before the number of a `button` column.\n3. Labels under columns are short numbers or letters.\n4. A message in the scrim overlay is one sentence that states why the grid cannot be used and when it will be.\n\n## Accessibility\n\n- 1.4.1 Use of color: color never carries the meaning alone. The current and emphasis states add a thick border, and the content of a cell states its fact in text. A cell that holds only a mark has a name that states the fact.\n- 1.4.11 Non-text contrast: the current and emphasis borders and the focus ring meet 3:1 on their backgrounds.\n- 1.4.3 Contrast (minimum): cell text meets 4.5:1 on the cell background in both modes.\n- 2.1.1 Keyboard: every `button` cell and column is reachable and works by keyboard.\n- 2.4.7 Focus visible: an enabled `button` cell shows the system focus ring.\n- 2.5.8 Target size (minimum): a `button` cell is at least [`size.target.min`](?path=/story/tokens-sizes--all) wide.\n- 4.1.2 Name, role, value: a `button` has a name, `aria-current` marks the current cell, and `aria-disabled` marks a locked grid.\n- ARIA pattern: none for the grid. The application adds `role="grid"` and arrow-key movement only when it builds that behavior.\n\n## Related items\n\n- [`grid`](?path=/docs/components-layout-primitives-grid--docs): equal columns of content that collapse on narrow widths.\n- [`marker`](?path=/docs/components-frameworks-marker--docs): a disc, square, or letter that an application places in a cell.\n- [`matrix-grid`](?path=/docs/components-data-visualization-matrix-grid--docs): values shown in cells as a chart.',components:{"cf-cell-grid":{attributes:{available:`available`,brand:`brand`,byColumn:`by-column`,cellName:`cell-name`,columnName:`column-name`,columns:`columns`,label:`label`,labels:`labels`,locked:`locked`,mini:`mini`,round:`round`,rows:`rows`,scrim:`scrim`,spaced:`spaced`},defaults:{available:`none`,brand:!1,byColumn:!1,columns:1,label:``,labels:!1,locked:!1,mini:!1,round:!1,rows:1,scrim:``,spaced:!1}},"cf-cell-grid-cell":{attributes:{column:`column`,current:`current`,emphasis:`emphasis`,label:`label`,number:`number`,participant:`participant`,row:`row`},defaults:{current:!1,emphasis:!1}}},events:[]}}},o={name:`Five rows by six columns`,args:{available:`none`,brand:!1,byColumn:!1,columns:6,label:``,labels:!1,locked:!1,mini:!1,round:!1,rows:5,scrim:``,spaced:!1,cellName:`Assign slot`,innerHTML:`<cf-cell-grid-cell row="2" column="2" emphasis></cf-cell-grid-cell>
<cf-cell-grid-cell row="2" column="3" emphasis></cf-cell-grid-cell>
<cf-cell-grid-cell row="3" column="3" current></cf-cell-grid-cell>`},parameters:{confection:{tag:`cf-cell-grid`}}},s={name:`Round brand cells by column, with labels`,args:{available:`columns`,brand:!0,byColumn:!0,columns:7,label:``,labels:!0,locked:!1,mini:!1,round:!0,rows:6,scrim:``,spaced:!1,cellName:`Assign slot`,innerHTML:``},parameters:{confection:{tag:`cf-cell-grid`}}},c={name:`Spaced, locked, with a notice over it`,args:{available:`cells`,brand:!1,byColumn:!1,columns:3,label:``,labels:!1,locked:!0,mini:!1,round:!1,rows:3,scrim:`Paused for maintenance until 6:00 p.m. UTC`,spaced:!0,innerHTML:``},parameters:{confection:{tag:`cf-cell-grid`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,title:`Components/Frameworks/Marker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A marker is a disc, a square, or a letter in one participant's color that shows whose a place is.

\`.cf-marker\``}},confection:{guidance:'## When to use\n\n- Build a component of your own that shows who holds a place, such as the owner of a slot or a place on a floor plan. This item is a framework: it gives the shapes, the states, and the token use, and the application adds its own colors, motion, and behavior.\n- Name a participant inline in a legend or a sentence, with the `inline` variant.\n- Mark a place in a [`cell-grid`](?path=/docs/components-frameworks-cell-grid--docs).\n\n## When not to use\n\n- A series in a chart legend: use [`legend`](?path=/docs/components-data-display-legend--docs).\n- A count or a status on an item: use [`badge`](?path=/docs/components-status-badge--docs) or [`status-indicator`](?path=/docs/components-feedback-status-indicator--docs).\n- A person\'s picture or initials: use [`avatar`](?path=/docs/components-media-avatar--docs).\n- A short label that names a category: use [`tag`](?path=/docs/components-status-tag--docs).\n\n## Content rules\n\n1. A `glyph` marker holds one letter or symbol.\n2. A marker that is the only carrier of a fact has an accessible name that states the fact, such as "Reserved by Acme Retail".\n3. A legend line names the participant in text next to the marker.\n\n## Accessibility\n\n- 1.4.1 Use of color: color never carries the meaning alone. A marker that is the only carrier of a fact has `role="img"` and an `aria-label`. A marker inside a named cell has `aria-hidden="true"`, and the cell\'s name states the fact. A legend names each participant in text.\n- 1.4.11 Non-text contrast: the categorical colors meet 3:1 on the page background in both modes. An application that sets its own color checks this.\n- 4.1.2 Name, role, value: `aria-current` marks the current marker.\n- 2.3.3 Animation from interactions: `entering` has no motion under `prefers-reduced-motion: reduce`.\n- ARIA pattern: none. A marker used as an image has `role="img"`.\n\n## Related items\n\n- [`cell-grid`](?path=/docs/components-frameworks-cell-grid--docs): the grid of cells that a marker is placed in.\n- [`legend`](?path=/docs/components-data-display-legend--docs): a chart legend, with swatches for chart series.\n- [`badge`](?path=/docs/components-status-badge--docs): a count or a status on an item.',components:{},events:[]}}},p={name:`Discs for four participants`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
  <cf-cell-grid rows="1" columns="4">
    <cf-cell-grid-cell column="1">
      <span
        class="cf-marker cf-marker--participant-1"
        role="img"
        aria-label="Participant 1"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="2">
      <span
        class="cf-marker cf-marker--participant-2"
        role="img"
        aria-label="Participant 2"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="3">
      <span
        class="cf-marker cf-marker--participant-3"
        role="img"
        aria-label="Participant 3"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="4">
      <span
        class="cf-marker cf-marker--participant-4"
        role="img"
        aria-label="Participant 4"
      ></span>
    </cf-cell-grid-cell>
  </cf-cell-grid>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m={name:`Squares and letters`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
  <cf-cell-grid rows="1" columns="4">
    <cf-cell-grid-cell column="1">
      <span
        class="cf-marker cf-marker--square cf-marker--participant-1"
        role="img"
        aria-label="Participant 1"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="2">
      <span
        class="cf-marker cf-marker--square cf-marker--participant-2"
        role="img"
        aria-label="Participant 2"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="3">
      <span
        class="cf-marker cf-marker--glyph cf-marker--participant-3"
        role="img"
        aria-label="Participant 3"
      >
        A
      </span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="4">
      <span
        class="cf-marker cf-marker--glyph cf-marker--participant-4"
        role="img"
        aria-label="Participant 4"
      >
        B
      </span>
    </cf-cell-grid-cell>
  </cf-cell-grid>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},h={name:`Outlined, ring, dashed, and preview`,args:{innerHTML:`<div class="cf-grid cf-grid--cols-2">
  <cf-cell-grid rows="1" columns="4">
    <cf-cell-grid-cell column="1">
      <span
        class="cf-marker cf-marker--outlined cf-marker--participant-1"
        role="img"
        aria-label="Participant 1"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="2">
      <span
        class="cf-marker cf-marker--ring cf-marker--participant-2"
        role="img"
        aria-label="Participant 2"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="3">
      <span
        class="cf-marker cf-marker--ring cf-marker--dashed cf-marker--participant-3"
        role="img"
        aria-label="Participant 3"
      ></span>
    </cf-cell-grid-cell>
    <cf-cell-grid-cell column="4">
      <span
        class="cf-marker cf-marker--preview cf-marker--participant-4"
        role="img"
        aria-label="Participant 4"
      ></span>
    </cf-cell-grid-cell>
  </cf-cell-grid>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Discs for four participants",
  "args": {
    "innerHTML": "<div class=\\"cf-grid cf-grid--cols-2\\">\\n  <cf-cell-grid rows=\\"1\\" columns=\\"4\\">\\n    <cf-cell-grid-cell column=\\"1\\">\\n      <span\\n        class=\\"cf-marker cf-marker--participant-1\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 1\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"2\\">\\n      <span\\n        class=\\"cf-marker cf-marker--participant-2\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 2\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"3\\">\\n      <span\\n        class=\\"cf-marker cf-marker--participant-3\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 3\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"4\\">\\n      <span\\n        class=\\"cf-marker cf-marker--participant-4\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 4\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n  </cf-cell-grid>\\n</div>"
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
  "name": "Squares and letters",
  "args": {
    "innerHTML": "<div class=\\"cf-grid cf-grid--cols-2\\">\\n  <cf-cell-grid rows=\\"1\\" columns=\\"4\\">\\n    <cf-cell-grid-cell column=\\"1\\">\\n      <span\\n        class=\\"cf-marker cf-marker--square cf-marker--participant-1\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 1\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"2\\">\\n      <span\\n        class=\\"cf-marker cf-marker--square cf-marker--participant-2\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 2\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"3\\">\\n      <span\\n        class=\\"cf-marker cf-marker--glyph cf-marker--participant-3\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 3\\"\\n      >\\n        A\\n      </span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"4\\">\\n      <span\\n        class=\\"cf-marker cf-marker--glyph cf-marker--participant-4\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 4\\"\\n      >\\n        B\\n      </span>\\n    </cf-cell-grid-cell>\\n  </cf-cell-grid>\\n</div>"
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
  "name": "Outlined, ring, dashed, and preview",
  "args": {
    "innerHTML": "<div class=\\"cf-grid cf-grid--cols-2\\">\\n  <cf-cell-grid rows=\\"1\\" columns=\\"4\\">\\n    <cf-cell-grid-cell column=\\"1\\">\\n      <span\\n        class=\\"cf-marker cf-marker--outlined cf-marker--participant-1\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 1\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"2\\">\\n      <span\\n        class=\\"cf-marker cf-marker--ring cf-marker--participant-2\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 2\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"3\\">\\n      <span\\n        class=\\"cf-marker cf-marker--ring cf-marker--dashed cf-marker--participant-3\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 3\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n    <cf-cell-grid-cell column=\\"4\\">\\n      <span\\n        class=\\"cf-marker cf-marker--preview cf-marker--participant-4\\"\\n        role=\\"img\\"\\n        aria-label=\\"Participant 4\\"\\n      ></span>\\n    </cf-cell-grid-cell>\\n  </cf-cell-grid>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}export{i as cell_grid_stories_exports,u as init_cell_grid_stories,_ as init_marker_stories,d as marker_stories_exports};