import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-canvases-diagram-canvas`,title:`Components/Canvases/Diagram canvas: cf-diagram-canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`center`,`start`],name:`align`,description:`Where a node lies that several others follow: in the middle of them, or level with the first of them, which keeps the main path of a process straight.`,table:{category:`Settings`,type:{summary:`'center' | 'start'`},defaultValue:{summary:`"center"`}}},data:{control:`object`,name:`data`,description:"The diagram: its `nodes`, and the `links` between them by the ids of the nodes.",table:{category:`Settings`,type:{summary:`DiagramData`,detail:`export interface DiagramData {
  nodes: DiagramNode[];
  links?: DiagramLink[];
}`},defaultValue:{summary:`{"nodes":[]}`}}},direction:{control:`select`,options:[`across`,`down`],name:`direction`,description:`Which way the diagram runs: across the page, or down it, such as for an organization.`,table:{category:`Settings`,type:{summary:`'across' | 'down'`},defaultValue:{summary:`"across"`}}},label:{control:`text`,name:`label`,description:`What the diagram shows, in one sentence. A screen reader says it before the content.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},lanes:{control:`boolean`,name:`lanes`,description:`Makes each group a lane across the whole diagram, such as for the teams in a process. Every node lies in a group then.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-diagram-canvas slot <id>":{name:`<id>`,description:`What shows in the place of the node with that id, such as a card or a form.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A diagram canvas draws a diagram from data: a network, a system, a process, an organization. `data` holds the `nodes` and the `links` between them, in the order in which they are read. A node that holds `nodes` is a group with a frame. The canvas places everything by itself: a node that a link leads to comes after the node that the link comes from. To show something else in the place of a node, such as a card, put it in the canvas with `slot` set to the id of the node. It scrolls sideways where the diagram is wider than the page.\n\n`<cf-diagram-canvas>`"}},confection:{title:`Diagram canvas`,guidance:'## When to use\n\n- Show how things are joined: a network, a system, a process, an organization, a relation between companies.\n- Show who does what in a process, with `lanes`.\n\n## When not to use\n\n- The messages between systems in the order of time: use [`sequence-diagram`](?path=/docs/components-diagram-sequence-diagram--docs).\n- Steps in one row with no choice between them: use [`process-list`](?path=/docs/components-content-process-list--docs) or [`stepper`](?path=/docs/components-navigation-stepper--docs).\n- Amounts that flow from one thing to another: use `sankey-diagram`.\n- A list that opens and closes: use [`tree-view`](?path=/docs/components-data-display-tree-view--docs).\n\n## Content rules\n\n1. Write the nodes in the order in which they are read. The canvas places a node after the one that leads to it.\n2. The label says the main point in one sentence: "The office reaches the service network over a VPN with two tunnels".\n3. Show at most about 20 nodes. Split a larger diagram, or leave out what its label does not need.\n4. An organization runs down. A system and a process run across.\n5. For a process with one main path, set `align="start"` and write the main path first.\n6. With `lanes` every node lies in a group. Lanes are in the order in which the work first passes them.\n7. A diagram with more than one kind of shape, line or color has a `legend` with the symbols of the diagram.\n\n### The data\n\n`data` is one object, which a server can send as JSON. [`sequence-diagram`](?path=/docs/components-diagram-sequence-diagram--docs) takes the same format.\n\n| Field   | What it holds                                                                                                                                                                                                                   |\n| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |\n| `nodes` | The things. Each has a `label`, and an `id` when a link leads to it. The other fields are the settings of [`diagram-node`](?path=/docs/components-diagram-diagram-node--docs): `detail`, `shape`, [`icon`](?path=/docs/components-media-icon--docs), `src`, `color`, `emphasis`, [`status`](?path=/docs/components-data-display-status--docs), `statusText`, `badge` and `retired`. |\n| `links` | The lines, each with `from` and `to`, the ids of two nodes. The other fields are the settings of [`connector`](?path=/docs/components-diagram-connector--docs): `label`, `step`, `line`, `arrows`, `state`, `color`, `fromSide` and `toSide`.                                     |\n\n- A node with `nodes` of its own is a group. It takes `label`, `detail`, `border` and `color`, and a link can lead to it.\n- `row` and `column` put a node at a place of your own, counted from 1.\n- An element in the canvas with `slot="orders"` shows in the place of the node with the id `orders`, such as a card with a button.\n- A mistake in the data, such as a link to an id that no node has, is an error in the console that names the node or the link.\n\n## Accessibility\n\n- 1.1.1 Non-text content: the nodes are text, and each link is one sentence, such as "Shop to Orders". The label sums the diagram up.\n- 1.3.2 Meaningful sequence: a screen reader reads the nodes in their order in the data, not by its place in the drawing.\n- 1.4.10 Reflow: a diagram needs two dimensions, so it scrolls sideways in its own area and the page does not.\n- 2.1.1 Keyboard: the area takes the focus when it scrolls, so the arrow keys move it.\n- ARIA pattern: none.\n\n## Related items\n\n- [`diagram-node`](?path=/docs/components-diagram-diagram-node--docs), [`diagram-group`](?path=/docs/components-diagram-diagram-group--docs), [`connector`](?path=/docs/components-diagram-connector--docs): what a canvas draws, with every setting.\n- [`legend`](?path=/docs/components-data-display-legend--docs): explains the shapes, the lines and the colors.\n- [`drawing-title-block`](?path=/docs/components-diagram-drawing-title-block--docs): the project, the status and the date of a drawing.',components:{"cf-diagram-canvas":{attributes:{align:`align`,direction:`direction`,label:`label`,lanes:`lanes`},defaults:{align:`center`,data:{nodes:[]},direction:`across`,label:``,lanes:!1}}},events:[]}}},o={name:`A network with sites and links`,args:{align:`center`,data:{nodes:[{label:`Office, Denver`,border:`dashed`,nodes:[{id:`users`,label:`Staff`,detail:`10.10.0.0/16`,shape:`stack`,icon:`users`},{id:`router`,label:`Core router`,detail:`2 uplinks`,icon:`wifi`,color:1}]},{label:`Service network`,detail:`Region us-central`,border:`dashed`,nodes:[{id:`gateway`,label:`VPN gateway`,icon:`shield`,color:5,status:`success`,statusText:`Healthy`},{label:`Project: patient portal`,color:7,nodes:[{id:`app`,label:`Portal`,detail:`10.20.16.0/24`,icon:`server`},{id:`data`,label:`Records`,shape:`cylinder`}]}]}],links:[{from:`users`,to:`router`},{from:`router`,to:`gateway`,arrows:`both`,label:`VPN, 3 Gbps`},{from:`gateway`,to:`app`,arrows:`both`},{from:`app`,to:`data`,arrows:`both`}]},direction:`across`,label:`The office reaches the service network over a VPN with two tunnels.`,lanes:!1,innerHTML:``},parameters:{confection:{tag:`cf-diagram-canvas`}}},s={name:`An organization, from the top down`,args:{align:`center`,data:{nodes:[{id:`head`,label:`Head of support`,icon:`person`,color:1},{id:`first`,label:`Service desk`,detail:`8 people`},{id:`field`,label:`Field support`,detail:`5 people`},{id:`tools`,label:`Tools`,detail:`3 people`},{id:`night`,label:`Night shift lead`},{id:`open`,label:`Day shift lead`,emphasis:`quiet`,badge:`Open`}],links:[{from:`head`,to:`first`,arrows:`none`},{from:`head`,to:`field`,arrows:`none`},{from:`head`,to:`tools`,arrows:`none`},{from:`first`,to:`night`,arrows:`none`},{from:`first`,to:`open`,arrows:`none`}]},direction:`down`,label:`The head of support leads three teams. The first has two roles, and one of them is open.`,lanes:!1,innerHTML:``},parameters:{confection:{tag:`cf-diagram-canvas`}}},c={name:`A process in lanes, one for each team`,args:{align:`center`,data:{nodes:[{label:`Customer`,nodes:[{id:`ask`,label:`Ask for a refund`,shape:`pill`},{id:`end`,label:`Money arrives`,shape:`pill`,emphasis:`strong`}]},{label:`Support`,nodes:[{id:`read`,label:`Read the request`},{id:`check`,label:`Within 30 days?`,shape:`diamond`},{id:`no`,label:`Explain why not`}]},{label:`Finance`,nodes:[{id:`pay`,label:`Send the money`}]}],links:[{from:`ask`,to:`read`},{from:`read`,to:`check`},{from:`check`,to:`no`,label:`No`},{from:`check`,to:`pay`,label:`Yes`},{from:`pay`,to:`end`}]},direction:`across`,label:`A customer asks for a refund, support checks it, and finance pays it.`,lanes:!0,innerHTML:``},parameters:{confection:{tag:`cf-diagram-canvas`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "A network with sites and links",
  "args": {
    "align": "center",
    "data": {
      "nodes": [
        {
          "label": "Office, Denver",
          "border": "dashed",
          "nodes": [
            {
              "id": "users",
              "label": "Staff",
              "detail": "10.10.0.0/16",
              "shape": "stack",
              "icon": "users"
            },
            {
              "id": "router",
              "label": "Core router",
              "detail": "2 uplinks",
              "icon": "wifi",
              "color": 1
            }
          ]
        },
        {
          "label": "Service network",
          "detail": "Region us-central",
          "border": "dashed",
          "nodes": [
            {
              "id": "gateway",
              "label": "VPN gateway",
              "icon": "shield",
              "color": 5,
              "status": "success",
              "statusText": "Healthy"
            },
            {
              "label": "Project: patient portal",
              "color": 7,
              "nodes": [
                {
                  "id": "app",
                  "label": "Portal",
                  "detail": "10.20.16.0/24",
                  "icon": "server"
                },
                {
                  "id": "data",
                  "label": "Records",
                  "shape": "cylinder"
                }
              ]
            }
          ]
        }
      ],
      "links": [
        {
          "from": "users",
          "to": "router"
        },
        {
          "from": "router",
          "to": "gateway",
          "arrows": "both",
          "label": "VPN, 3 Gbps"
        },
        {
          "from": "gateway",
          "to": "app",
          "arrows": "both"
        },
        {
          "from": "app",
          "to": "data",
          "arrows": "both"
        }
      ]
    },
    "direction": "across",
    "label": "The office reaches the service network over a VPN with two tunnels.",
    "lanes": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-canvas"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "An organization, from the top down",
  "args": {
    "align": "center",
    "data": {
      "nodes": [
        {
          "id": "head",
          "label": "Head of support",
          "icon": "person",
          "color": 1
        },
        {
          "id": "first",
          "label": "Service desk",
          "detail": "8 people"
        },
        {
          "id": "field",
          "label": "Field support",
          "detail": "5 people"
        },
        {
          "id": "tools",
          "label": "Tools",
          "detail": "3 people"
        },
        {
          "id": "night",
          "label": "Night shift lead"
        },
        {
          "id": "open",
          "label": "Day shift lead",
          "emphasis": "quiet",
          "badge": "Open"
        }
      ],
      "links": [
        {
          "from": "head",
          "to": "first",
          "arrows": "none"
        },
        {
          "from": "head",
          "to": "field",
          "arrows": "none"
        },
        {
          "from": "head",
          "to": "tools",
          "arrows": "none"
        },
        {
          "from": "first",
          "to": "night",
          "arrows": "none"
        },
        {
          "from": "first",
          "to": "open",
          "arrows": "none"
        }
      ]
    },
    "direction": "down",
    "label": "The head of support leads three teams. The first has two roles, and one of them is open.",
    "lanes": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-canvas"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "A process in lanes, one for each team",
  "args": {
    "align": "center",
    "data": {
      "nodes": [
        {
          "label": "Customer",
          "nodes": [
            {
              "id": "ask",
              "label": "Ask for a refund",
              "shape": "pill"
            },
            {
              "id": "end",
              "label": "Money arrives",
              "shape": "pill",
              "emphasis": "strong"
            }
          ]
        },
        {
          "label": "Support",
          "nodes": [
            {
              "id": "read",
              "label": "Read the request"
            },
            {
              "id": "check",
              "label": "Within 30 days?",
              "shape": "diamond"
            },
            {
              "id": "no",
              "label": "Explain why not"
            }
          ]
        },
        {
          "label": "Finance",
          "nodes": [
            {
              "id": "pay",
              "label": "Send the money"
            }
          ]
        }
      ],
      "links": [
        {
          "from": "ask",
          "to": "read"
        },
        {
          "from": "read",
          "to": "check"
        },
        {
          "from": "check",
          "to": "no",
          "label": "No"
        },
        {
          "from": "check",
          "to": "pay",
          "label": "Yes"
        },
        {
          "from": "pay",
          "to": "end"
        }
      ]
    },
    "direction": "across",
    "label": "A customer asks for a refund, support checks it, and finance pays it.",
    "lanes": true,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-canvas"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-canvases-document-canvas`,title:`Components/Canvases/Document canvas: cf-document-canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},cover:{control:`boolean`,name:`cover`,description:`Leaves out the header and the footer of the first sheet, for a cover. It still counts as page 1.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},footerStart:{control:`text`,name:`footerStart`,description:`The text at the start of every footer, such as the classification.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headerEnd:{control:`text`,name:`headerEnd`,description:`The text at the end of every header, such as the name of the section.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headerStart:{control:`text`,name:`headerStart`,description:`The text at the start of every header, such as the title of the document.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hidePageNumbers:{control:`boolean`,name:`hidePageNumbers`,description:`Leaves out the page number at the end of every footer.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},margins:{control:`select`,options:[`normal`,`narrow`],name:`margins`,description:`The empty edge of a sheet: normal, 1 inch, or narrow, half an inch.`,table:{category:`Settings`,type:{summary:`PaperMargins`,detail:`export type PaperMargins = 'normal' | 'narrow';`},defaultValue:{summary:`"normal"`}}},orientation:{control:`select`,options:[`portrait`,`landscape`],name:`orientation`,description:`How the paper is turned: portrait or landscape.`,table:{category:`Settings`,type:{summary:`PaperOrientation`,detail:`export type PaperOrientation = 'portrait' | 'landscape';`},defaultValue:{summary:`"portrait"`}}},size:{control:`select`,options:[`letter`,`legal`,`tabloid`,`a4`,`a3`],name:`size`,description:`The size of the paper: letter, legal, tabloid, a4 or a3.`,table:{category:`Settings`,type:{summary:`PaperSize`,detail:`export type PaperSize = 'letter' | 'legal' | 'tabloid' | 'a4' | 'a3';`},defaultValue:{summary:`"letter"`}}},"cf-document-canvas slot ":{name:`default`,description:`The blocks of the document, one after another: headings, paragraphs, figures and tables.`,control:!1,table:{category:`Slots`}},"cf-document-canvas event cf-change":{name:`cf-change`,description:`The document has another number of pages. detail: { pages }.`,control:!1,table:{category:`Events`,type:{summary:`{ pages: number; }`}}}},parameters:{docs:{description:{component:"A document canvas shows the content between its tags as a document on paper. It splits the content into sheets by itself, repeats the running header and footer on each, and counts the pages. When the content changes, it splits it again. Printed, each sheet is one page. A block, which is one element between the tags, stands whole on one sheet. A table ([`cf-table`](?path=/docs/components-data-display-table--docs)) or a list that is longer than a sheet goes on on the next one, between two rows or items, and a table shows its header row again there. A heading stays with the block after it. The CSS properties `break-before: page` and `break-after: page` on a block start a sheet, and [`page-break-rule`](?path=/docs/components-document-page-break-rule--docs) has classes for them.\n\n`<cf-document-canvas>`"}},confection:{title:`Document canvas`,guidance:`## When to use

- Show a report, a letter or a contract in an application as it will look on paper, before it is printed or saved as a PDF.
- Print content of any length with a header, a footer and page numbers on every sheet, without a decision about where each page ends.

## When not to use

- Text to read on a screen: use [\`section\`](?path=/docs/components-content-section--docs) and [\`paragraph\`](?path=/docs/components-content-paragraph--docs), which fit the width of any screen. A sheet on a phone is small.
- One sheet whose content you place yourself, such as a form: use [\`document-page\`](?path=/docs/components-document-document-page--docs).
- Slides: use the examples of slides.

## Content rules

1. Put headings, paragraphs, figures and tables between the tags one after another, without a wrapper around them. Each that fits on a sheet stays whole, and the canvas sets the space between them.
2. Write a long table as one \`table\` and a long list as one list. One that is longer than a sheet goes on on the next, between two rows or items, and the table shows its header row there again. A picture, or any other block that is taller than a sheet, makes its sheet longer.
3. Start a chapter on a new sheet with the class \`cf-page-break-rule--start-new-page\` on its heading.
4. \`header-start\` holds the title of the document and \`footer-start\` its classification. Keep each to a few words: a header is one line.
5. Choose \`letter\` for readers in North America and \`a4\` for the rest of the world.

## Accessibility

- 1.3.2 Meaningful sequence: the blocks keep their order, on the sheets and for a screen reader. A table or a list on several sheets is still one, and the repeated header rows are hidden from a screen reader.
- 1.4.10 Reflow: a sheet keeps the layout of paper, so it gets smaller on a narrow screen and does not reflow. Offer the same text as a page too.
- 2.4.6 Headings and labels: each sheet is a region named "Page 2 of 6".
- ARIA pattern: none. Each sheet is a [\`section\`](?path=/docs/components-content-section--docs) with its name.

## Events

Listen on the \`<cf-document-canvas>\` itself:

\`\`\`js
document.querySelector('cf-document-canvas').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`document-page\`](?path=/docs/components-document-document-page--docs): one sheet, with its content placed by hand.
- [\`page-break-rule\`](?path=/docs/components-document-page-break-rule--docs): the classes that start a sheet or keep blocks together.
- [\`table-of-contents\`](?path=/docs/components-content-table-of-contents--docs), [\`signature-block\`](?path=/docs/components-document-signature-block--docs): parts of a document.
- [\`button\`](?path=/docs/components-actions-button--docs): with the icon \`printer\` and \`window.print()\`, the button that prints. The example Print control shows it.`,components:{"cf-document-canvas":{attributes:{cover:`cover`,footerStart:`footer-start`,headerEnd:`header-end`,headerStart:`header-start`,hidePageNumbers:`hide-page-numbers`,margins:`margins`,orientation:`orientation`,size:`size`},defaults:{cover:!1,footerStart:``,headerEnd:``,headerStart:``,hidePageNumbers:!1,margins:`normal`,orientation:`portrait`,size:`letter`}}},events:[`cf-change`]}}},p={name:`A report that splits itself into sheets`,args:{cover:!1,footerStart:`Internal`,headerEnd:`Yearly report`,headerStart:`The office network`,hidePageNumbers:!1,margins:`normal`,orientation:`portrait`,size:`letter`,innerHTML:`<h1 class="cf-heading cf-heading--headline-md">The office network</h1>
<h2 class="cf-heading cf-heading--headline-sm">Lines</h2>
<p class="cf-paragraph">
  The network joins the offices in four cities. Each office has two lines, and
  each line runs along another road, so one broken cable leaves the office at
  work.
</p>
<p class="cf-paragraph">
  The first line of an office carries its daily work. The second line is smaller
  in Austin, where a line of the same size would cost three times as much.
</p>
<p class="cf-paragraph">
  A company other than the one of the first line runs the second line. A fault
  at one company therefore never cuts off an office.
</p>
<p class="cf-paragraph">
  Every line is tested on the first Sunday of the month. The test moves all
  traffic to one line, waits for ten minutes, and then does the same with the
  other.
</p>
<h2 class="cf-heading cf-heading--headline-sm">Traffic</h2>
<p class="cf-paragraph">
  Traffic between two offices takes the shortest line that is free. When a line
  fails, the routers move its traffic to the other line within two seconds.
</p>
<p class="cf-paragraph">
  The traffic goes back an hour after the repair. The wait keeps a line that
  fails again and again from interrupting calls each time.
</p>
<p class="cf-paragraph">
  Calls and video go first, then the applications, then backups. Backups run at
  night and stop at six in the morning, even when they are not complete.
</p>
<p class="cf-paragraph">
  In 2026 the busiest hour was nine in the morning on Mondays. At that hour the
  line to Denver was 61 percent full.
</p>
<h2 class="cf-heading cf-heading--headline-sm">Equipment</h2>
<p class="cf-paragraph">
  The equipment in every office is the same: two routers, two switches and one
  battery that lasts for 40 minutes.
</p>
<p class="cf-paragraph">
  The staff of the office replace a part that fails from the shelf, with the
  steps on the card inside the cabinet. In 2026 they did so five times.
</p>
<p class="cf-paragraph">
  The part that failed goes back to its maker, and a new one arrives within four
  working days. Until then the office works on the parts it has left.
</p>
<p class="cf-paragraph">
  The switches are from 2021. Their maker ends its updates in 2028, so new ones
  are part of the plan for next year.
</p>
<h2 class="cf-heading cf-heading--headline-sm">Cost</h2>
<p class="cf-paragraph">
  Each office pays for its lines. The offices share the cost of the equipment by
  the number of desks on the first day of the year.
</p>
<p class="cf-paragraph">
  The lines cost $105,600 in 2026, 4 percent less than the year before. The new
  contract for Boston made the difference.
</p>
<p class="cf-paragraph">
  The plan for next year holds $38,000 for new switches in Denver and Austin.
  Boston and Seattle follow a year later.
</p>
<p class="cf-paragraph">
  No office has asked for a faster line. The numbers of the busiest hour say
  that none needs one before 2029.
</p>`},parameters:{confection:{tag:`cf-document-canvas`}}},m={name:`A cover, then the text on A4 with narrow margins`,args:{cover:!0,footerStart:`Internal`,headerEnd:``,headerStart:`The office network`,hidePageNumbers:!1,margins:`narrow`,orientation:`portrait`,size:`a4`,innerHTML:`<h1 class="cf-heading cf-heading--display-sm">The office network</h1>
<p class="cf-paragraph">Yearly report, 2026</p>
<h2 class="cf-heading cf-heading--headline-sm cf-page-break-rule--start-new-page">
  Lines
</h2>
<p class="cf-paragraph">
  The network joins the offices in four cities. Each office has two lines, and
  each line runs along another road, so one broken cable leaves the office at
  work.
</p>
<p class="cf-paragraph">
  The first line of an office carries its daily work. The second line is smaller
  in Austin, where a line of the same size would cost three times as much.
</p>
<p class="cf-paragraph">
  A company other than the one of the first line runs the second line. A fault
  at one company therefore never cuts off an office.
</p>
<p class="cf-paragraph">
  Every line is tested on the first Sunday of the month. The test moves all
  traffic to one line, waits for ten minutes, and then does the same with the
  other.
</p>
<h2 class="cf-heading cf-heading--headline-sm">Traffic</h2>
<p class="cf-paragraph">
  Traffic between two offices takes the shortest line that is free. When a line
  fails, the routers move its traffic to the other line within two seconds.
</p>
<p class="cf-paragraph">
  The traffic goes back an hour after the repair. The wait keeps a line that
  fails again and again from interrupting calls each time.
</p>
<p class="cf-paragraph">
  Calls and video go first, then the applications, then backups. Backups run at
  night and stop at six in the morning, even when they are not complete.
</p>
<p class="cf-paragraph">
  In 2026 the busiest hour was nine in the morning on Mondays. At that hour the
  line to Denver was 61 percent full.
</p>
<h2 class="cf-heading cf-heading--headline-sm">Equipment</h2>
<p class="cf-paragraph">
  The equipment in every office is the same: two routers, two switches and one
  battery that lasts for 40 minutes.
</p>
<p class="cf-paragraph">
  The staff of the office replace a part that fails from the shelf, with the
  steps on the card inside the cabinet. In 2026 they did so five times.
</p>
<p class="cf-paragraph">
  The part that failed goes back to its maker, and a new one arrives within four
  working days. Until then the office works on the parts it has left.
</p>
<p class="cf-paragraph">
  The switches are from 2021. Their maker ends its updates in 2028, so new ones
  are part of the plan for next year.
</p>
<h2 class="cf-heading cf-heading--headline-sm">Cost</h2>
<p class="cf-paragraph">
  Each office pays for its lines. The offices share the cost of the equipment by
  the number of desks on the first day of the year.
</p>
<p class="cf-paragraph">
  The lines cost $105,600 in 2026, 4 percent less than the year before. The new
  contract for Boston made the difference.
</p>
<p class="cf-paragraph">
  The plan for next year holds $38,000 for new switches in Denver and Austin.
  Boston and Seattle follow a year later.
</p>
<p class="cf-paragraph">
  No office has asked for a faster line. The numbers of the busiest hour say
  that none needs one before 2029.
</p>`},parameters:{confection:{tag:`cf-document-canvas`}}},h={name:`A sheet on its side, without a page number`,args:{cover:!1,footerStart:``,headerEnd:``,headerStart:`Lines and cost of each office`,hidePageNumbers:!0,margins:`normal`,orientation:`landscape`,size:`tabloid`,innerHTML:`<h1 class="cf-heading cf-heading--headline-md">
  Lines and cost of each office
</h1>
<p class="cf-paragraph">
  The network joins the offices in four cities. Each office has two lines, and
  each line runs along another road, so one broken cable leaves the office at
  work.
</p>
<cf-table data-inner="offices"></cf-table>`,innerSettings:{offices:{caption:`Lines and cost of each office, 2026`,columns:[{label:`Office`},{label:`First line`},{label:`Second line`},{label:`Desks`,numeric:!0},{label:`Cost for the year`,numeric:!0}],rows:[[`Denver`,`10 Gbps`,`10 Gbps`,`240`,`$48,000`],[`Austin`,`10 Gbps`,`1 Gbps`,`180`,`$31,500`],[`Boston`,`1 Gbps`,`1 Gbps`,`95`,`$14,200`],[`Seattle`,`1 Gbps`,`1 Gbps`,`60`,`$11,900`]]}}},parameters:{confection:{tag:`cf-document-canvas`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "A report that splits itself into sheets",
  "args": {
    "cover": false,
    "footerStart": "Internal",
    "headerEnd": "Yearly report",
    "headerStart": "The office network",
    "hidePageNumbers": false,
    "margins": "normal",
    "orientation": "portrait",
    "size": "letter",
    "innerHTML": "<h1 class=\\"cf-heading cf-heading--headline-md\\">The office network</h1>\\n<h2 class=\\"cf-heading cf-heading--headline-sm\\">Lines</h2>\\n<p class=\\"cf-paragraph\\">\\n  The network joins the offices in four cities. Each office has two lines, and\\n  each line runs along another road, so one broken cable leaves the office at\\n  work.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The first line of an office carries its daily work. The second line is smaller\\n  in Austin, where a line of the same size would cost three times as much.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  A company other than the one of the first line runs the second line. A fault\\n  at one company therefore never cuts off an office.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  Every line is tested on the first Sunday of the month. The test moves all\\n  traffic to one line, waits for ten minutes, and then does the same with the\\n  other.\\n</p>\\n<h2 class=\\"cf-heading cf-heading--headline-sm\\">Traffic</h2>\\n<p class=\\"cf-paragraph\\">\\n  Traffic between two offices takes the shortest line that is free. When a line\\n  fails, the routers move its traffic to the other line within two seconds.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The traffic goes back an hour after the repair. The wait keeps a line that\\n  fails again and again from interrupting calls each time.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  Calls and video go first, then the applications, then backups. Backups run at\\n  night and stop at six in the morning, even when they are not complete.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  In 2026 the busiest hour was nine in the morning on Mondays. At that hour the\\n  line to Denver was 61 percent full.\\n</p>\\n<h2 class=\\"cf-heading cf-heading--headline-sm\\">Equipment</h2>\\n<p class=\\"cf-paragraph\\">\\n  The equipment in every office is the same: two routers, two switches and one\\n  battery that lasts for 40 minutes.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The staff of the office replace a part that fails from the shelf, with the\\n  steps on the card inside the cabinet. In 2026 they did so five times.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The part that failed goes back to its maker, and a new one arrives within four\\n  working days. Until then the office works on the parts it has left.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The switches are from 2021. Their maker ends its updates in 2028, so new ones\\n  are part of the plan for next year.\\n</p>\\n<h2 class=\\"cf-heading cf-heading--headline-sm\\">Cost</h2>\\n<p class=\\"cf-paragraph\\">\\n  Each office pays for its lines. The offices share the cost of the equipment by\\n  the number of desks on the first day of the year.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The lines cost $105,600 in 2026, 4 percent less than the year before. The new\\n  contract for Boston made the difference.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The plan for next year holds $38,000 for new switches in Denver and Austin.\\n  Boston and Seattle follow a year later.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  No office has asked for a faster line. The numbers of the busiest hour say\\n  that none needs one before 2029.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-document-canvas"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "A cover, then the text on A4 with narrow margins",
  "args": {
    "cover": true,
    "footerStart": "Internal",
    "headerEnd": "",
    "headerStart": "The office network",
    "hidePageNumbers": false,
    "margins": "narrow",
    "orientation": "portrait",
    "size": "a4",
    "innerHTML": "<h1 class=\\"cf-heading cf-heading--display-sm\\">The office network</h1>\\n<p class=\\"cf-paragraph\\">Yearly report, 2026</p>\\n<h2 class=\\"cf-heading cf-heading--headline-sm cf-page-break-rule--start-new-page\\">\\n  Lines\\n</h2>\\n<p class=\\"cf-paragraph\\">\\n  The network joins the offices in four cities. Each office has two lines, and\\n  each line runs along another road, so one broken cable leaves the office at\\n  work.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The first line of an office carries its daily work. The second line is smaller\\n  in Austin, where a line of the same size would cost three times as much.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  A company other than the one of the first line runs the second line. A fault\\n  at one company therefore never cuts off an office.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  Every line is tested on the first Sunday of the month. The test moves all\\n  traffic to one line, waits for ten minutes, and then does the same with the\\n  other.\\n</p>\\n<h2 class=\\"cf-heading cf-heading--headline-sm\\">Traffic</h2>\\n<p class=\\"cf-paragraph\\">\\n  Traffic between two offices takes the shortest line that is free. When a line\\n  fails, the routers move its traffic to the other line within two seconds.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The traffic goes back an hour after the repair. The wait keeps a line that\\n  fails again and again from interrupting calls each time.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  Calls and video go first, then the applications, then backups. Backups run at\\n  night and stop at six in the morning, even when they are not complete.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  In 2026 the busiest hour was nine in the morning on Mondays. At that hour the\\n  line to Denver was 61 percent full.\\n</p>\\n<h2 class=\\"cf-heading cf-heading--headline-sm\\">Equipment</h2>\\n<p class=\\"cf-paragraph\\">\\n  The equipment in every office is the same: two routers, two switches and one\\n  battery that lasts for 40 minutes.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The staff of the office replace a part that fails from the shelf, with the\\n  steps on the card inside the cabinet. In 2026 they did so five times.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The part that failed goes back to its maker, and a new one arrives within four\\n  working days. Until then the office works on the parts it has left.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The switches are from 2021. Their maker ends its updates in 2028, so new ones\\n  are part of the plan for next year.\\n</p>\\n<h2 class=\\"cf-heading cf-heading--headline-sm\\">Cost</h2>\\n<p class=\\"cf-paragraph\\">\\n  Each office pays for its lines. The offices share the cost of the equipment by\\n  the number of desks on the first day of the year.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The lines cost $105,600 in 2026, 4 percent less than the year before. The new\\n  contract for Boston made the difference.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  The plan for next year holds $38,000 for new switches in Denver and Austin.\\n  Boston and Seattle follow a year later.\\n</p>\\n<p class=\\"cf-paragraph\\">\\n  No office has asked for a faster line. The numbers of the busiest hour say\\n  that none needs one before 2029.\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-document-canvas"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "A sheet on its side, without a page number",
  "args": {
    "cover": false,
    "footerStart": "",
    "headerEnd": "",
    "headerStart": "Lines and cost of each office",
    "hidePageNumbers": true,
    "margins": "normal",
    "orientation": "landscape",
    "size": "tabloid",
    "innerHTML": "<h1 class=\\"cf-heading cf-heading--headline-md\\">\\n  Lines and cost of each office\\n</h1>\\n<p class=\\"cf-paragraph\\">\\n  The network joins the offices in four cities. Each office has two lines, and\\n  each line runs along another road, so one broken cable leaves the office at\\n  work.\\n</p>\\n<cf-table data-inner=\\"offices\\"></cf-table>",
    "innerSettings": {
      "offices": {
        "caption": "Lines and cost of each office, 2026",
        "columns": [
          {
            "label": "Office"
          },
          {
            "label": "First line"
          },
          {
            "label": "Second line"
          },
          {
            "label": "Desks",
            "numeric": true
          },
          {
            "label": "Cost for the year",
            "numeric": true
          }
        ],
        "rows": [
          [
            "Denver",
            "10 Gbps",
            "10 Gbps",
            "240",
            "$48,000"
          ],
          [
            "Austin",
            "10 Gbps",
            "1 Gbps",
            "180",
            "$31,500"
          ],
          [
            "Boston",
            "1 Gbps",
            "1 Gbps",
            "95",
            "$14,200"
          ],
          [
            "Seattle",
            "1 Gbps",
            "1 Gbps",
            "60",
            "$11,900"
          ]
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-document-canvas"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}export{i as diagram_canvas_stories_exports,d as document_canvas_stories_exports,u as init_diagram_canvas_stories,_ as init_document_canvas_stories};