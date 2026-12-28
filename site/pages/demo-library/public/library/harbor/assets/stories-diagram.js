import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,title:`Components/Diagram/Connector`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},arrows:{control:`select`,options:[`end`,`start`,`both`,`none`],name:`arrows`,description:`Which ends have an arrowhead.`,table:{category:`Settings`,type:{summary:`'end' | 'start' | 'both' | 'none'`},defaultValue:{summary:`"end"`}}},color:{control:`number`,name:`color`,description:`The color of the line: 0 for neutral, or 1 to 8 for a chart color of the brand.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},from:{control:`text`,name:`from`,description:`The id of the element where the connector starts.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},fromSide:{control:`select`,options:[`auto`,`top`,`end`,`bottom`,`start`],name:`fromSide`,description:`The side of the first element where the connector leaves. Without it the connector picks the side.`,table:{category:`Settings`,type:{summary:`NamedSide`,detail:`export type NamedSide = 'auto' | 'top' | 'end' | 'bottom' | 'start';`},defaultValue:{summary:`"auto"`}}},label:{control:`text`,name:`label`,description:`The text on the line.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},line:{control:`select`,options:[`solid`,`dashed`,`dotted`],name:`line`,description:`The line: solid, such as for data that moves; dashed, such as for an event; dotted, such as for a dependency.`,table:{category:`Settings`,type:{summary:`'solid' | 'dashed' | 'dotted'`},defaultValue:{summary:`"solid"`}}},state:{control:`select`,options:[`open`,`closed`,`broken`],name:`state`,description:`Whether the path carries anything: open, closed on purpose, or broken.`,table:{category:`Settings`,type:{summary:`'open' | 'closed' | 'broken'`},defaultValue:{summary:`"open"`}}},step:{control:`number`,name:`step`,description:`The number of a step, in a circle on the line.`,table:{category:`Settings`,type:{summary:`number`}}},to:{control:`text`,name:`to`,description:`The id of the element where the connector ends.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},toSide:{control:`select`,options:[`auto`,`top`,`end`,`bottom`,`start`],name:`toSide`,description:`The side of the second element where the connector arrives. Without it the connector picks the side.`,table:{category:`Settings`,type:{summary:`NamedSide`,detail:`export type NamedSide = 'auto' | 'top' | 'end' | 'bottom' | 'start';`},defaultValue:{summary:`"auto"`}}}},parameters:{docs:{description:{component:"A connector joins two elements of a drawing by their ids: `from` and `to`. An end can be any element, such as a node, a card or a group. The connector finds its path by itself. It bends around every other element that a connector beside it joins, and it is drawn again when an end moves or changes its size. Put the connectors beside the elements they join, in one parent. The nearest box around them that has a `position` is the area they are drawn in. A screen reader hears each connector as one sentence with the names of its ends, its label and its state.\n\n`<cf-connector>`"}},confection:{guidance:`## When to use

- Show that something goes from one element to another: data, a request, an order, money.
- Show that one element needs or starts another, or that two are linked.
- Join any elements of a page: the nodes of a diagram, cards, or groups.

## When not to use

- The elements are steps in one row: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs) or [\`process-list\`](?path=/docs/components-content-process-list--docs).
- The amounts that flow matter: use \`sankey-diagram\`.
- The order of messages between systems over time matters: use [\`sequence-diagram\`](?path=/docs/components-diagram-sequence-diagram--docs).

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
- [\`card\`](?path=/docs/components-cards-card--docs): an end of a connector outside a diagram.`,components:{"cf-connector":{attributes:{arrows:`arrows`,color:`color`,from:`from`,fromSide:`from-side`,label:`label`,line:`line`,state:`state`,step:`step`,to:`to`,toSide:`to-side`},defaults:{arrows:`end`,color:0,from:``,fromSide:`auto`,label:``,line:`solid`,state:`open`,to:``,toSide:`auto`}}},events:[]}}},o={name:`The path of an order, in steps`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s={name:`Around a box that is in the way, in colors of the brand`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(3, 1fr); min-inline-size: 48rem; row-gap: 5rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c={name:`Paths that are closed or broken`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; padding: var(--cf-space-300); grid-template-columns: repeat(2, 1fr); min-inline-size: 36rem; row-gap: 4rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,title:`Components/Diagram/Diagram canvas`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`center`,`start`],name:`align`,description:`Where a node lies that several others follow: in the middle of them, or level with the first of them, which keeps the main path of a process straight.`,table:{category:`Settings`,type:{summary:`'center' | 'start'`},defaultValue:{summary:`"center"`}}},direction:{control:`select`,options:[`across`,`down`],name:`direction`,description:`Which way the diagram runs: across the page, or down it, such as for an organization.`,table:{category:`Settings`,type:{summary:`'across' | 'down'`},defaultValue:{summary:`"across"`}}},label:{control:`text`,name:`label`,description:`What the diagram shows, in one sentence. A screen reader says it before the content.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},lanes:{control:`boolean`,name:`lanes`,description:`Makes each group a lane across the whole diagram, such as for the teams in a process. Every node lies in a group then.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-diagram-canvas slot ":{name:`default`,description:`The nodes, the groups and the connectors.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A diagram canvas is the area of a diagram: a network, a system, a process, an organization. Put the nodes, the groups and the connectors in it, in the order in which they are read. The canvas places them by itself: a node that a connector leads to comes after the node that the connector comes from. It scrolls sideways where the diagram is wider than the page. To place one thing yourself, give it the CSS property `grid-area`.\n\n`<cf-diagram-canvas>`"}},confection:{guidance:`## When to use

- Show how things are joined: a network, a system, a process, an organization, a relation between companies.
- Show who does what in a process, with \`lanes\`.

## When not to use

- The messages between systems in the order of time: use [\`sequence-diagram\`](?path=/docs/components-diagram-sequence-diagram--docs).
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
- [\`drawing-title-block\`](?path=/docs/components-diagram-drawing-title-block--docs): the project, the status and the date of a drawing.`,components:{"cf-diagram-canvas":{attributes:{align:`align`,direction:`direction`,label:`label`,lanes:`lanes`},defaults:{align:`center`,direction:`across`,label:``,lanes:!1}}},events:[]}}},p={name:`A network with sites and links`,args:{align:`center`,direction:`across`,label:`The office reaches the service network over a VPN with two tunnels.`,lanes:!1,innerHTML:`<cf-diagram-group label="Office, Denver" border="dashed">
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
<cf-connector from="net-app" to="net-data" arrows="both"></cf-connector>`},parameters:{confection:{tag:`cf-diagram-canvas`}}},m={name:`An organization, from the top down`,args:{align:`center`,direction:`down`,label:`The head of support leads three teams. The first has two roles, and one of them is open.`,lanes:!1,innerHTML:`<cf-diagram-node id="org-head" label="Head of support" icon="person" color="1"></cf-diagram-node>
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
<cf-connector from="org-first" to="org-open" arrows="none"></cf-connector>`},parameters:{confection:{tag:`cf-diagram-canvas`}}},h={name:`A process in lanes, one for each team`,args:{align:`center`,direction:`across`,label:`A customer asks for a refund, support checks it, and finance pays it.`,lanes:!0,innerHTML:`<cf-diagram-group label="Customer">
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
<cf-connector from="lane-pay" to="lane-end"></cf-connector>`},parameters:{confection:{tag:`cf-diagram-canvas`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,title:`Components/Diagram/Diagram group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},border:{control:`select`,options:[`solid`,`dashed`],name:`border`,description:`The border: solid with a light surface, or dashed with none, such as for a zone of trust.`,table:{category:`Settings`,type:{summary:`'solid' | 'dashed'`},defaultValue:{summary:`"solid"`}}},color:{control:`number`,name:`color`,description:`The color: 0 for neutral, or 1 to 8 for a chart color of the brand.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},detail:{control:`text`,name:`detail`,description:`A second line, such as the owner.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The name of the group.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-diagram-group slot ":{name:`default`,description:`The nodes and the groups in it.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A diagram group is a frame with a name around the nodes that belong together: a place, a network, a project, a team. A group can lie in a group. In a [`diagram-canvas`](?path=/docs/components-diagram-diagram-canvas--docs) with `lanes` each group is one lane. Put the connectors beside the groups, in the canvas, also those between two nodes of one group.\n\n`<cf-diagram-group>`"}},confection:{guidance:`## When to use

- Frame the nodes of a diagram that belong together: a place, a network, a project, a team.
- Show one lane of a process, in a [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs) with \`lanes\`.

## When not to use

- Content of a page that belongs together: use [\`card\`](?path=/docs/components-cards-card--docs) or [\`section\`](?path=/docs/components-content-section--docs).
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
- [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs): one thing in a group.`,components:{"cf-diagram-group":{attributes:{border:`border`,color:`color`,detail:`detail`,label:`label`},defaults:{border:`solid`,color:0,detail:``,label:``}}},events:[]}}},b={name:`One group with its color`,args:{border:`solid`,color:2,detail:`One service`,label:`Orders team`,innerHTML:`<cf-diagram-node label="Orders" icon="server"></cf-diagram-node>`},parameters:{confection:{tag:`cf-diagram-group`}}},x={name:`A zone around a project`,args:{innerHTML:`<cf-diagram-canvas label="Two services in one project, inside the zone of the company">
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
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`Two groups that a connector joins as a whole`,args:{innerHTML:`<cf-diagram-canvas label="The old data center is copied to the new one">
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
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,title:`Components/Diagram/Diagram legend`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},direction:{control:`select`,options:[`across`,`down`],name:`direction`,description:`How the entries lie: in columns, or one below the other, such as beside a diagram.`,table:{category:`Settings`,type:{summary:`'across' | 'down'`},defaultValue:{summary:`"across"`}}},label:{control:`text`,name:`label`,description:`The heading, such as "Legend". It also names the list for a screen reader.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-diagram-legend-item arrows":{control:!1,options:[`end`,`start`,`both`,`none`],name:`arrows`,description:`Which ends of a connector have an arrowhead.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`'end' | 'start' | 'both' | 'none'`},defaultValue:{summary:`"end"`}}},"cf-diagram-legend-item border":{control:!1,options:[`solid`,`dashed`],name:`border`,description:`The border of a group.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`'solid' | 'dashed'`},defaultValue:{summary:`"solid"`}}},"cf-diagram-legend-item color":{control:!1,name:`color`,description:`The color: 0 for neutral, or 1 to 8 for a chart color of the brand.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`number`},defaultValue:{summary:`0`}}},"cf-diagram-legend-item emphasis":{control:!1,options:[`none`,`strong`,`quiet`],name:`emphasis`,description:`How much a node stands out.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`'none' | 'strong' | 'quiet'`},defaultValue:{summary:`"none"`}}},"cf-diagram-legend-item icon":{control:!1,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The icon of a node.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},"cf-diagram-legend-item label":{control:!1,name:`label`,description:`What the symbol means, in 1 to 5 words.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-diagram-legend-item line":{control:!1,options:[`solid`,`dashed`,`dotted`],name:`line`,description:`The line of a connector.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`'solid' | 'dashed' | 'dotted'`},defaultValue:{summary:`"solid"`}}},"cf-diagram-legend-item shape":{control:!1,options:[`box`,`pill`,`diamond`,`cylinder`,`tube`,`document`,`stack`,`note`],name:`shape`,description:`The shape of a node.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`'box' | 'pill' | 'diamond' | 'cylinder' | 'tube' | 'document' | 'stack' | 'note'`},defaultValue:{summary:`"box"`}}},"cf-diagram-legend-item state":{control:!1,options:[`open`,`closed`,`broken`],name:`state`,description:`Whether the path of a connector carries anything.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`'open' | 'closed' | 'broken'`},defaultValue:{summary:`"open"`}}},"cf-diagram-legend-item symbol":{control:!1,options:[`node`,`connector`,`group`,`step`],name:`symbol`,description:`What the entry explains: a node, a connector, a group, or the number of a step.`,table:{category:`Settings of cf-diagram-legend-item`,type:{summary:`'node' | 'connector' | 'group' | 'step'`},defaultValue:{summary:`"node"`}}}},parameters:{docs:{description:{component:"A diagram legend says what the shapes, the lines and the colors of a diagram mean. Put a `cf-diagram-legend-item` in it for each, with the same settings as in the diagram.\n\n`<cf-diagram-legend>` `<cf-diagram-legend-item>`"}},confection:{guidance:`## When to use

- A diagram has more than one kind of shape, line or frame, or its colors have a meaning.

## When not to use

- The colors of a chart: use [\`interactive-legend\`](?path=/docs/components-data-visualization-interactive-legend--docs), or the names at the lines of the chart.
- The steps of a flow: use a numbered list.

## Content rules

1. List every shape, line, frame and color that has a meaning in the diagram, and nothing else.
2. Give each entry the same settings as in the diagram. The symbol then looks the same.
3. A label states the meaning in 1 to 5 words: "Data", "Run by somebody else".
4. Write the nodes first, then the connectors, the groups and the step number.
5. Set \`direction="down"\` where the legend lies beside the diagram.

## Accessibility

- 1.3.1 Info and relationships: the entries are a list, named by the heading.
- 1.4.1 Use of color: each color has a label. A shape or an icon also tells the nodes apart where that is possible.
- 1.4.3 Contrast (minimum): the labels meet 4.5:1 in both modes.
- 1.4.11 Non-text contrast: the borders and the lines of the symbols meet 3:1 in both modes.
- ARIA pattern: none. The symbols are hidden from assistive technology, because the label says the meaning.

## Related items

- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs), [\`sequence-diagram\`](?path=/docs/components-diagram-sequence-diagram--docs): the diagrams that a legend explains.
- [\`drawing-title-block\`](?path=/docs/components-diagram-drawing-title-block--docs): the project, the status and the date of a drawing.`,components:{"cf-diagram-legend":{attributes:{direction:`direction`,label:`label`},defaults:{direction:`across`,label:``}},"cf-diagram-legend-item":{attributes:{arrows:`arrows`,border:`border`,color:`color`,emphasis:`emphasis`,icon:`icon`,label:`label`,line:`line`,shape:`shape`,state:`state`,symbol:`symbol`},defaults:{arrows:`end`,border:`solid`,color:0,emphasis:`none`,label:``,line:`solid`,shape:`box`,state:`open`,symbol:`node`}}},events:[]}}},D={name:`Shapes, lines and frames`,args:{direction:`across`,label:`Legend`,innerHTML:`<cf-diagram-legend-item label="Service"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Person" icon="person"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Several of the same" shape="stack"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Data store" shape="cylinder"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Queue" shape="tube"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Document" shape="document"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Note" shape="note"></cf-diagram-legend-item>
<cf-diagram-legend-item
  label="Run by somebody else"
  emphasis="quiet"
  icon="external"
></cf-diagram-legend-item>
<cf-diagram-legend-item label="Data" symbol="connector"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Event" symbol="connector" line="dashed"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Dependency" symbol="connector" line="dotted"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Both ways" symbol="connector" arrows="both"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Network" symbol="group" border="dashed"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Project" symbol="group"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Number of a step" symbol="step"></cf-diagram-legend-item>`},parameters:{confection:{tag:`cf-diagram-legend`}}},O={name:`Colors with a meaning`,args:{direction:`across`,label:`Who runs it`,innerHTML:`<cf-diagram-legend-item label="Shop team" color="2"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Payment team" color="5"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Delivery team" color="1"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Order" symbol="connector" color="2"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Money" symbol="connector" color="5"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Delivery area" symbol="group" color="1"></cf-diagram-legend-item>`},parameters:{confection:{tag:`cf-diagram-legend`}}},k={name:`Beside a process`,args:{direction:`down`,label:`Legend`,innerHTML:`<cf-diagram-legend-item label="Start" shape="pill"></cf-diagram-legend-item>
<cf-diagram-legend-item label="End" shape="pill" emphasis="strong"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Step"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Decision" shape="diamond"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Next step" symbol="connector"></cf-diagram-legend-item>
<cf-diagram-legend-item label="Came from" symbol="connector" arrows="start"></cf-diagram-legend-item>
<cf-diagram-legend-item
  label="Belongs together"
  symbol="connector"
  arrows="none"
></cf-diagram-legend-item>
<cf-diagram-legend-item
  label="Closed on purpose"
  symbol="connector"
  state="closed"
></cf-diagram-legend-item>
<cf-diagram-legend-item label="Broken" symbol="connector" state="broken"></cf-diagram-legend-item>`},parameters:{confection:{tag:`cf-diagram-legend`}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Shapes, lines and frames",
  "args": {
    "direction": "across",
    "label": "Legend",
    "innerHTML": "<cf-diagram-legend-item label=\\"Service\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Person\\" icon=\\"person\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Several of the same\\" shape=\\"stack\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Data store\\" shape=\\"cylinder\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Queue\\" shape=\\"tube\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Document\\" shape=\\"document\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Note\\" shape=\\"note\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item\\n  label=\\"Run by somebody else\\"\\n  emphasis=\\"quiet\\"\\n  icon=\\"external\\"\\n></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Data\\" symbol=\\"connector\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Event\\" symbol=\\"connector\\" line=\\"dashed\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Dependency\\" symbol=\\"connector\\" line=\\"dotted\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Both ways\\" symbol=\\"connector\\" arrows=\\"both\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Network\\" symbol=\\"group\\" border=\\"dashed\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Project\\" symbol=\\"group\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Number of a step\\" symbol=\\"step\\"></cf-diagram-legend-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-legend"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Colors with a meaning",
  "args": {
    "direction": "across",
    "label": "Who runs it",
    "innerHTML": "<cf-diagram-legend-item label=\\"Shop team\\" color=\\"2\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Payment team\\" color=\\"5\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Delivery team\\" color=\\"1\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Order\\" symbol=\\"connector\\" color=\\"2\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Money\\" symbol=\\"connector\\" color=\\"5\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Delivery area\\" symbol=\\"group\\" color=\\"1\\"></cf-diagram-legend-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-legend"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Beside a process",
  "args": {
    "direction": "down",
    "label": "Legend",
    "innerHTML": "<cf-diagram-legend-item label=\\"Start\\" shape=\\"pill\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"End\\" shape=\\"pill\\" emphasis=\\"strong\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Step\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Decision\\" shape=\\"diamond\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Next step\\" symbol=\\"connector\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Came from\\" symbol=\\"connector\\" arrows=\\"start\\"></cf-diagram-legend-item>\\n<cf-diagram-legend-item\\n  label=\\"Belongs together\\"\\n  symbol=\\"connector\\"\\n  arrows=\\"none\\"\\n></cf-diagram-legend-item>\\n<cf-diagram-legend-item\\n  label=\\"Closed on purpose\\"\\n  symbol=\\"connector\\"\\n  state=\\"closed\\"\\n></cf-diagram-legend-item>\\n<cf-diagram-legend-item label=\\"Broken\\" symbol=\\"connector\\" state=\\"broken\\"></cf-diagram-legend-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-diagram-legend"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,title:`Components/Diagram/Diagram node`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},badge:{control:`text`,name:`badge`,description:`A small label on the top edge, such as "New".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},color:{control:`number`,name:`color`,description:`The color: 0 for neutral, or 1 to 8 for a chart color of the brand.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},detail:{control:`text`,name:`detail`,description:`A second line, such as the product or the owner.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},emphasis:{control:`select`,options:[`none`,`strong`,`quiet`],name:`emphasis`,description:`How much the node stands out: strong has a thick border, and quiet a gray surface, such as for a system of somebody else.`,table:{category:`Settings`,type:{summary:`'none' | 'strong' | 'quiet'`},defaultValue:{summary:`"none"`}}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The icon before the text.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},label:{control:`text`,name:`label`,description:`The name of the thing.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},retired:{control:`boolean`,name:`retired`,description:'Marks a thing that is no longer in use. Its badge says "Retired" unless `badge` says more.',table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},shape:{control:`select`,options:[`box`,`pill`,`diamond`,`cylinder`,`tube`,`document`,`stack`,`note`],name:`shape`,description:`The shape: a box for a system or a step, a pill for a start or an end, a diamond for a decision, a cylinder for stored data, a tube for a queue, a document for a file, a stack for several of the same, a note for a remark about another node.`,table:{category:`Settings`,type:{summary:`'box' | 'pill' | 'diamond' | 'cylinder' | 'tube' | 'document' | 'stack' | 'note'`},defaultValue:{summary:`"box"`}}},status:{control:`select`,options:[`neutral`,`success`,`warning`,`error`,`info`],name:`status`,description:"The meaning of the status. It shows with `status-text`.",table:{category:`Settings`,type:{summary:`StatusTone`,detail:`export type StatusTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';`},defaultValue:{summary:`"neutral"`}}},statusText:{control:`text`,name:`statusText`,description:`The status in a word or two.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-diagram-node slot icon":{name:`icon`,description:`A logo or a picture in place of the icon.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A diagram node is one thing in a drawing: a system, a step, a decision, a person, a document or a store of data. The shape, the icon and the color say what kind it is, and the label names it. It grows with its text. Give it an `id` and join it to others with `connector`.\n\n`<cf-diagram-node>`"}},confection:{guidance:'## When to use\n\n- Show one thing in a diagram: a system, a step, a decision, a person, a document or a store of data.\n- Join it to others with [`connector`](?path=/docs/components-diagram-connector--docs).\n\n## When not to use\n\n- The item needs a paragraph, a list or a button: use [`card`](?path=/docs/components-cards-card--docs). A connector joins cards too.\n- A zone around several things: use [`diagram-group`](?path=/docs/components-diagram-diagram-group--docs).\n\n## Content rules\n\n1. The shape says the kind. Use the same shape for the same kind in the whole drawing.\n\n| Kind                                | Setting                                              |\n| ----------------------------------- | ---------------------------------------------------- |\n| A system, a service or a step       | `shape="box"`                                        |\n| The start or the end of a flow      | `shape="pill"`, with `emphasis="strong"` for the end |\n| A decision                          | `shape="diamond"`                                    |\n| A database or other stored data     | `shape="cylinder"`                                   |\n| A queue or a channel of messages    | `shape="tube"`                                       |\n| A document or a file                | `shape="document"`                                   |\n| A person                            | `shape="box"` with `icon="person"`                   |\n| Several of the same, such as a team | `shape="stack"`                                      |\n| A remark about another node         | `shape="note"`, with a dotted connector              |\n| A system that somebody else runs    | `emphasis="quiet"` with `icon="external"`            |\n\n2. The label of a system is a name: "Booking service". The label of a step starts with a verb: "Pack the order". The label of a decision is a question: "In stock?".\n3. The detail names the product, the owner or the kind, in 1 to 3 words.\n4. The status is one word: "Healthy", "Slow". The badge is 1 or 2 words: "New", "Phase 2".\n5. Give each color one meaning, such as one team, and say it in a [`diagram-legend`](?path=/docs/components-diagram-diagram-legend--docs).\n6. A note states one point in 1 or 2 sentences, in its `detail`. Join it to its node with `line="dotted"` and `arrows="none"`. Show at most 5 notes.\n7. Put a logo in the `icon` slot. Hide it from assistive technology, because the label has the name.\n\n## Accessibility\n\n- 1.4.1 Use of color: the shape, the icon and the text carry the meaning. Color never carries it alone.\n- 1.4.3 Contrast (minimum): all text meets 4.5:1 on every fill in both modes.\n- 1.4.11 Non-text contrast: the border meets 3:1 against [`color.background.canvas`](?path=/story/tokens-colors--all) in both modes.\n- 1.3.2 Meaningful sequence: a screen reader reads the nodes in their order in the page, so write them in the order of the flow.\n- ARIA pattern: none. The node is text.\n\n## Related items\n\n- [`connector`](?path=/docs/components-diagram-connector--docs): joins two nodes.\n- [`diagram-canvas`](?path=/docs/components-diagram-diagram-canvas--docs): places the nodes by itself.\n- [`diagram-legend`](?path=/docs/components-diagram-diagram-legend--docs): explains the shapes and the colors of a drawing.',components:{"cf-diagram-node":{attributes:{badge:`badge`,color:`color`,detail:`detail`,emphasis:`emphasis`,icon:`icon`,label:`label`,retired:`retired`,shape:`shape`,status:`status`,statusText:`status-text`},defaults:{badge:``,color:0,detail:``,emphasis:`none`,label:``,retired:!1,shape:`box`,status:`neutral`,statusText:``}}},events:[]}}},P={name:`Every shape`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(4, 1fr); min-inline-size: 44rem; gap: 2rem; padding: 1rem">
  <cf-diagram-node label="Booking service" detail="Takes orders" icon="server"></cf-diagram-node>
  <cf-diagram-node shape="pill" label="Order arrives"></cf-diagram-node>
  <cf-diagram-node shape="diamond" label="In stock?"></cf-diagram-node>
  <cf-diagram-node shape="cylinder" label="Orders" detail="Database"></cf-diagram-node>
  <cf-diagram-node shape="tube" label="New orders" detail="Queue"></cf-diagram-node>
  <cf-diagram-node shape="document" label="Invoice" detail="PDF"></cf-diagram-node>
  <cf-diagram-node shape="stack" label="Warehouse staff" icon="users"></cf-diagram-node>
  <cf-diagram-node label="Payment company" emphasis="quiet" icon="external"></cf-diagram-node>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},F={name:`A system in colors of the brand, with states`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(3, 1fr); min-inline-size: 44rem; gap: 4rem 5rem; padding: 1.5rem 1rem">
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
  <cf-diagram-node
    id="system-note"
    shape="note"
    label="Note"
    detail="A person moves the last orders by hand."
    style="grid-column: 3"
  ></cf-diagram-node>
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
  <cf-connector from="system-old" to="system-note" line="dotted" arrows="none"></cf-connector>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},I={name:`A decision in a flow`,args:{innerHTML:`<div style="position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(4, 1fr); min-inline-size: 48rem; gap: 3rem 4rem; padding: 1rem">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "A system in colors of the brand, with states",
  "args": {
    "innerHTML": "<div style=\\"position: relative; display: grid; align-items: center; justify-items: center; grid-template-columns: repeat(3, 1fr); min-inline-size: 44rem; gap: 4rem 5rem; padding: 1.5rem 1rem\\">\\n  <cf-diagram-node\\n    id=\\"system-shop\\"\\n    label=\\"Shop\\"\\n    detail=\\"Website\\"\\n    icon=\\"globe\\"\\n    color=\\"1\\"\\n    status=\\"success\\"\\n    status-text=\\"Healthy\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"system-orders\\"\\n    label=\\"Orders\\"\\n    detail=\\"Service\\"\\n    icon=\\"server\\"\\n    color=\\"2\\"\\n    emphasis=\\"strong\\"\\n    status=\\"warning\\"\\n    status-text=\\"Slow\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"system-data\\"\\n    shape=\\"cylinder\\"\\n    label=\\"Order data\\"\\n    color=\\"5\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"system-pay\\"\\n    label=\\"Coinwell\\"\\n    detail=\\"Takes payments\\"\\n    emphasis=\\"quiet\\"\\n    badge=\\"New\\"\\n  >\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <circle\\n        cx=\\"9\\"\\n        cy=\\"12\\"\\n        r=\\"7\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-5)\\"\\n      />\\n      <circle\\n        cx=\\"16\\"\\n        cy=\\"12\\"\\n        r=\\"6\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-2)\\"\\n        fill-opacity=\\"0.8\\"\\n      />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node id=\\"system-queue\\" shape=\\"tube\\" label=\\"Shipments\\" color=\\"7\\"></cf-diagram-node>\\n  <cf-diagram-node id=\\"system-old\\" label=\\"Old warehouse\\" retired></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"system-note\\"\\n    shape=\\"note\\"\\n    label=\\"Note\\"\\n    detail=\\"A person moves the last orders by hand.\\"\\n    style=\\"grid-column: 3\\"\\n  ></cf-diagram-node>\\n  <cf-connector from=\\"system-shop\\" to=\\"system-orders\\" label=\\"Order\\"></cf-connector>\\n  <cf-connector from=\\"system-orders\\" to=\\"system-data\\" arrows=\\"both\\"></cf-connector>\\n  <cf-connector from=\\"system-shop\\" to=\\"system-pay\\"></cf-connector>\\n  <cf-connector from=\\"system-orders\\" to=\\"system-queue\\" line=\\"dashed\\"></cf-connector>\\n  <cf-connector\\n    from=\\"system-queue\\"\\n    to=\\"system-old\\"\\n    arrows=\\"none\\"\\n    state=\\"closed\\"\\n  ></cf-connector>\\n  <cf-connector from=\\"system-old\\" to=\\"system-note\\" line=\\"dotted\\" arrows=\\"none\\"></cf-connector>\\n</div>"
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
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,title:`Components/Diagram/Drawing title block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A drawing title block is a block with the project, status, date, and sheet number of a diagram sheet.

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
- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs).`,components:{},events:[]}}},V={name:`In review`,args:{innerHTML:`<div class="cf-drawing-title-block">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},H={name:`Approved`,args:{innerHTML:`<div class="cf-drawing-title-block">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},U={name:`Superseded sheet`,args:{innerHTML:`<div class="cf-drawing-title-block">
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
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}}})))()}var K=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>Z,default:()=>q}),q,J,Y,X,Z;function Q(){return(Q=e((()=>{n(),q={render:r,title:`Components/Diagram/Sequence diagram`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`What the diagram shows, in one sentence. A screen reader says it before the content.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-sequence-diagram slot ":{name:`default`,description:`The participants, and then the messages.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A sequence diagram shows who sends what to whom, in the order of time. Put a [`diagram-node`](?path=/docs/components-diagram-diagram-node--docs) in it for each participant, and then a `connector` for each message, in the order in which they happen. The diagram draws the line of each participant and places every message on it. A dashed connector is a reply. A participant is busy from a message to its reply, and the diagram shows that as a bar. A connector from a participant to itself is a step that it does alone. It scrolls sideways where it is wider than the page.\n\n`<cf-sequence-diagram>`"}},confection:{guidance:`## When to use

- Show which system or person sends what to whom, and in which order, such as a sign-in or a payment.
- Agree on the calls between systems before somebody builds them.

## When not to use

- The order of time does not matter, only what is joined to what: use [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs).
- People hand work to each other, with decisions on the way: use [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs) with \`lanes\`.
- Steps in one row: use [\`process-list\`](?path=/docs/components-content-process-list--docs) or [\`stepper\`](?path=/docs/components-navigation-stepper--docs).

## Content rules

1. Write the participants from the one that starts to the one that is asked last. Most messages then go from left to right.
2. Write the messages in the order in which they happen.
3. A message says what is asked or sent, in 1 to 4 words: "Charge the card". A reply says what comes back: "Paid".
4. Make each reply a dashed connector from the participant that was asked to the one that asked. The bar that shows a busy participant ends there.
5. Show 2 to 6 participants and at most about 15 messages. Split a longer sequence.
6. Number the messages with \`step\` when a text beside the diagram speaks of them.

## Accessibility

- 1.1.1 Non-text content: the participants are text, and each message is one sentence, such as "Customer to Shop, Pay". The label sums the diagram up.
- 1.3.2 Meaningful sequence: a screen reader reads the messages in the order in which they happen.
- 1.4.1 Use of color: a reply is dashed, and a busy participant has a bar. Color never carries it alone.
- 1.4.10 Reflow: the diagram needs two dimensions, so it scrolls sideways in its own area and the page does not.
- 2.1.1 Keyboard: the area takes the focus when it scrolls, so the arrow keys move it.
- ARIA pattern: none.

## Related items

- [\`diagram-node\`](?path=/docs/components-diagram-diagram-node--docs): a participant.
- [\`connector\`](?path=/docs/components-diagram-connector--docs): a message.
- [\`diagram-canvas\`](?path=/docs/components-diagram-diagram-canvas--docs): how the same systems are joined.`,components:{"cf-sequence-diagram":{attributes:{label:`label`},defaults:{label:``}}},events:[]}}},J={name:`A payment between two companies`,args:{label:`A customer pays in the shop. The shop asks the payment company, which checks the card.`,innerHTML:`<cf-diagram-node id="pay-customer" label="Customer" icon="person"></cf-diagram-node>
<cf-diagram-node
  id="pay-shop"
  label="Brightcart"
  detail="Online shop"
  color="2"
>
  <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
    <rect
      width="24"
      height="24"
      rx="6"
      fill="var(--cf-color-dataviz-categorical-2)"
    />
    <path d="M6 8h12l-1.5 8h-9z" fill="white" />
  </svg>
</cf-diagram-node>
<cf-diagram-node id="pay-company" label="Coinwell" detail="Payments" color="5">
  <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="9" cy="12" r="7" fill="var(--cf-color-dataviz-categorical-5)" />
    <circle
      cx="16"
      cy="12"
      r="6"
      fill="var(--cf-color-dataviz-categorical-4)"
      fill-opacity="0.85"
    />
  </svg>
</cf-diagram-node>
<cf-connector from="pay-customer" to="pay-shop" step="1" label="Pay"></cf-connector>
<cf-connector
  from="pay-shop"
  to="pay-company"
  step="2"
  label="Charge the card"
  color="2"
></cf-connector>
<cf-connector
  from="pay-company"
  to="pay-company"
  step="3"
  label="Check the card"
  color="5"
></cf-connector>
<cf-connector
  from="pay-company"
  to="pay-shop"
  step="4"
  label="Paid"
  line="dashed"
  color="5"
></cf-connector>
<cf-connector
  from="pay-shop"
  to="pay-customer"
  step="5"
  label="Receipt"
  line="dashed"
  color="2"
></cf-connector>`},parameters:{confection:{tag:`cf-sequence-diagram`}}},Y={name:`A sign-in through four systems`,args:{label:`A person opens the booking app, signs in, and gets the page.`,innerHTML:`<cf-diagram-node id="sign-person" label="Employee" icon="person"></cf-diagram-node>
<cf-diagram-node id="sign-browser" label="Browser" icon="globe"></cf-diagram-node>
<cf-diagram-node id="sign-service" label="Sign-in service" icon="shield"></cf-diagram-node>
<cf-diagram-node id="sign-app" label="Booking app" icon="server"></cf-diagram-node>
<cf-connector from="sign-person" to="sign-browser" label="Open the app"></cf-connector>
<cf-connector from="sign-browser" to="sign-app" label="Ask for the page"></cf-connector>
<cf-connector
  from="sign-app"
  to="sign-browser"
  label="Sign in first"
  line="dashed"
></cf-connector>
<cf-connector from="sign-browser" to="sign-service" label="Name and password"></cf-connector>
<cf-connector from="sign-service" to="sign-browser" label="Token" line="dashed"></cf-connector>
<cf-connector from="sign-browser" to="sign-app" label="Page, with token"></cf-connector>
<cf-connector from="sign-app" to="sign-app" label="Check the token"></cf-connector>
<cf-connector from="sign-app" to="sign-browser" label="Page" line="dashed"></cf-connector>
<cf-connector
  from="sign-browser"
  to="sign-person"
  label="Show the page"
  line="dashed"
></cf-connector>`},parameters:{confection:{tag:`cf-sequence-diagram`}}},X={name:`A message that does not arrive`,args:{label:`The shop saves an order, but the message to the warehouse is lost.`,innerHTML:`<cf-diagram-node id="lost-shop" label="Shop" icon="bag"></cf-diagram-node>
<cf-diagram-node id="lost-data" shape="cylinder" label="Orders"></cf-diagram-node>
<cf-diagram-node id="lost-store" label="Warehouse" icon="server"></cf-diagram-node>
<cf-connector from="lost-shop" to="lost-data" label="Save the order"></cf-connector>
<cf-connector from="lost-data" to="lost-shop" label="Saved" line="dashed"></cf-connector>
<cf-connector
  from="lost-shop"
  to="lost-store"
  label="Pack the order"
  state="broken"
></cf-connector>`},parameters:{confection:{tag:`cf-sequence-diagram`}}},Z=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "A payment between two companies",
  "args": {
    "label": "A customer pays in the shop. The shop asks the payment company, which checks the card.",
    "innerHTML": "<cf-diagram-node id=\\"pay-customer\\" label=\\"Customer\\" icon=\\"person\\"></cf-diagram-node>\\n<cf-diagram-node\\n  id=\\"pay-shop\\"\\n  label=\\"Brightcart\\"\\n  detail=\\"Online shop\\"\\n  color=\\"2\\"\\n>\\n  <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n    <rect\\n      width=\\"24\\"\\n      height=\\"24\\"\\n      rx=\\"6\\"\\n      fill=\\"var(--cf-color-dataviz-categorical-2)\\"\\n    />\\n    <path d=\\"M6 8h12l-1.5 8h-9z\\" fill=\\"white\\" />\\n  </svg>\\n</cf-diagram-node>\\n<cf-diagram-node id=\\"pay-company\\" label=\\"Coinwell\\" detail=\\"Payments\\" color=\\"5\\">\\n  <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n    <circle cx=\\"9\\" cy=\\"12\\" r=\\"7\\" fill=\\"var(--cf-color-dataviz-categorical-5)\\" />\\n    <circle\\n      cx=\\"16\\"\\n      cy=\\"12\\"\\n      r=\\"6\\"\\n      fill=\\"var(--cf-color-dataviz-categorical-4)\\"\\n      fill-opacity=\\"0.85\\"\\n    />\\n  </svg>\\n</cf-diagram-node>\\n<cf-connector from=\\"pay-customer\\" to=\\"pay-shop\\" step=\\"1\\" label=\\"Pay\\"></cf-connector>\\n<cf-connector\\n  from=\\"pay-shop\\"\\n  to=\\"pay-company\\"\\n  step=\\"2\\"\\n  label=\\"Charge the card\\"\\n  color=\\"2\\"\\n></cf-connector>\\n<cf-connector\\n  from=\\"pay-company\\"\\n  to=\\"pay-company\\"\\n  step=\\"3\\"\\n  label=\\"Check the card\\"\\n  color=\\"5\\"\\n></cf-connector>\\n<cf-connector\\n  from=\\"pay-company\\"\\n  to=\\"pay-shop\\"\\n  step=\\"4\\"\\n  label=\\"Paid\\"\\n  line=\\"dashed\\"\\n  color=\\"5\\"\\n></cf-connector>\\n<cf-connector\\n  from=\\"pay-shop\\"\\n  to=\\"pay-customer\\"\\n  step=\\"5\\"\\n  label=\\"Receipt\\"\\n  line=\\"dashed\\"\\n  color=\\"2\\"\\n></cf-connector>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-sequence-diagram"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "A sign-in through four systems",
  "args": {
    "label": "A person opens the booking app, signs in, and gets the page.",
    "innerHTML": "<cf-diagram-node id=\\"sign-person\\" label=\\"Employee\\" icon=\\"person\\"></cf-diagram-node>\\n<cf-diagram-node id=\\"sign-browser\\" label=\\"Browser\\" icon=\\"globe\\"></cf-diagram-node>\\n<cf-diagram-node id=\\"sign-service\\" label=\\"Sign-in service\\" icon=\\"shield\\"></cf-diagram-node>\\n<cf-diagram-node id=\\"sign-app\\" label=\\"Booking app\\" icon=\\"server\\"></cf-diagram-node>\\n<cf-connector from=\\"sign-person\\" to=\\"sign-browser\\" label=\\"Open the app\\"></cf-connector>\\n<cf-connector from=\\"sign-browser\\" to=\\"sign-app\\" label=\\"Ask for the page\\"></cf-connector>\\n<cf-connector\\n  from=\\"sign-app\\"\\n  to=\\"sign-browser\\"\\n  label=\\"Sign in first\\"\\n  line=\\"dashed\\"\\n></cf-connector>\\n<cf-connector from=\\"sign-browser\\" to=\\"sign-service\\" label=\\"Name and password\\"></cf-connector>\\n<cf-connector from=\\"sign-service\\" to=\\"sign-browser\\" label=\\"Token\\" line=\\"dashed\\"></cf-connector>\\n<cf-connector from=\\"sign-browser\\" to=\\"sign-app\\" label=\\"Page, with token\\"></cf-connector>\\n<cf-connector from=\\"sign-app\\" to=\\"sign-app\\" label=\\"Check the token\\"></cf-connector>\\n<cf-connector from=\\"sign-app\\" to=\\"sign-browser\\" label=\\"Page\\" line=\\"dashed\\"></cf-connector>\\n<cf-connector\\n  from=\\"sign-browser\\"\\n  to=\\"sign-person\\"\\n  label=\\"Show the page\\"\\n  line=\\"dashed\\"\\n></cf-connector>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-sequence-diagram"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "A message that does not arrive",
  "args": {
    "label": "The shop saves an order, but the message to the warehouse is lost.",
    "innerHTML": "<cf-diagram-node id=\\"lost-shop\\" label=\\"Shop\\" icon=\\"bag\\"></cf-diagram-node>\\n<cf-diagram-node id=\\"lost-data\\" shape=\\"cylinder\\" label=\\"Orders\\"></cf-diagram-node>\\n<cf-diagram-node id=\\"lost-store\\" label=\\"Warehouse\\" icon=\\"server\\"></cf-diagram-node>\\n<cf-connector from=\\"lost-shop\\" to=\\"lost-data\\" label=\\"Save the order\\"></cf-connector>\\n<cf-connector from=\\"lost-data\\" to=\\"lost-shop\\" label=\\"Saved\\" line=\\"dashed\\"></cf-connector>\\n<cf-connector\\n  from=\\"lost-shop\\"\\n  to=\\"lost-store\\"\\n  label=\\"Pack the order\\"\\n  state=\\"broken\\"\\n></cf-connector>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-sequence-diagram"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}export{i as connector_stories_exports,d as diagram_canvas_stories_exports,v as diagram_group_stories_exports,T as diagram_legend_stories_exports,M as diagram_node_stories_exports,z as drawing_title_block_stories_exports,u as init_connector_stories,_ as init_diagram_canvas_stories,w as init_diagram_group_stories,j as init_diagram_legend_stories,R as init_diagram_node_stories,G as init_drawing_title_block_stories,Q as init_sequence_diagram_stories,K as sequence_diagram_stories_exports};