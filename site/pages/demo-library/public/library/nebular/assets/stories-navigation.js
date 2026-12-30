import{__esmMin as t,__exportAll as e}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as o,showSample as f}from"./library.js";var ee=e({Sample1:()=>n,Sample2:()=>r,Sample3:()=>i,__namedExportsOrder:()=>ie,default:()=>re}),re,n,r,i,ie;function a(){return(a=t((()=>{o(),re={render:f,id:`components-navigation-bottom-navigation`,title:`Components/Navigation/Bottom navigation: cf-bottom-navigation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The sections to show, as a list.`,table:{category:`Settings`,type:{summary:`BottomNavigationItem[]`,detail:`export interface BottomNavigationItem {
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
  readonly current?: boolean;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the navigation. Without it, the text `main` of the language of the page: "Main" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-bottom-navigation event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-bottom-navigation event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-bottom-navigation event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-bottom-navigation event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-bottom-navigation event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{docs:{description:{component:"Links to the 3 to 5 main sections of an application on a phone, each with an icon and a name. The bar stays at the bottom edge of the window while the page scrolls, and it takes its own room at the end of the page, so it never hides the last lines. Place it last in the page. Each item is `{ label, href, icon, current }`.\n\n`<cf-bottom-navigation>`"}},confection:{title:`Bottom navigation`,guidance:`## When to use

- An application that people use on a phone has 3 to 5 main sections, and people move between them often.

## When not to use

- The window is wide: show [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs) or [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs) there, and hide this bar. A page shows one of them at a time.
- There are more than 5 sections: use [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs), which folds into a menu.
- The entries do something on the page, such as save or share: use [\`button-group\`](?path=/docs/components-actions-button-group--docs).
- It is a public website that people visit once: the links in the header are enough.

## Content rules

1. Use 3 to 5 entries, with the most used one first. Their order and number stay the same on every page.
2. Use one short word for each name: "Reports". A long name takes a second line and makes the whole bar higher.
3. Choose an icon that fits the section, and use each icon once.
4. Mark exactly one entry as \`current\`. A page inside a section marks that section.
5. Place the bar last in the page, outside any part that scrolls on its own. On a page that can be shorter than the window, make the container a column that fills the window: \`display: flex; flex-direction: column; min-block-size: 100dvh\`.

## Accessibility

- 1.4.1 Use of color: the current section has a bar at its edge, a background, and a bold name.
- 1.4.10 Reflow: at 320 px, 5 entries fit next to each other, and a long name takes more lines.
- 2.4.11 Focus not obscured: give the page \`scroll-padding-block-end: 5rem\`, so a focused control scrolls to a place above the bar.
- 2.5.8 Target size: each link is at least 44 px high and fills its share of the width.
- 3.2.3 Consistent navigation: the entries keep their place on every page.
- 4.1.2 Name, role, value: the bar is a navigation landmark with a name, and the current link has \`aria-current="page"\`.

## Events

Listen on the \`<cf-bottom-navigation>\` itself:

\`\`\`js
document.querySelector('cf-bottom-navigation').addEventListener('cf-blur', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs): the main sections in a wide window.
- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): the pages of one section.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): views of the same page.
- [\`button-group\`](?path=/docs/components-actions-button-group--docs): actions on the page.`,components:{"cf-bottom-navigation":{attributes:{label:`label`},defaults:{items:[]}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},n={name:`Five sections`,args:{items:[{label:`Home`,href:`#home`,icon:`home`},{label:`Projects`,href:`#projects`,icon:`folder`,current:!0},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Team`,href:`#team`,icon:`users`},{label:`Settings`,href:`#settings`,icon:`settings`}],innerHTML:``},parameters:{confection:{tag:`cf-bottom-navigation`}}},r={name:`Three sections, named`,args:{items:[{label:`Open`,href:`#open`,icon:`folder-open`,current:!0},{label:`Receipts`,href:`#receipts`,icon:`receipt`},{label:`History`,href:`#history`,icon:`history`}],label:`Orders`,innerHTML:``},parameters:{confection:{tag:`cf-bottom-navigation`}}},i={name:`Long names`,args:{items:[{label:`Home`,href:`#home`,icon:`home`,current:!0},{label:`Open requests`,href:`#requests`,icon:`document`},{label:`Payments`,href:`#payments`,icon:`receipt`},{label:`Account settings`,href:`#account`,icon:`settings`}],innerHTML:``},parameters:{confection:{tag:`cf-bottom-navigation`}}},ie=[`Sample1`,`Sample2`,`Sample3`],n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  "name": "Five sections",
  "args": {
    "items": [
      {
        "label": "Home",
        "href": "#home",
        "icon": "home"
      },
      {
        "label": "Projects",
        "href": "#projects",
        "icon": "folder",
        "current": true
      },
      {
        "label": "Reports",
        "href": "#reports",
        "icon": "chart"
      },
      {
        "label": "Team",
        "href": "#team",
        "icon": "users"
      },
      {
        "label": "Settings",
        "href": "#settings",
        "icon": "settings"
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-bottom-navigation"
    }
  }
}`,...n.parameters?.docs?.source}}},r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  "name": "Three sections, named",
  "args": {
    "items": [
      {
        "label": "Open",
        "href": "#open",
        "icon": "folder-open",
        "current": true
      },
      {
        "label": "Receipts",
        "href": "#receipts",
        "icon": "receipt"
      },
      {
        "label": "History",
        "href": "#history",
        "icon": "history"
      }
    ],
    "label": "Orders",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-bottom-navigation"
    }
  }
}`,...r.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Long names",
  "args": {
    "items": [
      {
        "label": "Home",
        "href": "#home",
        "icon": "home",
        "current": true
      },
      {
        "label": "Open requests",
        "href": "#requests",
        "icon": "document"
      },
      {
        "label": "Payments",
        "href": "#payments",
        "icon": "receipt"
      },
      {
        "label": "Account settings",
        "href": "#account",
        "icon": "settings"
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-bottom-navigation"
    }
  }
}`,...i.parameters?.docs?.source}}}})))()}var te=e({Sample1:()=>s,Sample2:()=>c,Sample3:()=>l,__namedExportsOrder:()=>u,default:()=>ae}),ae,s,c,l,u;function d(){return(d=t((()=>{o(),ae={render:f,id:`components-navigation-breadcrumb`,title:`Components/Navigation/Breadcrumb: cf-breadcrumb cf-breadcrumb-item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The accessible name of the breadcrumb, read by a screen reader. Without it, the text `breadcrumb` of the language of the page: "Breadcrumb" in English.',table:{category:`Settings`,type:{summary:`string`}}},trail:{control:`object`,name:`trail`,description:`Set this array of { text, href } instead of the child tags. The last entry has no href.`,table:{category:`Settings`,type:{summary:`BreadcrumbLevel[]`,detail:`export interface BreadcrumbLevel {
  readonly text: string;
  readonly href?: string;
}`},defaultValue:{summary:`[]`}}},"cf-breadcrumb slot ":{name:`default`,description:"The levels of the trail, as `cf-breadcrumb-item` tags, in order.",control:!1,table:{category:`Slots`}},"cf-breadcrumb event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-breadcrumb event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-breadcrumb event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-breadcrumb event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-breadcrumb event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-breadcrumb-item href":{control:!1,name:`href`,description:`The address the link opens.`,table:{category:`Settings of cf-breadcrumb-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-breadcrumb-item slot ":{name:`default`,description:`The text of the level.`,control:!1,table:{category:`Slots of cf-breadcrumb-item`}}},parameters:{docs:{description:{component:"A breadcrumb is a trail of links from the home page to the current page. Each level is a `cf-breadcrumb-item` between the tags. The last item has no `href`: it is the current page. A narrow container shows one link back to the parent page instead of the trail.\n\n`<cf-breadcrumb>` `<cf-breadcrumb-item>`"}},confection:{title:`Breadcrumb`,guidance:`## When to use

- A site or application has 3 or more levels of pages, such as accounts, projects, and a single project.
- The user arrives on a deep page from search or a shared link and needs to find the parent pages.

## When not to use

- The pages are peers on one level, such as the views of a single project: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- The user moves through a sequence of steps: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
- The site has 1 or 2 levels: use a single [\`link\`](?path=/docs/components-actions-link--docs) back to the parent.
- The user moves between pages of results: use [\`pagination\`](?path=/docs/components-navigation-pagination--docs).

## Content rules

1. Link text is the page title, shortened to a name: "Projects", not "All projects in your account".
2. The first item is "Home". It links to the home page of the site or application.
3. The last item repeats the title of the current page.
4. Use sentence case. A proper name keeps its capitals: "Harbor Supply Company".
5. The back link says "Back to" and the parent's name: "Back to Projects".
6. Do not add a final separator or a trailing link for the current page.

## Accessibility

- 1.3.1 Info and relationships: the trail is an ordered list inside a \`nav\` with the label "Breadcrumb".
- 1.4.1 Use of color: links are underlined, and the current item is semibold plain text.
- 1.4.3 Contrast (minimum): link and current text meet 4.5:1 on the canvas and on a card in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the surface.
- 2.5.8 Target size (minimum): every link is at least 24 px tall, and the back link is 40 px tall.
- 4.1.2 Name, role, value: the current item sets \`aria-current="page"\`. Separators are drawn with CSS and are not in the accessibility tree.
- ARIA pattern: Breadcrumb (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-breadcrumb>\` itself:

\`\`\`js
document.querySelector('cf-breadcrumb').addEventListener('cf-blur', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`link\`](?path=/docs/components-actions-link--docs): the back link and the trail links are links.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): peers on one level.
- [\`pagination\`](?path=/docs/components-navigation-pagination--docs): moves between pages of results.
- [\`band\`](?path=/docs/components-layout-primitives-band--docs): the breadcrumb sits below the band of the header, above the page title.`,components:{"cf-breadcrumb":{attributes:{label:`label`},defaults:{trail:[]}},"cf-breadcrumb-item":{attributes:{href:`href`},defaults:{href:``}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},s={name:`Trail as a setting`,args:{trail:[{text:`Home`,href:`#home`},{text:`Projects`,href:`#projects`},{text:`Storefront`,href:`#storefront`},{text:`Budget`}],innerHTML:``},parameters:{confection:{tag:`cf-breadcrumb`}}},c={name:`Trail as items, with a label`,args:{trail:[],label:`You are here`,innerHTML:`<cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item>
<cf-breadcrumb-item href="#reports">Reports</cf-breadcrumb-item>
<cf-breadcrumb-item>Quarterly summary</cf-breadcrumb-item>`},parameters:{confection:{tag:`cf-breadcrumb`}}},l={name:`Short trail`,args:{trail:[{text:`Dashboard`,href:`#dashboard`},{text:`Settings`}],innerHTML:``},parameters:{confection:{tag:`cf-breadcrumb`}}},u=[`Sample1`,`Sample2`,`Sample3`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Trail as a setting",
  "args": {
    "trail": [
      {
        "text": "Home",
        "href": "#home"
      },
      {
        "text": "Projects",
        "href": "#projects"
      },
      {
        "text": "Storefront",
        "href": "#storefront"
      },
      {
        "text": "Budget"
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-breadcrumb"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Trail as items, with a label",
  "args": {
    "trail": [],
    "label": "You are here",
    "innerHTML": "<cf-breadcrumb-item href=\\"#home\\">Home</cf-breadcrumb-item>\\n<cf-breadcrumb-item href=\\"#reports\\">Reports</cf-breadcrumb-item>\\n<cf-breadcrumb-item>Quarterly summary</cf-breadcrumb-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-breadcrumb"
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  "name": "Short trail",
  "args": {
    "trail": [
      {
        "text": "Dashboard",
        "href": "#dashboard"
      },
      {
        "text": "Settings"
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-breadcrumb"
    }
  }
}`,...l.parameters?.docs?.source}}}})))()}var ne=e({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>oe}),oe,p,m,h,g;function _(){return(_=t((()=>{o(),oe={render:f,id:`components-navigation-context-menu`,title:`Components/Navigation/Context menu: cf-context-menu`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`Entry[]`,detail:`export interface Entry {
  readonly label: string;
  /** The address that the entry leads to. An entry without one is a button, and the page listens for the choice. */
  readonly href?: string;
  readonly icon?: IconName;
  /** What the choice reports. Without it, the label. */
  readonly value?: string;
  /** The page that is open now. */
  readonly current?: boolean;
  readonly disabled?: boolean;
  /** For an action that cannot be undone, such as a deletion. */
  readonly warning?: boolean;
  /** Draws a line above the entry. */
  readonly divider?: boolean;
  /** Words above the entry, which name the entries from this one to the next heading or line. */
  readonly heading?: string;
  /** The keys of an action, at the end of the entry. The page listens for them. */
  readonly shortcut?: string;
  /** An entry that a person checks: any number of the entries with a checkbox, or one of the entries with a radio between two headings or lines. */
  readonly type?: 'checkbox' | 'radio';
  readonly checked?: boolean;
  /** The entries below this one. */
  readonly children?: readonly Entry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the menu. Without it, the text `actions` of the language of the page: "Actions" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-context-menu slot ":{name:`default`,description:`The content whose rows or items open the menu.`,control:!1,table:{category:`Slots`}},"cf-context-menu event cf-open":{name:`cf-open`,description:"Before the menu opens. Cancelable. `detail.context` is the `data-context` value of the target.",control:!1,table:{category:`Events`,type:{summary:`{ context: string; }`}}},"cf-context-menu event cf-select":{name:`cf-select`,description:"The user chose an item. `detail.value` is the item's value and `detail.context` is the context.",control:!1,table:{category:`Events`,type:{summary:`EntryChoice & { context: string; }`}}}},parameters:{docs:{description:{component:"A menu of actions that opens on a row or item by right click, Shift+F10, or the Menu key. It is a shortcut: every action must also be available from a visible control. Each entry of `items` is `{ label, value, icon, href, current, warning, disabled, divider, heading, shortcut, type, checked, children }`. An item with `children` opens a submenu. Mark the rows or items that open the menu with a `data-context` attribute: its value comes back in `detail.context`. `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.\n\n`<cf-context-menu>`"}},confection:{title:`Context menu`,guidance:`## When to use

- Expert users work in dense lists, such as a table of service projects, and want actions at the place they are working.
- The same actions are also available in another visible control, such as a row actions button.

## When not to use

- The actions are the only way to reach a function: a context menu is a shortcut and is never the only path. Add a visible control, such as [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) on the row.
- The user is on a touch device with no right click: provide the visible control.
- The menu is for the whole page: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).

## Content rules

1. Each item starts with a verb and names the result: "Open project", "Copy project ID", "Delete project".
2. Use sentence case and no final period. Keep the label to 1 to 4 words.
3. Put the most used items first and destructive items last, below a divider.
4. Use at most 7 items. A destructive item opens a [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
5. Headings, shortcuts, submenus and items that a person checks follow the rules of [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).

## Accessibility

- 1.4.3 Contrast (minimum): item text meets 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: Shift+F10 and the Menu key open the menu, so the shortcut is not pointer only.
- 2.4.3 Focus order: focus moves into the menu on open and returns to the opening element on close.
- 2.4.7 Focus visible: the focus ring sits inside the item and meets 3:1.
- 2.5.1 Pointer gestures: the right click has an equivalent single-pointer path through the visible control.
- 2.5.8 Target size (minimum): every item is at least 40 px tall.
- 4.1.2 Name, role, value: the menu has \`role="menu"\` and an accessible name. Items have \`role="menuitem"\`, or \`menuitemcheckbox\` or \`menuitemradio\` with \`aria-checked\`.
- ARIA pattern: Menu (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-context-menu>\` itself:

\`\`\`js
document.querySelector('cf-context-menu').addEventListener('cf-open', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): the visible control with the same actions.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): rows that open a context menu.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a destructive item.`,components:{"cf-context-menu":{attributes:{label:`label`,open:`open`},defaults:{items:[],open:!1}}},events:[`cf-open`,`cf-select`]}}},p={name:`Menu with five actions, opens by right click`,args:{items:[{label:`Open`,value:`open`,icon:`folder-open`},{label:`Rename`,value:`rename`,icon:`edit`,shortcut:`F2`},{label:`Copy link`,value:`copy`,icon:`link`,divider:!0},{label:`Archive`,value:`archive`,icon:`archive`,disabled:!0},{label:`Delete`,value:`delete`,icon:`trash`,warning:!0}],open:!1,label:`File actions`,innerHTML:`<p data-context="file-1">
  Right click this row to open the menu: budget-2026.csv
</p>`},parameters:{confection:{tag:`cf-context-menu`}}},m={name:`Menu with a short list, opens by right click`,args:{items:[{label:`Open`,value:`open`,icon:`folder-open`},{label:`Rename`,value:`rename`,icon:`edit`,shortcut:`F2`}],open:!1,innerHTML:`<p data-context="note-1">
  Right click this row to open the menu: Meeting notes
</p>`},parameters:{confection:{tag:`cf-context-menu`}}},h={name:`Menu on an invoice row, opens by right click`,args:{items:[{label:`Open`,value:`open`,icon:`folder-open`},{label:`Rename`,value:`rename`,icon:`edit`,shortcut:`F2`},{label:`Copy link`,value:`copy`,icon:`link`,divider:!0},{label:`Archive`,value:`archive`,icon:`archive`,disabled:!0},{label:`Delete`,value:`delete`,icon:`trash`,warning:!0},{label:`Paid`,value:`paid`,type:`checkbox`,checked:!0,heading:`Status`,divider:!0}],open:!1,label:`Row actions`,innerHTML:`<p data-context="row-1">Right click this row to open the menu: Invoice 1001</p>`},parameters:{confection:{tag:`cf-context-menu`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Menu with five actions, opens by right click",
  "args": {
    "items": [
      {
        "label": "Open",
        "value": "open",
        "icon": "folder-open"
      },
      {
        "label": "Rename",
        "value": "rename",
        "icon": "edit",
        "shortcut": "F2"
      },
      {
        "label": "Copy link",
        "value": "copy",
        "icon": "link",
        "divider": true
      },
      {
        "label": "Archive",
        "value": "archive",
        "icon": "archive",
        "disabled": true
      },
      {
        "label": "Delete",
        "value": "delete",
        "icon": "trash",
        "warning": true
      }
    ],
    "open": false,
    "label": "File actions",
    "innerHTML": "<p data-context=\\"file-1\\">\\n  Right click this row to open the menu: budget-2026.csv\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-context-menu"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Menu with a short list, opens by right click",
  "args": {
    "items": [
      {
        "label": "Open",
        "value": "open",
        "icon": "folder-open"
      },
      {
        "label": "Rename",
        "value": "rename",
        "icon": "edit",
        "shortcut": "F2"
      }
    ],
    "open": false,
    "innerHTML": "<p data-context=\\"note-1\\">\\n  Right click this row to open the menu: Meeting notes\\n</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-context-menu"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Menu on an invoice row, opens by right click",
  "args": {
    "items": [
      {
        "label": "Open",
        "value": "open",
        "icon": "folder-open"
      },
      {
        "label": "Rename",
        "value": "rename",
        "icon": "edit",
        "shortcut": "F2"
      },
      {
        "label": "Copy link",
        "value": "copy",
        "icon": "link",
        "divider": true
      },
      {
        "label": "Archive",
        "value": "archive",
        "icon": "archive",
        "disabled": true
      },
      {
        "label": "Delete",
        "value": "delete",
        "icon": "trash",
        "warning": true
      },
      {
        "label": "Paid",
        "value": "paid",
        "type": "checkbox",
        "checked": true,
        "heading": "Status",
        "divider": true
      }
    ],
    "open": false,
    "label": "Row actions",
    "innerHTML": "<p data-context=\\"row-1\\">Right click this row to open the menu: Invoice 1001</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-context-menu"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var se=e({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ce,default:()=>v}),v,y,b,x,ce;function le(){return(le=t((()=>{o(),v={render:f,id:`components-navigation-dropdown-menu`,title:`Components/Navigation/Dropdown menu: cf-dropdown-menu`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`start`,`end`],name:`align`,description:`The edge of the trigger that the menu lines up with: start or end.`,table:{category:`Settings`,type:{summary:`MenuAlign`,detail:`export type MenuAlign = 'start' | 'end';`},defaultValue:{summary:`"start"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Turns the menu off: it cannot be used and the keyboard skips it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},iconStart:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:'The icon before the label. With `show="icon"` it is the icon of the button.',table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`Entry[]`,detail:`export interface Entry {
  readonly label: string;
  /** The address that the entry leads to. An entry without one is a button, and the page listens for the choice. */
  readonly href?: string;
  readonly icon?: IconName;
  /** What the choice reports. Without it, the label. */
  readonly value?: string;
  /** The page that is open now. */
  readonly current?: boolean;
  readonly disabled?: boolean;
  /** For an action that cannot be undone, such as a deletion. */
  readonly warning?: boolean;
  /** Draws a line above the entry. */
  readonly divider?: boolean;
  /** Words above the entry, which name the entries from this one to the next heading or line. */
  readonly heading?: string;
  /** The keys of an action, at the end of the entry. The page listens for them. */
  readonly shortcut?: string;
  /** An entry that a person checks: any number of the entries with a checkbox, or one of the entries with a radio between two headings or lines. */
  readonly type?: 'checkbox' | 'radio';
  readonly checked?: boolean;
  /** The entries below this one. */
  readonly children?: readonly Entry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The text of the button that opens the menu. Without it, the text `actions` of the language of the page: "Actions" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},show:{control:`select`,options:[`both`,`icon`,`label`],name:`show`,description:`What the button shows: both, icon, or label. The label stays the accessible name.`,table:{category:`Settings`,type:{summary:`ButtonShow`,detail:`export type ButtonShow = 'both' | 'icon' | 'label';`},defaultValue:{summary:`"both"`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the button that opens the menu: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},variant:{control:`select`,options:[`plain`,`primary`,`secondary`,`tertiary`],name:`variant`,description:"The look of the button that opens the menu: primary, secondary, tertiary, or plain. Plain has no frame, fill or padding: for content of the `trigger` slot that brings its own look.",table:{category:`Settings`,type:{summary:`MenuButtonVariant | 'plain'`,detail:`export type MenuButtonVariant = 'primary' | 'secondary' | 'tertiary';`},defaultValue:{summary:`"secondary"`}}},"cf-dropdown-menu slot header":{name:`header`,description:`Content above the items of the open menu.`,control:!1,table:{category:`Slots`}},"cf-dropdown-menu slot trigger":{name:`trigger`,description:"What the button holds, in place of its label, icon and chevron. Give the button a `label` when this content has no text.",control:!1,table:{category:`Slots`}},"cf-dropdown-menu event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-dropdown-menu event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-dropdown-menu event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-dropdown-menu event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-dropdown-menu event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-dropdown-menu event cf-select":{name:`cf-select`,description:"When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. `detail.checked` says whether an item with a `type` is now checked.",control:!1,table:{category:`Events`,type:{summary:`EntryChoice`}}}},parameters:{docs:{description:{component:'A button that opens a list of actions. Follows the Menu Button pattern of the WAI-ARIA Authoring Practices. The button shows its label and a chevron. `icon-start` puts an icon before the label, and `show="icon"` shows only the icon: 3 dots when there is no other. With `icon-start="menu"`, for the navigation of a narrow header, the button is named "Menu" and its icon becomes a cross while the menu is open. Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens a submenu. `divider: true` draws a line above the item. `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open. What opens the menu can be anything: an element with `slot="trigger"` takes the place of the label, the icon and the chevron inside the button, such as an avatar and a name. `variant="plain"` then takes the frame, the fill and the padding of a button away, so the element is all that shows. An element with `slot="header"` shows above the items, such as the name and the account of the person who is signed in.\n\n`<cf-dropdown-menu>`'}},confection:{title:`Dropdown menu`,guidance:'## When to use\n\n- A page, card, or table row has 3 or more related actions and only room for one control, such as "View details", "Export", and "Delete project" on a table row.\n- A header has no room for its navigation: a menu with `icon-start="menu"` holds the links.\n- A secondary action set belongs next to a primary action, such as "More actions" next to "Save".\n- Something other than a button with a label opens a menu, such as the avatar and the name of the person who is signed in: put it in the `trigger` slot, and set `variant="plain"` when it brings its own look.\n\n## When not to use\n\n- There is 1 action, or 2 actions that fit on the screen: use [`button`](?path=/docs/components-actions-button--docs) or [`button-group`](?path=/docs/components-actions-button-group--docs).\n- The user chooses a value for a form field: use [`select`](?path=/docs/components-inputs-select--docs).\n- The items go to other pages, and there is room to show them: give the same list to [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs) or [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs).\n- The list is long, needs search, or holds more than 10 items: use a [`combobox`](?path=/docs/components-inputs-combobox--docs) or a dedicated page.\n- The content is not a list of actions, such as a form or a description: use [`popover`](?path=/docs/components-overlays-popover--docs).\n\n## Content rules\n\n1. The trigger label names the group: "Actions", "More actions", "Export". A trigger with `show="icon"` has an accessible name that names the object: "Actions for storefront-prod".\n2. Content in the `trigger` slot that has no text, such as an avatar alone, needs a `label` that names the menu: "Account of Jordan Rivera". Content in the [`header`](?path=/docs/examples-navigation-header--docs) slot says whose menu it is, in 1 or 2 lines, and holds nothing to press.\n3. Each item starts with a verb and names the result: "View details", "Export CSV", "Delete project".\n4. Use sentence case and no final period. Keep the label to 1 to 4 words.\n5. Put the most used items first and destructive items last, below a divider.\n6. Use at most 7 items. Use an icon on every item or on none.\n7. A destructive item opens a [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs). The menu does not delete on its own.\n8. Give each group of more than 2 items a short heading: "Columns", "Order". Keep items that a person checks in a group of their own.\n9. Use `type: \'checkbox\'` for settings that go on and off, and `type: \'radio\'` for one choice out of a few. Name the setting, not the action: "Show totals".\n10. Use a submenu for choices of one kind, such as file formats, with at most 7 items. Name it so that the item and the choice read together: "Export as", then "PDF". A menu with a submenu does not scroll, so keep it to 10 items.\n11. Show a `shortcut` only when the page listens for those keys. The menu shows the text and does nothing with the keys.\n\n### The entries\n\n`items` is a list of entries, and it is the same list in `dropdown-menu`, [`context-menu`](?path=/docs/components-navigation-context-menu--docs), [`menubar`](?path=/docs/components-navigation-menubar--docs), [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs) and [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs). So one list can stand at the side of a wide page and open from a button on a narrow one.\n\n| Field                         | What it does                                                                              |\n| ----------------------------- | ----------------------------------------------------------------------------------------- |\n| `label`                       | The words of the entry.                                                                   |\n| `href`                        | The address that it leads to. Without one, the entry is a button.                         |\n| `value`                       | What [`cf-select`](?path=/docs/components-inputs-select--docs) reports when a person chooses the entry. Without it, the label.          |\n| [`icon`](?path=/docs/components-media-icon--docs)                        | An icon before the words.                                                                 |\n| `current`                     | Marks the page that is open now.                                                          |\n| `disabled`                    | Keeps the entry in its place, and lets nobody choose it.                                  |\n| `warning`                     | Marks an action that cannot be undone.                                                    |\n| [`divider`](?path=/docs/components-content-divider--docs), `heading`          | A line, and words, above the entry.                                                       |\n| `children`                    | The entries below this one: a submenu in a menu, and a group in a navigation.             |\n| `shortcut`, `type`, `checked` | Keys at the end of an entry, and an entry that a person checks. Only the menus draw them. |\n\n## Accessibility\n\n- 1.4.1 Use of color: a warning item has a label that names the destructive result, and sits below a divider.\n- 1.4.3 Contrast (minimum): item text meets 4.5:1 on [`color.background.surface-raised`](?path=/story/tokens-colors--all) in every state, in both modes.\n- 1.4.13 Content on hover or focus: the menu opens on activation only, stays open until dismissed, and Escape closes it.\n- 2.1.1 Keyboard: every action works from the keyboard. Right opens a submenu, and Left or Escape closes it.\n- 2.4.3 Focus order: focus moves into the menu on open and returns to the trigger on Escape and on choosing an item.\n- 2.4.7 Focus visible: the focus ring sits inside the item and meets 3:1.\n- 2.5.8 Target size (minimum): the trigger and every item are at least 40 px tall. A plain trigger is as large as its content: make that content at least 24 px in both directions.\n- 4.1.2 Name, role, value: the trigger sets `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`. The menu has `role="menu"` and is named by the trigger. Items have `role="menuitem"`, or `menuitemcheckbox` or `menuitemradio` with `aria-checked`. A heading names its group. A disabled item sets `aria-disabled`.\n- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).\n\n## Events\n\nListen on the `<cf-dropdown-menu>` itself:\n\n```js\ndocument.querySelector(\'cf-dropdown-menu\').addEventListener(\'cf-select\', (event) => console.log(event.detail));\n```\n\nA listener on it also hears the events of the components that you put inside it. `event.target` is the one that sent the event.\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`button`](?path=/docs/components-actions-button--docs): the trigger is a button.\n- [`context-menu`](?path=/docs/components-navigation-context-menu--docs): the menu that opens on a right click.\n- [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs): the same list of entries, which stays on the page.\n- [`button-group`](?path=/docs/components-actions-button-group--docs): related actions that stay visible.\n- [`combo-button`](?path=/docs/components-actions-combo-button--docs): one action with other ways to do it in a menu.\n- [`select`](?path=/docs/components-inputs-select--docs): the user chooses a value for a field.\n- [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a destructive item.\n- [`table`](?path=/docs/components-data-display-table--docs): row actions sit in the last column of a table.',components:{"cf-dropdown-menu":{attributes:{align:`align`,disabled:`disabled`,iconStart:`icon-start`,label:`label`,open:`open`,show:`show`,size:`size`,variant:`variant`},defaults:{align:`start`,disabled:!1,items:[],open:!1,show:`both`,size:`md`,variant:`secondary`}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-select`]}}},y={name:`Secondary menu, open`,args:{align:`start`,disabled:!1,items:[{label:`Edit`,value:`edit`,icon:`edit`},{label:`Duplicate`,value:`duplicate`,icon:`copy`},{label:`Share`,value:`share`,icon:`link`,disabled:!0},{label:`Export as`,icon:`download`,children:[{label:`PDF`,value:`pdf`},{label:`Word`,value:`word`}]},{label:`Delete`,value:`delete`,icon:`trash`,warning:!0,divider:!0}],open:!0,show:`both`,size:`md`,variant:`secondary`,label:`Actions`,innerHTML:``},parameters:{confection:{tag:`cf-dropdown-menu`}}},b={name:`Primary large menu of choices with an icon, aligned to the end, open`,args:{align:`end`,disabled:!1,items:[{label:`Show totals`,value:`totals`,type:`checkbox`,checked:!0,shortcut:`Alt+T`,heading:`Columns`},{label:`Show notes`,value:`notes`,type:`checkbox`},{label:`Newest first`,value:`newest`,type:`radio`,checked:!0,heading:`Order`,divider:!0},{label:`Oldest first`,value:`oldest`,type:`radio`}],open:!0,show:`both`,size:`lg`,variant:`primary`,label:`View`,iconStart:`eye`,innerHTML:``},parameters:{confection:{tag:`cf-dropdown-menu`}}},x={name:`An avatar and a name open the menu, with content above the items`,args:{align:`start`,disabled:!1,items:[{label:`Profile`,value:`profile`,icon:`person`},{label:`Settings`,value:`settings`,icon:`settings`},{label:`Sign out`,value:`sign-out`,icon:`log-out`,divider:!0}],open:!0,show:`both`,size:`md`,variant:`plain`,innerHTML:`<span slot="trigger" class="cf-cluster">
  <cf-avatar name="Jordan Rivera" size="sm" decorative></cf-avatar>
  <span class="cf-label-text">Jordan Rivera</span>
</span>
<div slot="header" class="cf-stack cf-stack--tight">
  <span class="cf-label-text cf-label-text--lg">Jordan Rivera</span>
  <span class="cf-helper-text">Records team</span>
</div>`},parameters:{confection:{tag:`cf-dropdown-menu`}}},ce=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Secondary menu, open",
  "args": {
    "align": "start",
    "disabled": false,
    "items": [
      {
        "label": "Edit",
        "value": "edit",
        "icon": "edit"
      },
      {
        "label": "Duplicate",
        "value": "duplicate",
        "icon": "copy"
      },
      {
        "label": "Share",
        "value": "share",
        "icon": "link",
        "disabled": true
      },
      {
        "label": "Export as",
        "icon": "download",
        "children": [
          {
            "label": "PDF",
            "value": "pdf"
          },
          {
            "label": "Word",
            "value": "word"
          }
        ]
      },
      {
        "label": "Delete",
        "value": "delete",
        "icon": "trash",
        "warning": true,
        "divider": true
      }
    ],
    "open": true,
    "show": "both",
    "size": "md",
    "variant": "secondary",
    "label": "Actions",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-dropdown-menu"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Primary large menu of choices with an icon, aligned to the end, open",
  "args": {
    "align": "end",
    "disabled": false,
    "items": [
      {
        "label": "Show totals",
        "value": "totals",
        "type": "checkbox",
        "checked": true,
        "shortcut": "Alt+T",
        "heading": "Columns"
      },
      {
        "label": "Show notes",
        "value": "notes",
        "type": "checkbox"
      },
      {
        "label": "Newest first",
        "value": "newest",
        "type": "radio",
        "checked": true,
        "heading": "Order",
        "divider": true
      },
      {
        "label": "Oldest first",
        "value": "oldest",
        "type": "radio"
      }
    ],
    "open": true,
    "show": "both",
    "size": "lg",
    "variant": "primary",
    "label": "View",
    "iconStart": "eye",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-dropdown-menu"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "An avatar and a name open the menu, with content above the items",
  "args": {
    "align": "start",
    "disabled": false,
    "items": [
      {
        "label": "Profile",
        "value": "profile",
        "icon": "person"
      },
      {
        "label": "Settings",
        "value": "settings",
        "icon": "settings"
      },
      {
        "label": "Sign out",
        "value": "sign-out",
        "icon": "log-out",
        "divider": true
      }
    ],
    "open": true,
    "show": "both",
    "size": "md",
    "variant": "plain",
    "innerHTML": "<span slot=\\"trigger\\" class=\\"cf-cluster\\">\\n  <cf-avatar name=\\"Jordan Rivera\\" size=\\"sm\\" decorative></cf-avatar>\\n  <span class=\\"cf-label-text\\">Jordan Rivera</span>\\n</span>\\n<div slot=\\"header\\" class=\\"cf-stack cf-stack--tight\\">\\n  <span class=\\"cf-label-text cf-label-text--lg\\">Jordan Rivera</span>\\n  <span class=\\"cf-helper-text\\">Records team</span>\\n</div>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-dropdown-menu"
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}var ue=e({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>et,default:()=>de}),de,S,C,w,et;function tt(){return(tt=t((()=>{o(),de={render:f,id:`components-navigation-in-page-navigation`,title:`Components/Navigation/In-page navigation: cf-in-page-navigation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},current:{control:`text`,name:`current`,description:`The id of the section that is in view. The value that the page sets holds until a section comes into view, and above the first section.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:'The text of the heading. Without it, the text `onThisPage` of the language of the page: "On this page" in English.',table:{category:`Settings`,type:{summary:`string`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`InPageItem[]`,detail:`export interface InPageItem {
  readonly id: string;
  readonly label: string;
  readonly level?: number;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:`The accessible name of the navigation. When empty, the heading is used.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sticky:{control:`boolean`,name:`sticky`,description:`Keeps the list at the top of its column while the page scrolls.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-in-page-navigation event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-in-page-navigation event cf-change":{name:`cf-change`,description:"The section in view changed. `detail.id` is the id of the section, or empty before the first one.",control:!1,table:{category:`Events`,type:{summary:`{ id: string; }`}}},"cf-in-page-navigation event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-in-page-navigation event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-in-page-navigation event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-in-page-navigation event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{docs:{description:{component:'A list titled "On this page" that links to the sections of the page and marks the section in view. `items` is an array of `{ id, label, level }`. `id` is the id of the section heading. `level` is 2 (default) or 3. With `sticky`, the list stays at the top of its column. Put it in a column as tall as the content.\n\n`<cf-in-page-navigation>`'}},confection:{title:`In-page navigation`,guidance:`## When to use

- A page has 4 or more sections under headings and is longer than 2 screens, such as a guide, a policy, or a long project detail page.
- Users scan for one section and need to jump to it, then know where they are on the page.

## When not to use

- The page fits on 1 or 2 screens: show the content.
- The sections are views that replace each other: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- The links go to other pages: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs).
- The content is a flat list of questions that users open one at a time: use [\`accordion\`](?path=/docs/components-data-display-accordion--docs).

## Content rules

1. Each label is the text of the section heading, shortened to 1 to 5 words.
2. Use sentence case and no final period.
3. List the sections in page order. List at most 10 sections and 1 level of nesting.
4. The heading is always "On this page".

## Accessibility

- 1.3.1 Info and relationships: a \`nav\` with an accessible name that holds a list. The current link has \`aria-current="location"\`.
- 1.4.1 Use of color: the current link is also semibold and has a bar.
- 1.4.3 Contrast (minimum): link text meets 4.5:1 in every state in both modes.
- 2.4.1 Bypass blocks: the list lets keyboard users skip to a section.
- 2.4.3 Focus order: choosing a link moves focus to the section heading.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): every link is at least 32 px tall.
- 2.3.3 Animation from interactions: the scroll is immediate with reduced motion.
- ARIA pattern: None.

## Events

Listen on the \`<cf-in-page-navigation>\` itself:

\`\`\`js
document.querySelector('cf-in-page-navigation').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): links to other pages.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): views that replace each other.
- [\`accordion\`](?path=/docs/components-data-display-accordion--docs): sections that open and close.
- [\`table-of-contents\`](?path=/docs/components-content-table-of-contents--docs): a list at the start of a document that takes its entries and numbers from the [\`section\`](?path=/docs/components-content-section--docs) elements by itself.
- [\`heading\`](?path=/docs/components-content-heading--docs): the target of each link.`,components:{"cf-in-page-navigation":{attributes:{current:`current`,heading:`heading`,label:`label`,sticky:`sticky`},defaults:{current:``,items:[],label:``,sticky:!1}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},S={name:`Sections with the current one marked`,args:{current:`eligibility`,items:[{id:`overview`,label:`Overview`},{id:`eligibility`,label:`Eligibility`},{id:`who-can-apply`,label:`Who can apply`,level:3},{id:`documents`,label:`Documents`,level:3},{id:`fees`,label:`Fees`},{id:`contact`,label:`Contact`}],label:``,sticky:!1,innerHTML:``},parameters:{confection:{tag:`cf-in-page-navigation`}}},C={name:`Custom heading and label`,args:{current:`overview`,items:[{id:`overview`,label:`Overview`},{id:`eligibility`,label:`Eligibility`},{id:`who-can-apply`,label:`Who can apply`,level:3}],label:`Guide sections`,sticky:!1,heading:`In this guide`,innerHTML:``},parameters:{confection:{tag:`cf-in-page-navigation`}}},w={name:`Sticky list with sub sections`,args:{current:`documents`,items:[{id:`overview`,label:`Overview`},{id:`eligibility`,label:`Eligibility`},{id:`who-can-apply`,label:`Who can apply`,level:3},{id:`documents`,label:`Documents`,level:3},{id:`fees`,label:`Fees`},{id:`contact`,label:`Contact`}],label:``,sticky:!0,innerHTML:``},parameters:{confection:{tag:`cf-in-page-navigation`}}},et=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Sections with the current one marked",
  "args": {
    "current": "eligibility",
    "items": [
      {
        "id": "overview",
        "label": "Overview"
      },
      {
        "id": "eligibility",
        "label": "Eligibility"
      },
      {
        "id": "who-can-apply",
        "label": "Who can apply",
        "level": 3
      },
      {
        "id": "documents",
        "label": "Documents",
        "level": 3
      },
      {
        "id": "fees",
        "label": "Fees"
      },
      {
        "id": "contact",
        "label": "Contact"
      }
    ],
    "label": "",
    "sticky": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-in-page-navigation"
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "Custom heading and label",
  "args": {
    "current": "overview",
    "items": [
      {
        "id": "overview",
        "label": "Overview"
      },
      {
        "id": "eligibility",
        "label": "Eligibility"
      },
      {
        "id": "who-can-apply",
        "label": "Who can apply",
        "level": 3
      }
    ],
    "label": "Guide sections",
    "sticky": false,
    "heading": "In this guide",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-in-page-navigation"
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Sticky list with sub sections",
  "args": {
    "current": "documents",
    "items": [
      {
        "id": "overview",
        "label": "Overview"
      },
      {
        "id": "eligibility",
        "label": "Eligibility"
      },
      {
        "id": "who-can-apply",
        "label": "Who can apply",
        "level": 3
      },
      {
        "id": "documents",
        "label": "Documents",
        "level": 3
      },
      {
        "id": "fees",
        "label": "Fees"
      },
      {
        "id": "contact",
        "label": "Contact"
      }
    ],
    "label": "",
    "sticky": true,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-in-page-navigation"
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}var nt=e({Sample1:()=>T,Sample2:()=>E,Sample3:()=>D,__namedExportsOrder:()=>O,default:()=>rt}),rt,T,E,D,O;function k(){return(k=t((()=>{o(),rt={render:f,id:`components-navigation-menubar`,title:`Components/Navigation/Menubar: cf-menubar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The menus to show, as a list.`,table:{category:`Settings`,type:{summary:`Entry[]`,detail:`export interface Entry {
  readonly label: string;
  /** The address that the entry leads to. An entry without one is a button, and the page listens for the choice. */
  readonly href?: string;
  readonly icon?: IconName;
  /** What the choice reports. Without it, the label. */
  readonly value?: string;
  /** The page that is open now. */
  readonly current?: boolean;
  readonly disabled?: boolean;
  /** For an action that cannot be undone, such as a deletion. */
  readonly warning?: boolean;
  /** Draws a line above the entry. */
  readonly divider?: boolean;
  /** Words above the entry, which name the entries from this one to the next heading or line. */
  readonly heading?: string;
  /** The keys of an action, at the end of the entry. The page listens for them. */
  readonly shortcut?: string;
  /** An entry that a person checks: any number of the entries with a checkbox, or one of the entries with a radio between two headings or lines. */
  readonly type?: 'checkbox' | 'radio';
  readonly checked?: boolean;
  /** The entries below this one. */
  readonly children?: readonly Entry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the bar. Without it, the text `commands` of the language of the page: "Commands" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-menubar event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-menubar event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-menubar event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-menubar event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-menubar event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-menubar event cf-select":{name:`cf-select`,description:"When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value.",control:!1,table:{category:`Events`,type:{summary:`EntryChoice`}}}},parameters:{docs:{description:{component:"A row of menus that stays on the screen and holds the commands of an application, such as File, Edit and View. Follows the Menubar pattern of the WAI-ARIA Authoring Practices. Each entry of `items` is one menu, `{ label, children }`. Each of its children is `{ label, value, icon, href, current, warning, disabled, divider, heading, shortcut, type, checked, children }`. An item with `children` opens a submenu. `divider: true` draws a line above the item. `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.\n\n`<cf-menubar>`"}},confection:{title:`Menubar`,guidance:`## When to use

- An application has many commands for one document or record, and people need them all the time, such as "File", "Edit", and "View" in an editor.
- The commands fall into 3 to 7 groups that people know from other programs.

## When not to use

- The entries go to other pages: use [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs).
- The page has one group of commands: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).
- People use a few commands most of the time: show them as buttons in a [\`button-group\`](?path=/docs/components-actions-button-group--docs).
- The commands belong to one row or item: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) or [\`context-menu\`](?path=/docs/components-navigation-context-menu--docs).

## Content rules

1. A menu name is one word: "File", "Edit", "View". Put the menus in the order people know from other programs, with "Help" last.
2. Each item starts with a verb or names the thing it opens: "New document", "Keyboard shortcuts". Keep the label to 1 to 4 words.
3. Use at most 10 items in a menu and 7 in a submenu. A menu does not scroll.
4. Use a submenu for choices of one kind, such as file formats. Name it so that the item and the choice read together: "Export as", then "PDF".
5. Put a destructive item last, below a divider. It opens a [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).
6. Keep an item that cannot be used now in its place and set \`disabled\`, so that people can learn where it is.
7. \`label\` names what the commands act on: "Document".
8. Each entry of \`items\` is a menu, and its \`children\` are the items. The guidance of [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) lists the fields of an item, and its rules for headings, shortcuts and items that a person checks hold here too.

## Accessibility

- 1.4.1 Use of color: a warning item has a label that names the destructive result.
- 1.4.10 Reflow: in a narrow window the names wrap, a menu is as wide as the bar, and a submenu opens inside its menu.
- 1.4.13 Content on hover or focus: the first menu opens on activation only. Escape closes an open menu or submenu.
- 2.1.1 Keyboard: every command works from the keyboard. Left and Right move along the bar, Down and Up open a menu and move in it, Right opens a submenu and Left closes it. Home, End, and letters move to an item.
- 2.4.3 Focus order: Tab stops once at the bar, and leaves it from any item. Focus returns to the menu name after a choice and on Escape.
- 2.4.7 Focus visible: the focus ring sits inside the name or the item and meets 3:1.
- 2.5.8 Target size (minimum): every name and item is at least 40 px tall.
- 4.1.2 Name, role, value: the bar has \`role="menubar"\` and a name. Names and items have \`role="menuitem"\`, items that a person checks have \`menuitemcheckbox\` or \`menuitemradio\` with \`aria-checked\`, and those that open a menu set \`aria-haspopup\` and \`aria-expanded\`. A disabled item sets \`aria-disabled\`.
- ARIA pattern: Menu and Menubar (WAI-ARIA Authoring Practices).

## Events

Listen on the \`<cf-menubar>\` itself:

\`\`\`js
document.querySelector('cf-menubar').addEventListener('cf-select', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): one group of commands behind one button.
- [\`context-menu\`](?path=/docs/components-navigation-context-menu--docs): the commands of one row or item.
- [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs): links to the main pages.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a destructive item.`,components:{"cf-menubar":{attributes:{label:`label`},defaults:{items:[]}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-select`]}}},T={name:`Commands of a document editor`,args:{items:[{label:`File`,children:[{label:`New document`,value:`new`},{label:`Export as`,children:[{label:`PDF`,value:`pdf`},{label:`Word`,value:`word`},{label:`Plain text`,value:`text`}]},{label:`Delete document`,value:`delete`,warning:!0,divider:!0}]},{label:`Edit`,children:[{label:`Undo`,value:`undo`,shortcut:`Ctrl+Z`},{label:`Redo`,value:`redo`,disabled:!0},{label:`Find and replace`,value:`find`,divider:!0}]},{label:`View`,children:[{label:`Zoom`,children:[{label:`100%`,value:`100`},{label:`150%`,value:`150`}]},{label:`Full screen`,value:`full`},{label:`Ruler`,value:`ruler`,type:`checkbox`,checked:!0,heading:`Show`,divider:!0}]},{label:`Help`,children:[{label:`Keyboard shortcuts`,value:`keys`},{label:`User guide`,href:`#guide`}]}],label:`Document`,innerHTML:``},parameters:{confection:{tag:`cf-menubar`}}},E={name:`Commands with icons`,args:{items:[{label:`Record`,children:[{label:`Edit`,value:`edit`,icon:`edit`},{label:`Duplicate`,value:`copy`,icon:`copy`},{label:`Delete`,value:`delete`,icon:`trash`,warning:!0,divider:!0}]},{label:`Export`,children:[{label:`Download`,value:`download`,icon:`download`}]}],label:`Record`,innerHTML:``},parameters:{confection:{tag:`cf-menubar`}}},D={name:`One menu`,args:{items:[{label:`Report`,children:[{label:`Print`,value:`print`},{label:`Schedule`,value:`schedule`,disabled:!0}]}],label:`Report`,innerHTML:``},parameters:{confection:{tag:`cf-menubar`}}},O=[`Sample1`,`Sample2`,`Sample3`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Commands of a document editor",
  "args": {
    "items": [
      {
        "label": "File",
        "children": [
          {
            "label": "New document",
            "value": "new"
          },
          {
            "label": "Export as",
            "children": [
              {
                "label": "PDF",
                "value": "pdf"
              },
              {
                "label": "Word",
                "value": "word"
              },
              {
                "label": "Plain text",
                "value": "text"
              }
            ]
          },
          {
            "label": "Delete document",
            "value": "delete",
            "warning": true,
            "divider": true
          }
        ]
      },
      {
        "label": "Edit",
        "children": [
          {
            "label": "Undo",
            "value": "undo",
            "shortcut": "Ctrl+Z"
          },
          {
            "label": "Redo",
            "value": "redo",
            "disabled": true
          },
          {
            "label": "Find and replace",
            "value": "find",
            "divider": true
          }
        ]
      },
      {
        "label": "View",
        "children": [
          {
            "label": "Zoom",
            "children": [
              {
                "label": "100%",
                "value": "100"
              },
              {
                "label": "150%",
                "value": "150"
              }
            ]
          },
          {
            "label": "Full screen",
            "value": "full"
          },
          {
            "label": "Ruler",
            "value": "ruler",
            "type": "checkbox",
            "checked": true,
            "heading": "Show",
            "divider": true
          }
        ]
      },
      {
        "label": "Help",
        "children": [
          {
            "label": "Keyboard shortcuts",
            "value": "keys"
          },
          {
            "label": "User guide",
            "href": "#guide"
          }
        ]
      }
    ],
    "label": "Document",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-menubar"
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Commands with icons",
  "args": {
    "items": [
      {
        "label": "Record",
        "children": [
          {
            "label": "Edit",
            "value": "edit",
            "icon": "edit"
          },
          {
            "label": "Duplicate",
            "value": "copy",
            "icon": "copy"
          },
          {
            "label": "Delete",
            "value": "delete",
            "icon": "trash",
            "warning": true,
            "divider": true
          }
        ]
      },
      {
        "label": "Export",
        "children": [
          {
            "label": "Download",
            "value": "download",
            "icon": "download"
          }
        ]
      }
    ],
    "label": "Record",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-menubar"
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "One menu",
  "args": {
    "items": [
      {
        "label": "Report",
        "children": [
          {
            "label": "Print",
            "value": "print"
          },
          {
            "label": "Schedule",
            "value": "schedule",
            "disabled": true
          }
        ]
      }
    ],
    "label": "Report",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-menubar"
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}var it=e({Sample1:()=>j,Sample2:()=>M,Sample3:()=>N,__namedExportsOrder:()=>P,default:()=>A}),A,j,M,N,P;function F(){return(F=t((()=>{o(),A={render:f,id:`components-navigation-pagination`,title:`Components/Navigation/Pagination: cf-pagination`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},current:{control:`number`,name:`current`,description:`The current page, kept inside 1 and the number of pages. Kept up to date by the component.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},hrefTemplate:{control:`text`,name:`hrefTemplate`,description:`The address of a page, with {page} where the page number goes. With it the controls are links.`,table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:'The accessible name of the navigation. Without it, the text `pagination` of the language of the page: "Pagination" in English.',table:{category:`Settings`,type:{summary:`string`}}},noun:{control:`text`,name:`noun`,description:'The word for the items in the summary text, such as results. Without it, the text `results` of the language of the page: "results" in English.',table:{category:`Settings`,type:{summary:`string`}}},page:{control:`number`,name:`page`,description:`The current page, starting at 1.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},pageSize:{control:`number`,name:`pageSize`,description:`The number of items on a page.`,table:{category:`Settings`,type:{summary:`number`}}},pageSizeOptions:{control:`object`,name:`pageSizeOptions`,description:`The page sizes offered, as a list or as numbers separated by commas, such as "10, 20, 50".`,table:{category:`Settings`,type:{summary:`string | number[]`}}},pages:{control:`number`,name:`pages`,description:`The number of pages, kept up to date by the component.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},totalItems:{control:`number`,name:`totalItems`,description:`The number of items in the whole list. With a page size it sets the number of pages and the summary text.`,table:{category:`Settings`,type:{summary:`number`}}},totalPages:{control:`number`,name:`totalPages`,description:`The number of pages. Used when the number of items is not set.`,table:{category:`Settings`,type:{summary:`number`}}},"cf-pagination event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-pagination event cf-change":{name:`cf-change`,description:"When the user selects a page in button mode, or another page size. `detail.page` is the page now shown, starting at 1. `detail.pageSize` is the size, when the page set one. After a change of the size, the page is the one that keeps the first visible item in view.",control:!1,table:{category:`Events`,type:{summary:`{ page: number; pageSize?: number | undefined; }`}}},"cf-pagination event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-pagination event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-pagination event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-pagination event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{docs:{description:{component:"Controls that move between pages of a long list. With `href-template` the controls are links. Without it they are buttons, and the component fires `cf-change`.\n\n`<cf-pagination>`"}},confection:{title:`Pagination`,guidance:`## When to use

- A list or table has more items than fit on one page, such as 236 audit log entries.
- The user needs to find a position in the list, return to it, or tell someone else which page it is on.
- The server returns the list one page at a time.

## When not to use

- The list has fewer than 2 pages: show no pagination.
- The user filters or searches a short list: use \`search\` and filters.
- The list is a feed where position does not matter: use a "Load more" [\`button\`](?path=/docs/components-actions-button--docs).
- The pages are sections of a site: use [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs) or navigation links.

## Content rules

1. The summary names the items: "Showing 21 to 40 of 236 audit log entries". The default noun is "results".
2. The page size label is "Rows per page". Offer 3 to 5 sizes, such as 10, 20, 50, and 100.
3. Previous and next say "Previous" and "Next". Their accessible names are "Previous page" and "Next page".
4. A page control's accessible name is "Page 3". The current page adds ", current page".
5. Use digits for page numbers and counts.
6. Do not show pagination for a single page.

## Accessibility

- 1.3.1 Info and relationships: the controls sit in a \`nav\` landmark named "Pagination" inside a list.
- 1.4.1 Use of color: the current page is filled and bold, and it sets \`aria-current="page"\`.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on its surface in both modes. The current page meets 4.5:1 on its fill.
- 1.4.11 Non-text contrast: the select border and the focus ring meet 3:1.
- 2.1.1 Keyboard: every control works with Tab, Enter, and Space (buttons).
- 2.4.7 Focus visible: the focus ring is 2 px, offset 2 px.
- 2.5.8 Target size (minimum): every control is 40 px tall and at least 40 px wide.
- 4.1.2 Name, role, value: page controls have names that include the page number. The summary is a polite live region.
- ARIA pattern: none. The native \`nav\`, list, \`a\`, \`button\`, and \`select\` give the semantics.

## Events

Listen on the \`<cf-pagination>\` itself:

\`\`\`js
document.querySelector('cf-pagination').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`table\`](?path=/docs/components-data-display-table--docs): a table that has more rows than one page.
- [\`button\`](?path=/docs/components-actions-button--docs): "Load more" for a feed.
- [\`link\`](?path=/docs/components-actions-link--docs): the page links are links.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): a menu of actions.
- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs), [\`tabs\`](?path=/docs/components-navigation-tabs--docs): navigation between pages and views of a site.`,components:{"cf-pagination":{attributes:{current:`current`,hrefTemplate:`href-template`,label:`label`,noun:`noun`,page:`page`,pageSize:`page-size`,pageSizeOptions:`page-size-options`,pages:`pages`,totalItems:`total-items`,totalPages:`total-pages`},defaults:{current:1,page:1,pages:1}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},j={name:`Page numbers in the middle of ten pages`,args:{current:1,page:5,pages:1,totalPages:10,innerHTML:``},parameters:{confection:{tag:`cf-pagination`}}},M={name:`Items with a page size choice`,args:{current:1,page:3,pages:1,totalItems:248,pageSize:25,pageSizeOptions:[10,25,50],noun:`records`,innerHTML:``},parameters:{confection:{tag:`cf-pagination`}}},N={name:`Links to pages`,args:{current:1,page:2,pages:1,totalPages:6,hrefTemplate:`#page-{page}`,label:`Search result pages`,innerHTML:``},parameters:{confection:{tag:`cf-pagination`}}},P=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Page numbers in the middle of ten pages",
  "args": {
    "current": 1,
    "page": 5,
    "pages": 1,
    "totalPages": 10,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-pagination"
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Items with a page size choice",
  "args": {
    "current": 1,
    "page": 3,
    "pages": 1,
    "totalItems": 248,
    "pageSize": 25,
    "pageSizeOptions": [
      10,
      25,
      50
    ],
    "noun": "records",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-pagination"
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Links to pages",
  "args": {
    "current": 1,
    "page": 2,
    "pages": 1,
    "totalPages": 6,
    "hrefTemplate": "#page-{page}",
    "label": "Search result pages",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-pagination"
    }
  }
}`,...N.parameters?.docs?.source}}}})))()}var at=e({Sample1:()=>L,Sample2:()=>R,Sample3:()=>z,__namedExportsOrder:()=>B,default:()=>I}),I,L,R,z,B;function V(){return(V=t((()=>{o(),I={render:f,id:`components-navigation-previous-and-next-pager`,title:`Components/Navigation/Previous and next pager: cf-previous-and-next-pager`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The accessible name of the pager. Without it, the text `previousAndNext` of the language of the page: "Previous and next pages" in English.',table:{category:`Settings`,type:{summary:`string`}}},next:{control:`text`,name:`next`,description:`The title of the next page. With no title the next link is not drawn.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nextHref:{control:`text`,name:`nextHref`,description:`The address of the link to the next page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},previous:{control:`text`,name:`previous`,description:`The title of the previous page. With no title the previous link is not drawn.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},previousHref:{control:`text`,name:`previousHref`,description:`The address of the link to the previous page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},"cf-previous-and-next-pager event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-previous-and-next-pager event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-previous-and-next-pager event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-previous-and-next-pager event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-previous-and-next-pager event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{docs:{description:{component:`A previous and next pager moves along a sequence of pages. The titles of the target pages are attributes. A side with no title is not drawn.

\`<cf-previous-and-next-pager>\``}},confection:{title:`Previous and next pager`,guidance:`## When to use

- A guide or document is split across pages that are read in order, such as the chapters of the landing zone guide.
- A user finishes a page and the most likely next action is to read the next page.

## When not to use

- The pages are results of a search or rows of a list with a known total: use [\`pagination\`](?path=/docs/components-navigation-pagination--docs).
- The user completes a form step by step: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs), which has Back and Continue buttons.
- The pages are peers that can be read in any order: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs) or [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- The only link is to the parent page: use [\`link\`](?path=/docs/components-actions-link--docs) with \`arrow="start"\`.

## Content rules

1. The direction label is "Previous" or "Next". Do not add "page".
2. The title is the exact title of the target page, in sentence case.
3. Do not add the position, such as "2 of 8". A page that needs the position uses [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
4. Name the nav by what it moves through: "Landing zone guide pages".

## Accessibility

- 1.3.1 Info and relationships: the pager is a \`nav\` with an accessible name.
- 2.4.4 Link purpose (in context): each link's text holds the direction and the page title.
- 1.4.1 Use of color: the title is underlined and each link has a border and an arrow.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): each link is at least 48 px tall.
- 1.3.1: the arrow icons are decorative and have \`aria-hidden="true"\`.
- ARIA pattern: None.

## Events

Listen on the \`<cf-previous-and-next-pager>\` itself:

\`\`\`js
document.querySelector('cf-previous-and-next-pager').addEventListener('cf-blur', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`pagination\`](?path=/docs/components-navigation-pagination--docs): numbered pages of results.
- [\`link\`](?path=/docs/components-actions-link--docs): with \`arrow="start"\`, the link to the parent page.
- [\`stepper\`](?path=/docs/components-navigation-stepper--docs): shows the position in a flow of steps.
- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): the complete list of pages in the guide.`,components:{"cf-previous-and-next-pager":{attributes:{label:`label`,next:`next`,nextHref:`next-href`,previous:`previous`,previousHref:`previous-href`},defaults:{next:``,nextHref:`#`,previous:``,previousHref:`#`}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},L={name:`Previous and next pages`,args:{next:`Configuration`,nextHref:`#configuration`,previous:`Getting started`,previousHref:`#getting-started`,innerHTML:``},parameters:{confection:{tag:`cf-previous-and-next-pager`}}},R={name:`First page with only a next link`,args:{next:`Installation`,nextHref:`#installation`,previous:``,previousHref:`#`,label:`Guide pages`,innerHTML:``},parameters:{confection:{tag:`cf-previous-and-next-pager`}}},z={name:`Last page with only a previous link`,args:{next:``,nextHref:`#`,previous:`Troubleshooting`,previousHref:`#troubleshooting`,innerHTML:``},parameters:{confection:{tag:`cf-previous-and-next-pager`}}},B=[`Sample1`,`Sample2`,`Sample3`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Previous and next pages",
  "args": {
    "next": "Configuration",
    "nextHref": "#configuration",
    "previous": "Getting started",
    "previousHref": "#getting-started",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-previous-and-next-pager"
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "First page with only a next link",
  "args": {
    "next": "Installation",
    "nextHref": "#installation",
    "previous": "",
    "previousHref": "#",
    "label": "Guide pages",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-previous-and-next-pager"
    }
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "Last page with only a previous link",
  "args": {
    "next": "",
    "nextHref": "#",
    "previous": "Troubleshooting",
    "previousHref": "#troubleshooting",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-previous-and-next-pager"
    }
  }
}`,...z.parameters?.docs?.source}}}})))()}var ot=e({Sample1:()=>H,Sample2:()=>U,Sample3:()=>W,__namedExportsOrder:()=>ct,default:()=>st}),st,H,U,W,ct;function lt(){return(lt=t((()=>{o(),st={render:f,id:`components-navigation-primary-navigation`,title:`Components/Navigation/Primary navigation: cf-primary-navigation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},collapsible:{control:`boolean`,name:`collapsible`,description:`Whether the list waits behind a menu button below the wide range.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},items:{control:`object`,name:`items`,description:"The entries to show, as a list. An entry with `children` is a group that opens a panel of links.",table:{category:`Settings`,type:{summary:`Entry[]`,detail:`export interface Entry {
  readonly label: string;
  /** The address that the entry leads to. An entry without one is a button, and the page listens for the choice. */
  readonly href?: string;
  readonly icon?: IconName;
  /** What the choice reports. Without it, the label. */
  readonly value?: string;
  /** The page that is open now. */
  readonly current?: boolean;
  readonly disabled?: boolean;
  /** For an action that cannot be undone, such as a deletion. */
  readonly warning?: boolean;
  /** Draws a line above the entry. */
  readonly divider?: boolean;
  /** Words above the entry, which name the entries from this one to the next heading or line. */
  readonly heading?: string;
  /** The keys of an action, at the end of the entry. The page listens for them. */
  readonly shortcut?: string;
  /** An entry that a person checks: any number of the entries with a checkbox, or one of the entries with a radio between two headings or lines. */
  readonly type?: 'checkbox' | 'radio';
  readonly checked?: boolean;
  /** The entries below this one. */
  readonly children?: readonly Entry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the navigation. Without it, the text `primary` of the language of the page: "Primary" in English.',table:{category:`Settings`,type:{summary:`string`}}},moreLabel:{control:`text`,name:`moreLabel`,description:'The label of the group that holds the entries that do not fit. Without it, the text `more` of the language of the page: "More" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the list behind the menu button is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},overflow:{control:`select`,options:[`wrap`,`more`],name:`overflow`,description:`What the row does with entries that do not fit: wrap puts them on a new line, more moves them into a group at the end of the row.`,table:{category:`Settings`,type:{summary:`'wrap' | 'more'`},defaultValue:{summary:`"wrap"`}}},toggleLabel:{control:`text`,name:`toggleLabel`,description:'The text of the menu button. Without it, the text `menu` of the language of the page: "Menu" in English.',table:{category:`Settings`,type:{summary:`string`}}},variant:{control:`select`,options:[`default`,`on-brand`],name:`variant`,description:`The look of the navigation: default or on-brand.`,table:{category:`Settings`,type:{summary:`'default' | 'on-brand'`},defaultValue:{summary:`"default"`}}},"cf-primary-navigation event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-primary-navigation event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-primary-navigation event cf-close":{name:`cf-close`,description:`When the list behind the menu button closes.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-primary-navigation event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-primary-navigation event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-primary-navigation event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-primary-navigation event cf-open":{name:`cf-open`,description:`When the list behind the menu button opens.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-primary-navigation event cf-select":{name:`cf-select`,description:"When the user chooses an entry. `detail.value` is its `value`, or its `label` when it has no value.",control:!1,table:{category:`Events`,type:{summary:`EntryChoice`}}}},parameters:{docs:{description:{component:'The main sections of an application. It is a horizontal row at the wide range and a vertical list below it. It responds to the width of the nearest container, so inside an app header it follows the header. An entry with `children` is a group: a button that opens a panel of links, below the button in the row and in place in the list. It follows the Disclosure Navigation pattern of the WAI-ARIA Authoring Practices. With `overflow="more"` the entries that do not fit in the row move into a group of their own at its end. With `collapsible` the list below the wide range waits behind a menu button: Escape, a press outside, focus that leaves, and a chosen link close it again.\n\n`<cf-primary-navigation>`'}},confection:{title:`Primary navigation`,guidance:'## When to use\n\n- Link the 3 to 6 main sections of an application from its header.\n- Set `collapsible` in a header, so the list waits behind a menu button where there is little room.\n- Show the current section so that users know where they are.\n- Group the pages of a section under one button when users often go straight to one of them.\n\n## When not to use\n\n- The pages inside one section: use [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs).\n- Moving between steps of a task: use [`stepper`](?path=/docs/components-navigation-stepper--docs).\n- Switching views of the same content on one page: use [`tabs`](?path=/docs/components-navigation-tabs--docs).\n- Actions: use [`button`](?path=/docs/components-actions-button--docs), or [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) for a set of actions.\n\n## Content rules\n\n1. Name each link with the section noun, such as "Budgets". Do not start with a verb.\n2. Use sentence case, at most 3 words, and no final period.\n3. Use 3 to 6 links. Order them from most to least used.\n4. Give a group 2 to 7 links. Its button only opens the panel, so when the section has a page of its own, make that page the first link.\n5. Set `overflow` to `more` when the labels can be too long for the row, such as in a translation. The entries that do not fit move into a "More" group. Put the most used entries first, because the last ones move first.\n6. The nav\'s accessible name states its purpose, such as "Primary".\n7. An entry takes the fields that [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) lists. This navigation draws `label`, `href`, [`icon`](?path=/docs/components-media-icon--docs), `current`, `disabled` and `children`. An entry without `href` is a button, and [`cf-select`](?path=/docs/components-inputs-select--docs) reports the choice.\n\n## Accessibility\n\n- 1.4.3 Contrast (minimum): text meets 4.5:1 on [`color.background.surface`](?path=/story/tokens-colors--all) and on [`color.background.brand`](?path=/story/tokens-colors--all).\n- 1.4.1 Use of color: the current link has an indicator border and bold text.\n- 1.4.11 Non-text contrast: the on-brand indicator and focus ring meet 3:1 on the navy bar.\n- 1.4.13 Content on hover or focus: a panel opens on a click, Enter or Space, never on hover.\n- 2.1.1 Keyboard: Tab moves through the buttons, the links and the links of the open panel. Escape closes the panel and returns focus to its button.\n- 2.4.3 Focus order: when the entry that has focus leaves the row, focus moves to the "More" button.\n- 2.4.7 Focus visible: the focus ring is inside the link so that it is never clipped.\n- 2.4.8 Location: `aria-current="page"` marks the current link.\n- 2.5.8 Target size (minimum): links are 44 px tall in the list and 48 px in the row.\n- 4.1.2 Name, role, value: the `nav` landmark has an accessible name, and the links are native `a` elements.\n- ARIA pattern: the `nav` landmark and `aria-current`. A group follows Disclosure Navigation: a button with `aria-expanded` and a plain list of links, with no menu roles.\n\n## Events\n\nListen on the `<cf-primary-navigation>` itself:\n\n```js\ndocument.querySelector(\'cf-primary-navigation\').addEventListener(\'cf-close\', (event) => console.log(event.detail));\n```\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`band`](?path=/docs/components-layout-primitives-band--docs): the bar of the header that holds the navigation. On a brand band use `variant="on-brand"`.\n- [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): a menu of actions, not of pages.\n- [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs): the navigation for the pages inside one section.\n- [`tabs`](?path=/docs/components-navigation-tabs--docs): switches views on one page.\n- [`breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs): shows the path to the current page.',components:{"cf-primary-navigation":{attributes:{collapsible:`collapsible`,label:`label`,moreLabel:`more-label`,open:`open`,overflow:`overflow`,toggleLabel:`toggle-label`,variant:`variant`},defaults:{collapsible:!1,items:[],open:!1,overflow:`wrap`,variant:`default`}}},events:[`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`,`cf-select`]}}},H={name:`Navigation that waits behind a menu button where there is little room`,args:{collapsible:!0,items:[{href:`#home`,label:`Home`,icon:`home`,current:!0},{href:`#projects`,label:`Projects`,icon:`folder`},{href:`#reports`,label:`Reports`,icon:`chart`},{href:`#team`,label:`Team`,icon:`users`},{href:`#help`,label:`Help`,icon:`help`}],open:!1,overflow:`wrap`,variant:`default`,innerHTML:``},parameters:{confection:{tag:`cf-primary-navigation`}}},U={name:`Navigation on a brand color, with a More button for the entries that do not fit`,args:{innerHTML:`<div style="max-inline-size: 54rem; background: var(--cf-color-background-brand)">
  <cf-primary-navigation
    variant="on-brand"
    overflow="more"
    label="Main"
    data-inner="navigation"
  ></cf-primary-navigation>
</div>`,innerSettings:{navigation:{items:[{href:`#home`,label:`Home`},{href:`#records`,label:`Records and requests`,current:!0},{href:`#reports`,label:`Reports and statistics`},{href:`#funding`,label:`Grants and funding`},{label:`Community programs`,children:[{href:`#events`,label:`Events`},{href:`#volunteers`,label:`Volunteers`}]},{href:`#help`,label:`Help and support`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W={name:`Groups that open a panel`,args:{collapsible:!1,items:[{href:`#home`,label:`Home`},{label:`Records`,children:[{href:`#search`,label:`Search records`},{href:`#requests`,label:`Requests`,current:!0},{href:`#archive`,label:`Archive`}]},{href:`#reports`,label:`Reports`},{label:`Help`,children:[{href:`#guides`,label:`Guides`},{href:`#contact`,label:`Contact the support team`}]},{label:`Forecast`,disabled:!0},{label:`Sign out`,value:`sign-out`}],open:!1,overflow:`wrap`,variant:`default`,label:`Sections`,innerHTML:``},parameters:{confection:{tag:`cf-primary-navigation`}}},ct=[`Sample1`,`Sample2`,`Sample3`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Navigation that waits behind a menu button where there is little room",
  "args": {
    "collapsible": true,
    "items": [
      {
        "href": "#home",
        "label": "Home",
        "icon": "home",
        "current": true
      },
      {
        "href": "#projects",
        "label": "Projects",
        "icon": "folder"
      },
      {
        "href": "#reports",
        "label": "Reports",
        "icon": "chart"
      },
      {
        "href": "#team",
        "label": "Team",
        "icon": "users"
      },
      {
        "href": "#help",
        "label": "Help",
        "icon": "help"
      }
    ],
    "open": false,
    "overflow": "wrap",
    "variant": "default",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-primary-navigation"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Navigation on a brand color, with a More button for the entries that do not fit",
  "args": {
    "innerHTML": "<div style=\\"max-inline-size: 54rem; background: var(--cf-color-background-brand)\\">\\n  <cf-primary-navigation\\n    variant=\\"on-brand\\"\\n    overflow=\\"more\\"\\n    label=\\"Main\\"\\n    data-inner=\\"navigation\\"\\n  ></cf-primary-navigation>\\n</div>",
    "innerSettings": {
      "navigation": {
        "items": [
          {
            "href": "#home",
            "label": "Home"
          },
          {
            "href": "#records",
            "label": "Records and requests",
            "current": true
          },
          {
            "href": "#reports",
            "label": "Reports and statistics"
          },
          {
            "href": "#funding",
            "label": "Grants and funding"
          },
          {
            "label": "Community programs",
            "children": [
              {
                "href": "#events",
                "label": "Events"
              },
              {
                "href": "#volunteers",
                "label": "Volunteers"
              }
            ]
          },
          {
            "href": "#help",
            "label": "Help and support"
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Groups that open a panel",
  "args": {
    "collapsible": false,
    "items": [
      {
        "href": "#home",
        "label": "Home"
      },
      {
        "label": "Records",
        "children": [
          {
            "href": "#search",
            "label": "Search records"
          },
          {
            "href": "#requests",
            "label": "Requests",
            "current": true
          },
          {
            "href": "#archive",
            "label": "Archive"
          }
        ]
      },
      {
        "href": "#reports",
        "label": "Reports"
      },
      {
        "label": "Help",
        "children": [
          {
            "href": "#guides",
            "label": "Guides"
          },
          {
            "href": "#contact",
            "label": "Contact the support team"
          }
        ]
      },
      {
        "label": "Forecast",
        "disabled": true
      },
      {
        "label": "Sign out",
        "value": "sign-out"
      }
    ],
    "open": false,
    "overflow": "wrap",
    "variant": "default",
    "label": "Sections",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-primary-navigation"
    }
  }
}`,...W.parameters?.docs?.source}}}})))()}var ut=e({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>en,default:()=>dt}),dt,G,K,q,en;function tn(){return(tn=t((()=>{o(),dt={render:f,id:`components-navigation-side-navigation`,title:`Components/Navigation/Side navigation: cf-side-navigation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},collapsed:{control:`boolean`,name:`collapsed`,description:`Draws a rail of icons in place of the list of fixed width.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`Entry[]`,detail:`export interface Entry {
  readonly label: string;
  /** The address that the entry leads to. An entry without one is a button, and the page listens for the choice. */
  readonly href?: string;
  readonly icon?: IconName;
  /** What the choice reports. Without it, the label. */
  readonly value?: string;
  /** The page that is open now. */
  readonly current?: boolean;
  readonly disabled?: boolean;
  /** For an action that cannot be undone, such as a deletion. */
  readonly warning?: boolean;
  /** Draws a line above the entry. */
  readonly divider?: boolean;
  /** Words above the entry, which name the entries from this one to the next heading or line. */
  readonly heading?: string;
  /** The keys of an action, at the end of the entry. The page listens for them. */
  readonly shortcut?: string;
  /** An entry that a person checks: any number of the entries with a checkbox, or one of the entries with a radio between two headings or lines. */
  readonly type?: 'checkbox' | 'radio';
  readonly checked?: boolean;
  /** The entries below this one. */
  readonly children?: readonly Entry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the navigation. Without it, the text `section` of the language of the page: "Section" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the list is open in the narrow range.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},sticky:{control:`boolean`,name:`sticky`,description:`Keeps the menu in view while the page scrolls, below a header that stays at the top.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},toggleLabel:{control:`text`,name:`toggleLabel`,description:'The text of the button that opens the list in the narrow range. Without it, the text `inThisSection` of the language of the page: "In this section" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-side-navigation event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-side-navigation event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-side-navigation event cf-close":{name:`cf-close`,description:"When a group or the narrow list closes. `detail.label` is the label of the group.",control:!1,table:{category:`Events`,type:{summary:`{ label?: string | undefined; }`}}},"cf-side-navigation event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-side-navigation event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-side-navigation event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-side-navigation event cf-open":{name:`cf-open`,description:"When a group or the narrow list opens. `detail.label` is the label of the group.",control:!1,table:{category:`Events`,type:{summary:`{ label?: string | undefined; }`}}},"cf-side-navigation event cf-select":{name:`cf-select`,description:"When the user chooses an entry. `detail.value` is its `value`, or its `label` when it has no value.",control:!1,table:{category:`Events`,type:{summary:`EntryChoice`}}}},parameters:{docs:{description:{component:'The entries of one section of an application, which stay on the page. They are the same entries as those of [`cf-dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): `{ label, href, value, icon, current, disabled, warning, divider, heading, children }`. An entry without `href` is a button, and [`cf-select`](?path=/docs/components-inputs-select--docs) reports the choice. At the wide range it is a list of fixed width, or a rail of icons when `collapsed` is set. Below the wide range it is one button, "In this section", that opens the list. It responds to the width of the nearest container, so place it in a layout where that container spans the page.\n\n`<cf-side-navigation>`'}},confection:{title:`Side navigation`,guidance:'## When to use\n\n- A section of an application has more than 5 pages that users move between often.\n- The pages have a shallow grouping of 1 level, such as "Requests" with "Pending approval" and "Approved".\n- Use the collapsed rail in tools where users work in wide data views and know the sections by icon.\n\n## When not to use\n\n- The main sections of the application: use [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs).\n- A section with 5 pages or fewer: use [`tabs`](?path=/docs/components-navigation-tabs--docs) or links in the page.\n- A hierarchy deeper than 2 levels: reorganize the content, or use [`tree-view`](?path=/docs/components-data-display-tree-view--docs).\n- Steps of a task: use [`stepper`](?path=/docs/components-navigation-stepper--docs).\n\n## Content rules\n\n1. Name each link with the page noun, such as "Pending approval". Use sentence case, at most 3 words, and no final period.\n2. Order links from most to least used. Put "Overview" first when the section has one.\n3. Give every top-level item an icon when the navigation can be collapsed. Do not use an icon for a child link. In the rail a group shows only its icon, so give it a page of its own, or a link as its first child.\n4. The button text is "In this section". The nav\'s accessible name names the section, such as "Projects section".\n5. Set `sticky` for a menu beside a long page: it stays in view, below a header that stays at the top, and scrolls by itself when it is longer than the window.\n6. The entries are the ones that [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) takes, so one list can stand here on a wide page and open from a button on a narrow one. The guidance of [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) lists the fields. This navigation draws all of them but `shortcut`, `type` and `checked`.\n7. Use a [`heading`](?path=/docs/components-content-heading--docs) or a [`divider`](?path=/docs/components-content-divider--docs) to part more than 7 entries. An entry without `href` is an action: [`cf-select`](?path=/docs/components-inputs-select--docs) reports it.\n\n## Accessibility\n\n- 1.4.3 Contrast (minimum): link text meets 4.5:1 on [`color.background.surface`](?path=/story/tokens-colors--all) and on [`color.state.selected`](?path=/story/tokens-colors--all).\n- 1.4.1 Use of color: the current link has a start bar and bold text.\n- 2.4.7 Focus visible: the focus ring is inside the link so that it is never clipped.\n- 2.4.8 Location: `aria-current="page"` marks the current link.\n- 2.5.8 Target size (minimum): links and chevron buttons are 40 px or taller.\n- 4.1.2 Name, role, value: the group button exposes `aria-expanded`. A rail link keeps its label as the accessible name and as the `title`.\n- 1.4.10 Reflow: the narrow form fits 320 CSS pixels.\n- ARIA pattern: Disclosure Navigation (WAI-ARIA Authoring Practices). Links are native `a` elements, and the rail does not hide the label from assistive technology.\n\n## Events\n\nListen on the `<cf-side-navigation>` itself:\n\n```js\ndocument.querySelector(\'cf-side-navigation\').addEventListener(\'cf-close\', (event) => console.log(event.detail));\n```\n\nThe table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.\n\n## Related items\n\n- [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs): the main sections, above the section navigation.\n- [`grid`](?path=/docs/components-layout-primitives-grid--docs): puts the menu beside the content, with `cf-grid--side-start cf-grid--side-fit`.\n- [`band`](?path=/docs/components-layout-primitives-band--docs): the bar of the header, which stays at the top of the window with `cf-band--sticky`.\n- [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): the same list of entries, behind a button.\n- [`tabs`](?path=/docs/components-navigation-tabs--docs): switches views on one page.\n- [`breadcrumb`](?path=/docs/components-navigation-breadcrumb--docs): shows the path to the current page.\n- [`tree-view`](?path=/docs/components-data-display-tree-view--docs): for a hierarchy deeper than 2 levels.',components:{"cf-side-navigation":{attributes:{collapsed:`collapsed`,label:`label`,open:`open`,sticky:`sticky`,toggleLabel:`toggle-label`},defaults:{collapsed:!1,items:[],open:!1,sticky:!1}}},events:[`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-open`,`cf-select`]}}},G={name:`Side navigation with a group`,args:{collapsed:!1,items:[{label:`Overview`,href:`#overview`,icon:`home`},{label:`Projects`,icon:`folder`,children:[{label:`Active`,href:`#active`,current:!0},{label:`Archived`,href:`#archived`}]},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Team`,href:`#team`,icon:`users`},{label:`Settings`,href:`#settings`,icon:`settings`}],open:!1,sticky:!1,label:`Workspace`,innerHTML:``},parameters:{confection:{tag:`cf-side-navigation`}}},K={name:`Links and actions under headings`,args:{collapsed:!1,items:[{label:`Orders`,href:`#orders`,icon:`cart`,current:!0,heading:`Shop`},{label:`Returns`,href:`#returns`,icon:`refresh`},{label:`Forecast`,icon:`chart`,disabled:!0},{label:`Invite a person`,value:`invite`,icon:`person`,heading:`Team`,divider:!0},{label:`Export`,icon:`download`,children:[{label:`Orders`,value:`export-orders`},{label:`Customers`,value:`export-customers`}]},{label:`Close the shop`,value:`close`,icon:`trash`,warning:!0,divider:!0}],open:!0,sticky:!1,label:`Shop`,innerHTML:``},parameters:{confection:{tag:`cf-side-navigation`}}},q={name:`Collapsed to icons`,args:{collapsed:!0,items:[{label:`Overview`,href:`#overview`,icon:`home`},{label:`Projects`,icon:`folder`,children:[{label:`Active`,href:`#active`,current:!0},{label:`Archived`,href:`#archived`}]},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Team`,href:`#team`,icon:`users`},{label:`Settings`,href:`#settings`,icon:`settings`}],open:!1,sticky:!1,label:`Workspace`,innerHTML:``},parameters:{confection:{tag:`cf-side-navigation`}}},en=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  "name": "Side navigation with a group",
  "args": {
    "collapsed": false,
    "items": [
      {
        "label": "Overview",
        "href": "#overview",
        "icon": "home"
      },
      {
        "label": "Projects",
        "icon": "folder",
        "children": [
          {
            "label": "Active",
            "href": "#active",
            "current": true
          },
          {
            "label": "Archived",
            "href": "#archived"
          }
        ]
      },
      {
        "label": "Reports",
        "href": "#reports",
        "icon": "chart"
      },
      {
        "label": "Team",
        "href": "#team",
        "icon": "users"
      },
      {
        "label": "Settings",
        "href": "#settings",
        "icon": "settings"
      }
    ],
    "open": false,
    "sticky": false,
    "label": "Workspace",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-side-navigation"
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Links and actions under headings",
  "args": {
    "collapsed": false,
    "items": [
      {
        "label": "Orders",
        "href": "#orders",
        "icon": "cart",
        "current": true,
        "heading": "Shop"
      },
      {
        "label": "Returns",
        "href": "#returns",
        "icon": "refresh"
      },
      {
        "label": "Forecast",
        "icon": "chart",
        "disabled": true
      },
      {
        "label": "Invite a person",
        "value": "invite",
        "icon": "person",
        "heading": "Team",
        "divider": true
      },
      {
        "label": "Export",
        "icon": "download",
        "children": [
          {
            "label": "Orders",
            "value": "export-orders"
          },
          {
            "label": "Customers",
            "value": "export-customers"
          }
        ]
      },
      {
        "label": "Close the shop",
        "value": "close",
        "icon": "trash",
        "warning": true,
        "divider": true
      }
    ],
    "open": true,
    "sticky": false,
    "label": "Shop",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-side-navigation"
    }
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  "name": "Collapsed to icons",
  "args": {
    "collapsed": true,
    "items": [
      {
        "label": "Overview",
        "href": "#overview",
        "icon": "home"
      },
      {
        "label": "Projects",
        "icon": "folder",
        "children": [
          {
            "label": "Active",
            "href": "#active",
            "current": true
          },
          {
            "label": "Archived",
            "href": "#archived"
          }
        ]
      },
      {
        "label": "Reports",
        "href": "#reports",
        "icon": "chart"
      },
      {
        "label": "Team",
        "href": "#team",
        "icon": "users"
      },
      {
        "label": "Settings",
        "href": "#settings",
        "icon": "settings"
      }
    ],
    "open": false,
    "sticky": false,
    "label": "Workspace",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-side-navigation"
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var nn=e({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>an,default:()=>rn}),rn,J,Y,X,an;function on(){return(on=t((()=>{o(),rn={render:f,id:`components-navigation-stepper`,title:`Components/Navigation/Stepper: cf-stepper cf-stepper-step`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},backLabel:{control:`text`,name:`backLabel`,description:'The text of the button that goes back. Without it, the text `back` of the language of the page: "Back" in English.',table:{category:`Settings`,type:{summary:`string`}}},continueLabel:{control:`text`,name:`continueLabel`,description:'The text of the button that goes to the next step. Without it, the text `continue` of the language of the page: "Continue" in English.',table:{category:`Settings`,type:{summary:`string`}}},current:{control:`number`,name:`current`,description:`The position of the current step, counted from 1. One more than the number of steps means that all are completed.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},errorStep:{control:`number`,name:`errorStep`,description:`The position of the step that has errors, counted from 1. 0 means no step has errors.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},finishLabel:{control:`text`,name:`finishLabel`,description:'The text of that button on the last step. Without it, the text `done` of the language of the page: "Done" in English.',table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:'The accessible name of the stepper. Without it, the text `progress` of the language of the page: "Progress" in English.',table:{category:`Settings`,type:{summary:`string`}}},noActions:{control:`boolean`,name:`noActions`,description:"Draws no Continue and Back buttons. The page moves through the steps by setting `current`.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},noLinks:{control:`boolean`,name:`noLinks`,description:`Leaves out the links and buttons of the completed steps.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},steps:{control:`object`,name:`steps`,description:`Set this array of { label, href } instead of the child tags, for steps without content.`,table:{category:`Settings`,type:{summary:`StepperStep[]`,detail:`export interface StepperStep {
  readonly label: string;
  readonly href: string;
}`},defaultValue:{summary:`[]`}}},vertical:{control:`boolean`,name:`vertical`,description:`Draws the steps one under the other, with the content of the current step inside it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-stepper slot ":{name:`default`,description:"The steps, as `cf-stepper-step` tags, in order.",control:!1,table:{category:`Slots`}},"cf-stepper slot actions":{name:`actions`,description:`More buttons beside Continue and Back, such as one that saves for later.`,control:!1,table:{category:`Slots`}},"cf-stepper slot done":{name:`done`,description:`What shows after the last step, such as a confirmation.`,control:!1,table:{category:`Slots`}},"cf-stepper event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-stepper event cf-change":{name:`cf-change`,description:"The stepper moved to another step. The detail holds `step`, counted from 1.",control:!1,table:{category:`Events`,type:{summary:`{ step: number; }`}}},"cf-stepper event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-stepper event cf-complete":{name:`cf-complete`,description:`The user went on from the last step.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-stepper event cf-continue":{name:`cf-continue`,description:"The user chose Continue. Cancelable: the page checks the step and cancels the event to stay. The detail holds `step`, counted from 1.",control:!1,table:{category:`Events`,type:{summary:`{ step: number; }`}}},"cf-stepper event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-stepper event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-stepper event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-stepper-step href":{control:!1,name:`href`,description:`The address the link opens.`,table:{category:`Settings of cf-stepper-step`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-stepper-step label":{control:!1,name:`label`,description:`The name of the step.`,table:{category:`Settings of cf-stepper-step`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-stepper-step slot ":{name:`default`,description:`The content of the step.`,control:!1,table:{category:`Slots of cf-stepper-step`}}},parameters:{docs:{description:{component:"A stepper shows the steps of a process and where the user is. Each step is a `cf-stepper-step` between the tags, with its name in `label`. The `current` attribute is the position of the current step: the steps before it are completed and the steps after it have not started. The steps run across, or down with `vertical`. A step may hold content: the fields of a form, text, a table, anything. Then the stepper is a workflow. It shows the content of the current step, under the steps when they run across and inside the step when they run down, with a Continue and a Back button. Continue sends `cf-continue`, which the page cancels to stay on the step. A step that holds a [`cf-form`](?path=/docs/components-inputs-form--docs) goes on only when that form finds nothing wrong. After the last step the stepper sends `cf-complete` and shows the `done` slot. A completed step is a way back to it, until the steps are finished. Focus moves to the content of the new step. With `no-actions` the stepper draws no buttons, and the page moves through the steps by setting `current`. Without content the stepper only shows the position, for a process whose steps are pages of their own: a completed step with an `href` is a link back to it.\n\n`<cf-stepper>` `<cf-stepper-step>`"}},confection:{title:`Stepper`,guidance:`## When to use

- A form or process has 3 to 7 steps in a fixed order, such as "Request a service project" in 4 steps.
- The user needs to see how far along they are and what is left, on every step.
- A long request is easier in short steps: each step holds its fields, and the stepper shows one step at a time with Continue and Back.
- A task that is not a form runs in a fixed order, such as an import: upload, match, check, run. Each step holds its content.
- The steps are pages of their own and need the same step markers on every page: steps without content.

## When not to use

- The steps can be done in any order, or the user returns to them over days: use a [\`table\`](?path=/docs/components-data-display-table--docs) of the tasks with a status on each row.
- A process has 2 steps, or a single long step: show the text "Step 1 of 2" in an [\`eyebrow-label\`](?path=/docs/components-text-styles-eyebrow-label--docs).
- A form has 7 fields or fewer that fit on one screen: use one form, as the example "Form page" shows.
- A settings area where the user changes any group at any time: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs) and save each group on its own.
- The user switches between views of the same content: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- Only a share of work done matters, not the names of the steps: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs).
- The page is a record of what already happened, such as a request history: use [\`timeline\`](?path=/docs/components-data-display-timeline--docs).

## Content rules

1. A label is a noun phrase of 1 to 3 words that names what the user does in the step: "Project details", "Budget", "Review".
2. Use sentence case and no final period.
3. The labels match the headings of the pages they name.
4. The status uses the fixed words: "Completed", "Current step", "Not started", "Has errors".
5. The number in a marker is the position of the step. Numbers start at 1.
6. Name the whole flow with \`label\`: "Request a service project".
7. The button says "Continue" on every step but the last. Name the last one for what it does with \`finish-label\`: "Submit request", "Start the import".
8. A step asks 1 question or a few related questions, at most 5 fields.
9. A form ends with a step that shows the answers, each with a way to change it, before the button that submits.

## Accessibility

- 1.3.1 Info and relationships: the stepper is an ordered list with an accessible name. The current step has \`aria-current="step"\`.
- 1.4.1 Use of color: each state has its own marker shape and its own status word.
- 1.4.3 Contrast (minimum): label and status text meet 4.5:1 in every state in both modes.
- 1.4.11 Non-text contrast: markers and connectors meet 3:1 against the surface.
- 2.4.3 Focus order: after Continue, Back, or a choice of a completed step, focus moves to the content of the new step, which is a group named "Step 2 of 4: Budget".
- 2.4.7 Focus visible: the focus ring on a link meets 3:1.
- 3.2.2 On input: changing a field never moves to another step.
- 3.3.1, 3.3.3: with a [\`form\`](?path=/docs/components-inputs-form--docs) in a step, each error shows at its field and in a list at the top. Continue stays on the step until that form finds nothing wrong.
- 2.5.8 Target size (minimum): a link is at least 24 px tall.
- 4.1.2 Name, role, value: the marker content is decorative. The label and status carry the name and the state.
- ARIA pattern: None.

## Events

Listen on the \`<cf-stepper>\` itself:

\`\`\`js
document.querySelector('cf-stepper').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`timeline\`](?path=/docs/components-data-display-timeline--docs): a record of what happened, with a status on each event.
- [\`form\`](?path=/docs/components-inputs-form--docs): checks the answers of a step.
- [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs): the answers on the last step of a form.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): a share of work done, with no step names.
- [\`table\`](?path=/docs/components-data-display-table--docs): steps in any order, each with its status.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): peer views, not a sequence.`,components:{"cf-stepper":{attributes:{backLabel:`back-label`,continueLabel:`continue-label`,current:`current`,errorStep:`error-step`,finishLabel:`finish-label`,label:`label`,noActions:`no-actions`,noLinks:`no-links`,vertical:`vertical`},defaults:{current:1,errorStep:0,noActions:!1,noLinks:!1,steps:[],vertical:!1}},"cf-stepper-step":{attributes:{href:`href`,label:`label`},defaults:{href:``,label:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-complete`,`cf-continue`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},J={name:`A form in steps, across`,args:{current:2,errorStep:0,noActions:!1,noLinks:!1,steps:[],vertical:!1,label:`Request a workload`,innerHTML:`<cf-stepper-step label="Workload">
  <cf-form>
    <form novalidate class="cf-stack">
      <cf-text-input
        name="workload"
        label="Workload name"
        hint="The name your team uses for the application."
      ></cf-text-input>
    </form>
  </cf-form>
</cf-stepper-step>
<cf-stepper-step label="Budget">
  <cf-form>
    <form novalidate class="cf-stack">
      <cf-text-input
        name="budget"
        label="Monthly budget"
        prefix-text="$"
        inputmode="numeric"
        width="10"
        hint="Whole dollars, for example 12000."
      ></cf-text-input>
      <cf-text-input
        name="billing"
        label="Billing code"
        width="10"
        hint="The 8 characters on your budget sheet."
      ></cf-text-input>
    </form>
  </cf-form>
</cf-stepper-step>
<cf-stepper-step label="Contacts">
  <cf-form>
    <form novalidate class="cf-stack">
      <cf-text-input
        name="contact"
        label="Technical contact email address"
        type="email"
      ></cf-text-input>
    </form>
  </cf-form>
</cf-stepper-step>
<cf-button slot="actions" variant="secondary">Save for later</cf-button>`},parameters:{confection:{tag:`cf-stepper`}}},Y={name:`A workflow that is not a form, down`,args:{current:2,errorStep:0,noActions:!1,noLinks:!1,steps:[],vertical:!0,label:`Import customers`,continueLabel:`Check the rows`,innerHTML:`<cf-stepper-step label="Upload the file">
  <p class="cf-paragraph cf-body-text">customers-2026.csv, 1,240 rows.</p>
</cf-stepper-step>
<cf-stepper-step label="Match the columns">
  <p class="cf-paragraph cf-body-text">
    Each column of the file goes to one field. Check the three that were matched
    by name.
  </p>
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Company">Customer name</cf-key-value-list-row>
    <cf-key-value-list-row label="Mail">Email address</cf-key-value-list-row>
    <cf-key-value-list-row label="Town">City</cf-key-value-list-row>
  </cf-key-value-list>
</cf-stepper-step>
<cf-stepper-step label="Check the rows">
  <p class="cf-paragraph cf-body-text">
    Rows with a problem are listed here before anything is saved.
  </p>
</cf-stepper-step>
<cf-stepper-step label="Import">
  <p class="cf-paragraph cf-body-text">
    The import runs in the background. You can leave the page.
  </p>
</cf-stepper-step>`},parameters:{confection:{tag:`cf-stepper`}}},X={name:`The position alone, with links back and a step with an error`,args:{current:4,errorStep:2,noActions:!1,noLinks:!1,steps:[],vertical:!1,label:`Application progress`,innerHTML:`<cf-stepper-step label="Details" href="#details"></cf-stepper-step>
<cf-stepper-step label="Documents" href="#documents"></cf-stepper-step>
<cf-stepper-step label="Review" href="#review"></cf-stepper-step>
<cf-stepper-step label="Payment"></cf-stepper-step>`},parameters:{confection:{tag:`cf-stepper`}}},an=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "A form in steps, across",
  "args": {
    "current": 2,
    "errorStep": 0,
    "noActions": false,
    "noLinks": false,
    "steps": [],
    "vertical": false,
    "label": "Request a workload",
    "innerHTML": "<cf-stepper-step label=\\"Workload\\">\\n  <cf-form>\\n    <form novalidate class=\\"cf-stack\\">\\n      <cf-text-input\\n        name=\\"workload\\"\\n        label=\\"Workload name\\"\\n        hint=\\"The name your team uses for the application.\\"\\n      ></cf-text-input>\\n    </form>\\n  </cf-form>\\n</cf-stepper-step>\\n<cf-stepper-step label=\\"Budget\\">\\n  <cf-form>\\n    <form novalidate class=\\"cf-stack\\">\\n      <cf-text-input\\n        name=\\"budget\\"\\n        label=\\"Monthly budget\\"\\n        prefix-text=\\"$\\"\\n        inputmode=\\"numeric\\"\\n        width=\\"10\\"\\n        hint=\\"Whole dollars, for example 12000.\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        name=\\"billing\\"\\n        label=\\"Billing code\\"\\n        width=\\"10\\"\\n        hint=\\"The 8 characters on your budget sheet.\\"\\n      ></cf-text-input>\\n    </form>\\n  </cf-form>\\n</cf-stepper-step>\\n<cf-stepper-step label=\\"Contacts\\">\\n  <cf-form>\\n    <form novalidate class=\\"cf-stack\\">\\n      <cf-text-input\\n        name=\\"contact\\"\\n        label=\\"Technical contact email address\\"\\n        type=\\"email\\"\\n      ></cf-text-input>\\n    </form>\\n  </cf-form>\\n</cf-stepper-step>\\n<cf-button slot=\\"actions\\" variant=\\"secondary\\">Save for later</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-stepper"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "A workflow that is not a form, down",
  "args": {
    "current": 2,
    "errorStep": 0,
    "noActions": false,
    "noLinks": false,
    "steps": [],
    "vertical": true,
    "label": "Import customers",
    "continueLabel": "Check the rows",
    "innerHTML": "<cf-stepper-step label=\\"Upload the file\\">\\n  <p class=\\"cf-paragraph cf-body-text\\">customers-2026.csv, 1,240 rows.</p>\\n</cf-stepper-step>\\n<cf-stepper-step label=\\"Match the columns\\">\\n  <p class=\\"cf-paragraph cf-body-text\\">\\n    Each column of the file goes to one field. Check the three that were matched\\n    by name.\\n  </p>\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Company\\">Customer name</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Mail\\">Email address</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Town\\">City</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-stepper-step>\\n<cf-stepper-step label=\\"Check the rows\\">\\n  <p class=\\"cf-paragraph cf-body-text\\">\\n    Rows with a problem are listed here before anything is saved.\\n  </p>\\n</cf-stepper-step>\\n<cf-stepper-step label=\\"Import\\">\\n  <p class=\\"cf-paragraph cf-body-text\\">\\n    The import runs in the background. You can leave the page.\\n  </p>\\n</cf-stepper-step>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-stepper"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "The position alone, with links back and a step with an error",
  "args": {
    "current": 4,
    "errorStep": 2,
    "noActions": false,
    "noLinks": false,
    "steps": [],
    "vertical": false,
    "label": "Application progress",
    "innerHTML": "<cf-stepper-step label=\\"Details\\" href=\\"#details\\"></cf-stepper-step>\\n<cf-stepper-step label=\\"Documents\\" href=\\"#documents\\"></cf-stepper-step>\\n<cf-stepper-step label=\\"Review\\" href=\\"#review\\"></cf-stepper-step>\\n<cf-stepper-step label=\\"Payment\\"></cf-stepper-step>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-stepper"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}var sn=e({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ln,default:()=>cn}),cn,Z,Q,$,ln;function un(){return(un=t((()=>{o(),cn={render:f,id:`components-navigation-tabs`,title:`Components/Navigation/Tabs: cf-tabs cf-tabs-panel`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`The accessible name of the list of tabs.`,table:{category:`Settings`,type:{summary:`string`}}},orientation:{control:`select`,options:[`horizontal`,`vertical`],name:`orientation`,description:`Where the tabs stand: horizontal, in a row above the panel, or vertical, in a column beside it. In a narrow space the column stands above the panel.`,table:{category:`Settings`,type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:`"horizontal"`}}},selected:{control:`number`,name:`selected`,description:`The position of the selected tab, counted from 0.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},variant:{control:`select`,options:[`default`,`contained`],name:`variant`,description:`The look of the tabs and their panels: default or contained.`,table:{category:`Settings`,type:{summary:`'default' | 'contained'`},defaultValue:{summary:`"default"`}}},"cf-tabs slot ":{name:`default`,description:"The `cf-tabs-panel` elements.",control:!1,table:{category:`Slots`}},"cf-tabs event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-tabs event cf-change":{name:`cf-change`,description:"When the user selects a tab. `detail.index` is the zero-based index of the new tab.",control:!1,table:{category:`Events`,type:{summary:`{ index: number; }`}}},"cf-tabs event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-tabs event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-tabs event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-tabs event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-tabs-panel badge":{control:!1,name:`badge`,description:`A count after the label of the tab.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`string`}}},"cf-tabs-panel disabled":{control:!1,name:`disabled`,description:`Turns the tab off: it cannot be used and the keyboard skips it.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-tabs-panel iconStart":{control:!1,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:`An icon before the label of the tab.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},"cf-tabs-panel label":{control:!1,name:`label`,description:`The text of the tab that shows the panel.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`string`}}},"cf-tabs-panel variant":{control:!1,options:[`default`,`contained`],name:`variant`,description:`The look of the panel: default or contained.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`'default' | 'contained'`},defaultValue:{summary:`"default"`}}},"cf-tabs-panel slot ":{name:`default`,description:`The panel content.`,control:!1,table:{category:`Slots of cf-tabs-panel`}}},parameters:{docs:{description:{component:"A set of tabs that switch between panels of related content. Put one `cf-tabs-panel` for each tab inside it.\n\n`<cf-tabs>` `<cf-tabs-panel>`"}},confection:{title:`Tabs`,guidance:`## When to use

- A page shows one subject, such as a service project, and splits it into 2 to 7 views that the user compares or revisits.
- The views have the same level of importance and the user needs only one at a time.
- The tab bar sits at the top of a card or a page section.

## When not to use

- The views are separate pages with their own address and their own place in the site: use [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs) and navigation links.
- The user moves through steps in an order: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
- The content is a long document with sections: use headings, or [\`accordion\`](?path=/docs/components-data-display-accordion--docs) for optional detail.
- The choice changes how a single control or list is shown, such as table or chart: use [\`button-group\`](?path=/docs/components-actions-button-group--docs) with \`selection\`.

## Content rules

1. A tab label names the content in 1 to 3 words in sentence case: "Overview", "Security findings".
2. Do not use more than 7 tabs. Do not use tabs for fewer than 2 views.
3. Keep labels parallel: all nouns or all noun phrases.
4. A badge holds a count of items that need attention, such as open findings. Show 99+ for larger counts.
5. Keep the order of the tabs the same on every page of the same kind.
6. Do not put a form that spans several tabs under tabs. The user cannot see what they have not filled in.
7. Give every tab of a set an icon or none. The icon goes before the label and never replaces it.
8. Use vertical tabs when the labels are long or there are more tabs than fit in one row, such as in settings. Keep the row for 2 to 5 short labels.

## Accessibility

- 1.3.1 Info and relationships: the tab list, tabs, and panels carry the tablist, tab, and tabpanel roles. Each panel takes its name from its label.
- 1.4.1 Use of color: the selected tab has semibold text and a bottom indicator as well as color.
- 1.4.3 Contrast (minimum): tab text meets 4.5:1 on the surface in every state, in both modes.
- 1.4.11 Non-text contrast: the indicator meets 3:1 against the surface.
- 2.1.1 Keyboard: the left and right arrow keys, Home, and End move through the tabs. In vertical tabs the up and down arrow keys do.
- 2.4.3 Focus order: Tab goes from the selected tab into its panel.
- 2.4.7 Focus visible: the focus ring sits inside the tab and meets 3:1.
- 2.5.8 Target size (minimum): every tab is 48 px tall.
- 4.1.2 Name, role, value: \`aria-selected\` reports the selected tab. A disabled tab sets \`aria-disabled\`. Vertical tabs set \`aria-orientation\`.
- ARIA pattern: Tabs (WAI-ARIA Authoring Practices), automatic activation.

## Events

Listen on the \`<cf-tabs>\` itself:

\`\`\`js
document.querySelector('cf-tabs').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs): shows where the page sits in the site.
- [\`link\`](?path=/docs/components-actions-link--docs): navigation between separate pages.
- [\`button-group\`](?path=/docs/components-actions-button-group--docs) with \`selection\`: a choice that changes how one body of content is shown.
- [\`accordion\`](?path=/docs/components-data-display-accordion--docs): panels the user opens one by one.
- [\`card\`](?path=/docs/components-cards-card--docs): the contained variant sits on a card header.`,components:{"cf-tabs":{attributes:{label:`label`,orientation:`orientation`,selected:`selected`,variant:`variant`},defaults:{orientation:`horizontal`,selected:0,variant:`default`}},"cf-tabs-panel":{attributes:{badge:`badge`,disabled:`disabled`,iconStart:`icon-start`,label:`label`,variant:`variant`},defaults:{disabled:!1,variant:`default`}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},Z={name:`Default tabs`,args:{orientation:`horizontal`,selected:0,variant:`default`,label:`Project sections`,innerHTML:`<cf-tabs-panel label="Overview">A summary of the project.</cf-tabs-panel>
<cf-tabs-panel label="Activity">Recent changes by the team.</cf-tabs-panel>
<cf-tabs-panel label="Files">Documents and exports.</cf-tabs-panel>`},parameters:{confection:{tag:`cf-tabs`}}},Q={name:`Contained tabs with a count and a tab that is not available`,args:{orientation:`horizontal`,selected:0,variant:`contained`,innerHTML:`<cf-tabs-panel label="Inbox" badge="12">Twelve new messages.</cf-tabs-panel>
<cf-tabs-panel label="Sent">Messages you sent.</cf-tabs-panel>
<cf-tabs-panel label="Archive" disabled>Nothing here.</cf-tabs-panel>`},parameters:{confection:{tag:`cf-tabs`}}},$={name:`Vertical tabs with icons, second tab selected`,args:{orientation:`vertical`,selected:1,variant:`default`,label:`Settings`,innerHTML:`<cf-tabs-panel label="General" icon-start="settings">Name and language.</cf-tabs-panel>
<cf-tabs-panel label="Notifications" icon-start="bell" badge="3">Email and alerts.</cf-tabs-panel>
<cf-tabs-panel label="Security" icon-start="lock">Password and sign in.</cf-tabs-panel>
<cf-tabs-panel label="Billing" icon-start="credit-card">Plan and invoices.</cf-tabs-panel>`},parameters:{confection:{tag:`cf-tabs`}}},ln=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Default tabs",
  "args": {
    "orientation": "horizontal",
    "selected": 0,
    "variant": "default",
    "label": "Project sections",
    "innerHTML": "<cf-tabs-panel label=\\"Overview\\">A summary of the project.</cf-tabs-panel>\\n<cf-tabs-panel label=\\"Activity\\">Recent changes by the team.</cf-tabs-panel>\\n<cf-tabs-panel label=\\"Files\\">Documents and exports.</cf-tabs-panel>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-tabs"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "Contained tabs with a count and a tab that is not available",
  "args": {
    "orientation": "horizontal",
    "selected": 0,
    "variant": "contained",
    "innerHTML": "<cf-tabs-panel label=\\"Inbox\\" badge=\\"12\\">Twelve new messages.</cf-tabs-panel>\\n<cf-tabs-panel label=\\"Sent\\">Messages you sent.</cf-tabs-panel>\\n<cf-tabs-panel label=\\"Archive\\" disabled>Nothing here.</cf-tabs-panel>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-tabs"
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "Vertical tabs with icons, second tab selected",
  "args": {
    "orientation": "vertical",
    "selected": 1,
    "variant": "default",
    "label": "Settings",
    "innerHTML": "<cf-tabs-panel label=\\"General\\" icon-start=\\"settings\\">Name and language.</cf-tabs-panel>\\n<cf-tabs-panel label=\\"Notifications\\" icon-start=\\"bell\\" badge=\\"3\\">Email and alerts.</cf-tabs-panel>\\n<cf-tabs-panel label=\\"Security\\" icon-start=\\"lock\\">Password and sign in.</cf-tabs-panel>\\n<cf-tabs-panel label=\\"Billing\\" icon-start=\\"credit-card\\">Plan and invoices.</cf-tabs-panel>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-tabs"
    }
  }
}`,...$.parameters?.docs?.source}}}})))()}export{ee as bottom_navigation_stories_exports,te as breadcrumb_stories_exports,ne as context_menu_stories_exports,se as dropdown_menu_stories_exports,ue as in_page_navigation_stories_exports,a as init_bottom_navigation_stories,d as init_breadcrumb_stories,_ as init_context_menu_stories,le as init_dropdown_menu_stories,tt as init_in_page_navigation_stories,k as init_menubar_stories,F as init_pagination_stories,V as init_previous_and_next_pager_stories,lt as init_primary_navigation_stories,tn as init_side_navigation_stories,on as init_stepper_stories,un as init_tabs_stories,nt as menubar_stories_exports,it as pagination_stories_exports,at as previous_and_next_pager_stories_exports,ot as primary_navigation_stories_exports,ut as side_navigation_stories_exports,nn as stepper_stories_exports,sn as tabs_stories_exports};