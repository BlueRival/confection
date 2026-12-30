import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-screen-app-shell`,title:`Components/Screen/App shell: cf-app-shell`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},density:{control:`select`,options:[`default`,`compact`],name:`density`,description:`How much space a row takes.`,table:{category:`Settings`,type:{summary:`'default' | 'compact'`},defaultValue:{summary:`"default"`}}},header:{control:`select`,options:[`fixed`,`static`],name:`header`,description:"Whether the header stays at the top of the window while the page moves (`fixed`), or moves with the page (`static`).",table:{category:`Settings`,type:{summary:`'fixed' | 'static'`},defaultValue:{summary:`"fixed"`}}},paneLabel:{control:`text`,name:`paneLabel`,description:'The accessible name of the supporting pane. Without it, the text `supportingInformation` of the language of the page: "Supporting information" in English.',table:{category:`Settings`,type:{summary:`string`}}},skipLabel:{control:`text`,name:`skipLabel`,description:'The text of the link that skips to the main content. Without it, the text `skipToContent` of the language of the page: "Skip to main content" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-app-shell slot ":{name:`default`,description:`The main region: the title of the screen and its content. Each child is spaced as one block.`,control:!1,table:{category:`Slots`}},"cf-app-shell slot banner":{name:`banner`,description:`A banner along the top edge. It scrolls away with the page.`,control:!1,table:{category:`Slots`}},"cf-app-shell slot footer":{name:`footer`,description:`The footer of the application, such as a band with links and a legal line.`,control:!1,table:{category:`Slots`}},"cf-app-shell slot header":{name:`header`,description:`The header of the application, such as a band with the name, the navigation and the actions. It sticks to the top from the default range.`,control:!1,table:{category:`Slots`}},"cf-app-shell slot nav":{name:`nav`,description:"The side navigation, a [`cf-side-navigation`](?path=/docs/components-navigation-side-navigation--docs). Leave it empty for a screen without navigation.",control:!1,table:{category:`Slots`}},"cf-app-shell slot pane":{name:`pane`,description:`A supporting pane after the main region, such as help or related links.`,control:!1,table:{category:`Slots`}},"cf-app-shell event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-app-shell event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-app-shell event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-app-shell event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-app-shell event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"The app shell is the frame of an application screen: the skip link, a banner, the header region, the side navigation, the main region, a supporting pane, and the footer region. Each region is a named slot. The header and the footer hold what the application puts there, normally a [`header`](?path=/docs/examples-navigation-header--docs) and a [`footer`](?path=/docs/examples-navigation-footer--docs) element with a band and a container. The content between the tags is the main region, normally the title of the screen and then its content. A region with nothing in it is not drawn. The header stays at the top of the window while the page moves, unless [`header`](?path=/docs/examples-navigation-header--docs) is `static`. The shell draws the skip link and sends focus to the main region when it is used.\n\n`<cf-app-shell>`"},story:{inline:!1,height:`640px`}},confection:{title:`App shell`,guidance:`## When to use

- Every authenticated application screen and every customer-facing page: the shell is the outer frame, and the other screen and page layouts fill its main region.
- A screen that needs persistent navigation between the sections of a service.
- A screen that needs the header and the footer in the same place on every page.

## When not to use

- A document, report, or slide: use the document or slide layouts.
- A full-screen task that must not show navigation, such as a signature step: keep the banner, header, and footer, and omit the side navigation (see "Variants and states").
- A marketing page outside a company service: use the company website templates.

## Content rules

1. The main region starts with 1 \`h1\` that names the screen: "Overview", "Pending approvals".
2. The eyebrow names the service or section. The lead text states the situation in 1 or 2 sentences with figures.
3. The primary action of the page is the first button after the title. There is 1 primary action per page.
4. The side navigation labels are nouns, in sentence case. The current page is marked with \`aria-current="page"\`.
5. The footer holds the same links on every page.
6. The header stays at the top of the window. Set [\`header\`](?path=/docs/examples-navigation-header--docs) to \`static\` for a tall header, or where the screen needs every line of the window.

## Accessibility

- 2.4.1 Bypass blocks: the skip link is the first focusable element and the \`main\` landmark exists once.
- 1.3.1 Info and relationships: the title of the screen is a real heading. The skip link names a region inside the shell, so the shell moves focus to \`main\` itself when the link is used.
- 1.3.1 Info and relationships: put a [\`header\`](?path=/docs/examples-navigation-header--docs) element in the header region and a [\`footer\`](?path=/docs/examples-navigation-footer--docs) element in the footer region. The landmarks are \`banner\` (the header), \`navigation\` (primary and side, each with its own label), \`main\`, \`complementary\` (the pane, labelled), and \`contentinfo\` (the footer).
- 2.4.3 Focus order: the DOM order matches the visual order at every range.
- 2.4.11 Focus not obscured: the sticky header never covers the focused element, so \`main\` and anchors set a scroll margin equal to the header height.
- 1.4.10 Reflow: the shell has no sideways scrolling at 320 CSS pixels.
- 2.5.8 Target size: the navigation targets are at least 44 px high on narrow and default screens.
- ARIA pattern: Disclosure Navigation for the narrow side navigation.

## Events

Listen on the \`<cf-app-shell>\` itself:

\`\`\`js
document.querySelector('cf-app-shell').addEventListener('cf-blur', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`band\`](?path=/docs/components-layout-primitives-band--docs), [\`container\`](?path=/docs/components-layout-primitives-container--docs), [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs), [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): what the regions hold.
- [\`list-and-detail\`](?path=/docs/components-screen-list-and-detail--docs), [\`split-panel-screen\`](?path=/docs/components-screen-split-panel-screen--docs): screens that fill the main region.`,components:{"cf-app-shell":{attributes:{density:`density`,header:`header`,paneLabel:`pane-label`,skipLabel:`skip-label`},defaults:{density:`default`,header:`fixed`}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},o={name:`Header, navigation, and footer`,args:{density:`default`,header:`fixed`,innerHTML:`<header slot="header" class="cf-band cf-band--brand cf-band--tight">
  <div class="cf-container cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight">
      <a class="cf-link cf-link--standalone" href="#home"><strong class="cf-heading cf-heading--title-md">Records
      portal</strong></a><span class="cf-caption-text">Records team</span>
    </div>
    <cf-button variant="secondary" size="sm">Sign out</cf-button>
  </div>
</header>
<cf-side-navigation slot="nav" label="Workspace" data-inner="nav"></cf-side-navigation>
<header class="cf-cluster cf-cluster--between cf-cluster--bottom">
  <div class="cf-stack cf-stack--tight">
    <p class="cf-eyebrow-label">Records portal</p>
    <h1 class="cf-page-title">Overview</h1>
    <p class="cf-lead-paragraph">
      You manage 4 projects for 3 teams. 1 project needs a budget review before
      November 15, 2026.
    </p>
  </div>
  <cf-button icon-start="plus">Request a project</cf-button>
</header>
<cf-card heading="This month at a glance" heading-level="2">
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row>
    <cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row>
    <cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row>
  </cf-key-value-list>
</cf-card>
<footer slot="footer" class="cf-band cf-band--subtle cf-band--line-above">
  <div class="cf-container cf-cluster cf-cluster--between">
    <p class="cf-caption-text">Copyright 2026 Records team.</p>
    <nav class="cf-cluster" aria-label="Legal">
      <a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a><a class="cf-link" href="#contact-us">Contact
      us</a>
    </nav>
  </div>
</footer>`,innerSettings:{nav:{items:[{label:`Overview`,href:`#overview`,icon:`home`,current:!0},{label:`Projects`,href:`#projects`,icon:`folder`},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Settings`,href:`#settings`,icon:`settings`}]}}},parameters:{confection:{tag:`cf-app-shell`}}},s={name:`With a supporting pane`,args:{density:`default`,header:`fixed`,innerHTML:`<header slot="header" class="cf-band cf-band--brand cf-band--tight">
  <div class="cf-container cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight">
      <a class="cf-link cf-link--standalone" href="#home"><strong class="cf-heading cf-heading--title-md">Records
      portal</strong></a><span class="cf-caption-text">Records team</span>
    </div>
    <cf-button variant="secondary" size="sm">Sign out</cf-button>
  </div>
</header>
<cf-side-navigation slot="nav" label="Workspace" data-inner="nav"></cf-side-navigation>
<header class="cf-cluster cf-cluster--between cf-cluster--bottom">
  <div class="cf-stack cf-stack--tight">
    <p class="cf-eyebrow-label">Records portal</p>
    <h1 class="cf-page-title">Overview</h1>
    <p class="cf-lead-paragraph">
      You manage 4 projects for 3 teams. 1 project needs a budget review before
      November 15, 2026.
    </p>
  </div>
  <cf-button icon-start="plus">Request a project</cf-button>
</header>
<cf-card heading="This month at a glance" heading-level="2">
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row>
    <cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row>
    <cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row>
  </cf-key-value-list>
</cf-card>
<div slot="pane" class="cf-stack">
  <h2 class="cf-subheading">Need help?</h2>
  <p class="cf-body-text">
    The platform team answers requests within 1 business day.
  </p>
  <cf-link href="#ticket">Submit a ticket</cf-link>
</div>
<footer slot="footer" class="cf-band cf-band--subtle cf-band--line-above">
  <div class="cf-container cf-cluster cf-cluster--between">
    <p class="cf-caption-text">Copyright 2026 Records team.</p>
    <nav class="cf-cluster" aria-label="Legal">
      <a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a><a class="cf-link" href="#contact-us">Contact
      us</a>
    </nav>
  </div>
</footer>`,innerSettings:{nav:{items:[{label:`Overview`,href:`#overview`,icon:`home`,current:!0},{label:`Projects`,href:`#projects`,icon:`folder`},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Settings`,href:`#settings`,icon:`settings`}]}}},parameters:{confection:{tag:`cf-app-shell`}}},c={name:`Internal tool, light and compact, no navigation, with a header that moves with the page`,args:{density:`compact`,header:`static`,innerHTML:`<header slot="header" class="cf-band cf-band--line-below cf-band--tight">
  <div class="cf-container cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight">
      <a class="cf-link cf-link--standalone" href="#home"><strong class="cf-heading cf-heading--title-md">Records
      portal</strong></a><span class="cf-caption-text">Records team</span>
    </div>
    <cf-button variant="secondary" size="sm">Sign out</cf-button>
  </div>
</header>
<header class="cf-cluster cf-cluster--between cf-cluster--bottom">
  <div class="cf-stack cf-stack--tight">
    <p class="cf-eyebrow-label">Records portal</p>
    <h1 class="cf-page-title">Overview</h1>
    <p class="cf-lead-paragraph">
      You manage 4 projects for 3 teams. 1 project needs a budget review before
      November 15, 2026.
    </p>
  </div>
  <cf-button icon-start="plus">Request a project</cf-button>
</header>
<cf-card heading="This month at a glance" heading-level="2">
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row>
    <cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row>
    <cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row>
  </cf-key-value-list>
</cf-card>
<footer slot="footer" class="cf-band cf-band--tight cf-band--line-above">
  <div class="cf-container cf-cluster cf-cluster--between">
    <p class="cf-caption-text">Copyright 2026 Records team.</p>
    <nav class="cf-cluster" aria-label="Legal">
      <a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a><a class="cf-link" href="#contact-us">Contact
      us</a>
    </nav>
  </div>
</footer>`},parameters:{confection:{tag:`cf-app-shell`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Header, navigation, and footer",
  "args": {
    "density": "default",
    "header": "fixed",
    "innerHTML": "<header slot=\\"header\\" class=\\"cf-band cf-band--brand cf-band--tight\\">\\n  <div class=\\"cf-container cf-cluster cf-cluster--between\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <a class=\\"cf-link cf-link--standalone\\" href=\\"#home\\"><strong class=\\"cf-heading cf-heading--title-md\\">Records\\n      portal</strong></a><span class=\\"cf-caption-text\\">Records team</span>\\n    </div>\\n    <cf-button variant=\\"secondary\\" size=\\"sm\\">Sign out</cf-button>\\n  </div>\\n</header>\\n<cf-side-navigation slot=\\"nav\\" label=\\"Workspace\\" data-inner=\\"nav\\"></cf-side-navigation>\\n<header class=\\"cf-cluster cf-cluster--between cf-cluster--bottom\\">\\n  <div class=\\"cf-stack cf-stack--tight\\">\\n    <p class=\\"cf-eyebrow-label\\">Records portal</p>\\n    <h1 class=\\"cf-page-title\\">Overview</h1>\\n    <p class=\\"cf-lead-paragraph\\">\\n      You manage 4 projects for 3 teams. 1 project needs a budget review before\\n      November 15, 2026.\\n    </p>\\n  </div>\\n  <cf-button icon-start=\\"plus\\">Request a project</cf-button>\\n</header>\\n<cf-card heading=\\"This month at a glance\\" heading-level=\\"2\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Projects\\">4 across 3 teams</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Spend this month\\">$149,360 of $185,000 budgeted</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Open findings\\">24, and 3 need action this week</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>\\n<footer slot=\\"footer\\" class=\\"cf-band cf-band--subtle cf-band--line-above\\">\\n  <div class=\\"cf-container cf-cluster cf-cluster--between\\">\\n    <p class=\\"cf-caption-text\\">Copyright 2026 Records team.</p>\\n    <nav class=\\"cf-cluster\\" aria-label=\\"Legal\\">\\n      <a class=\\"cf-link\\" href=\\"#privacy\\">Privacy</a><a class=\\"cf-link\\" href=\\"#terms\\">Terms</a><a class=\\"cf-link\\" href=\\"#contact-us\\">Contact\\n      us</a>\\n    </nav>\\n  </div>\\n</footer>",
    "innerSettings": {
      "nav": {
        "items": [
          {
            "label": "Overview",
            "href": "#overview",
            "icon": "home",
            "current": true
          },
          {
            "label": "Projects",
            "href": "#projects",
            "icon": "folder"
          },
          {
            "label": "Reports",
            "href": "#reports",
            "icon": "chart"
          },
          {
            "label": "Settings",
            "href": "#settings",
            "icon": "settings"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-app-shell"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "With a supporting pane",
  "args": {
    "density": "default",
    "header": "fixed",
    "innerHTML": "<header slot=\\"header\\" class=\\"cf-band cf-band--brand cf-band--tight\\">\\n  <div class=\\"cf-container cf-cluster cf-cluster--between\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <a class=\\"cf-link cf-link--standalone\\" href=\\"#home\\"><strong class=\\"cf-heading cf-heading--title-md\\">Records\\n      portal</strong></a><span class=\\"cf-caption-text\\">Records team</span>\\n    </div>\\n    <cf-button variant=\\"secondary\\" size=\\"sm\\">Sign out</cf-button>\\n  </div>\\n</header>\\n<cf-side-navigation slot=\\"nav\\" label=\\"Workspace\\" data-inner=\\"nav\\"></cf-side-navigation>\\n<header class=\\"cf-cluster cf-cluster--between cf-cluster--bottom\\">\\n  <div class=\\"cf-stack cf-stack--tight\\">\\n    <p class=\\"cf-eyebrow-label\\">Records portal</p>\\n    <h1 class=\\"cf-page-title\\">Overview</h1>\\n    <p class=\\"cf-lead-paragraph\\">\\n      You manage 4 projects for 3 teams. 1 project needs a budget review before\\n      November 15, 2026.\\n    </p>\\n  </div>\\n  <cf-button icon-start=\\"plus\\">Request a project</cf-button>\\n</header>\\n<cf-card heading=\\"This month at a glance\\" heading-level=\\"2\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Projects\\">4 across 3 teams</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Spend this month\\">$149,360 of $185,000 budgeted</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Open findings\\">24, and 3 need action this week</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>\\n<div slot=\\"pane\\" class=\\"cf-stack\\">\\n  <h2 class=\\"cf-subheading\\">Need help?</h2>\\n  <p class=\\"cf-body-text\\">\\n    The platform team answers requests within 1 business day.\\n  </p>\\n  <cf-link href=\\"#ticket\\">Submit a ticket</cf-link>\\n</div>\\n<footer slot=\\"footer\\" class=\\"cf-band cf-band--subtle cf-band--line-above\\">\\n  <div class=\\"cf-container cf-cluster cf-cluster--between\\">\\n    <p class=\\"cf-caption-text\\">Copyright 2026 Records team.</p>\\n    <nav class=\\"cf-cluster\\" aria-label=\\"Legal\\">\\n      <a class=\\"cf-link\\" href=\\"#privacy\\">Privacy</a><a class=\\"cf-link\\" href=\\"#terms\\">Terms</a><a class=\\"cf-link\\" href=\\"#contact-us\\">Contact\\n      us</a>\\n    </nav>\\n  </div>\\n</footer>",
    "innerSettings": {
      "nav": {
        "items": [
          {
            "label": "Overview",
            "href": "#overview",
            "icon": "home",
            "current": true
          },
          {
            "label": "Projects",
            "href": "#projects",
            "icon": "folder"
          },
          {
            "label": "Reports",
            "href": "#reports",
            "icon": "chart"
          },
          {
            "label": "Settings",
            "href": "#settings",
            "icon": "settings"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-app-shell"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Internal tool, light and compact, no navigation, with a header that moves with the page",
  "args": {
    "density": "compact",
    "header": "static",
    "innerHTML": "<header slot=\\"header\\" class=\\"cf-band cf-band--line-below cf-band--tight\\">\\n  <div class=\\"cf-container cf-cluster cf-cluster--between\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <a class=\\"cf-link cf-link--standalone\\" href=\\"#home\\"><strong class=\\"cf-heading cf-heading--title-md\\">Records\\n      portal</strong></a><span class=\\"cf-caption-text\\">Records team</span>\\n    </div>\\n    <cf-button variant=\\"secondary\\" size=\\"sm\\">Sign out</cf-button>\\n  </div>\\n</header>\\n<header class=\\"cf-cluster cf-cluster--between cf-cluster--bottom\\">\\n  <div class=\\"cf-stack cf-stack--tight\\">\\n    <p class=\\"cf-eyebrow-label\\">Records portal</p>\\n    <h1 class=\\"cf-page-title\\">Overview</h1>\\n    <p class=\\"cf-lead-paragraph\\">\\n      You manage 4 projects for 3 teams. 1 project needs a budget review before\\n      November 15, 2026.\\n    </p>\\n  </div>\\n  <cf-button icon-start=\\"plus\\">Request a project</cf-button>\\n</header>\\n<cf-card heading=\\"This month at a glance\\" heading-level=\\"2\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Projects\\">4 across 3 teams</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Spend this month\\">$149,360 of $185,000 budgeted</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Open findings\\">24, and 3 need action this week</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>\\n<footer slot=\\"footer\\" class=\\"cf-band cf-band--tight cf-band--line-above\\">\\n  <div class=\\"cf-container cf-cluster cf-cluster--between\\">\\n    <p class=\\"cf-caption-text\\">Copyright 2026 Records team.</p>\\n    <nav class=\\"cf-cluster\\" aria-label=\\"Legal\\">\\n      <a class=\\"cf-link\\" href=\\"#privacy\\">Privacy</a><a class=\\"cf-link\\" href=\\"#terms\\">Terms</a><a class=\\"cf-link\\" href=\\"#contact-us\\">Contact\\n      us</a>\\n    </nav>\\n  </div>\\n</footer>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-app-shell"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-screen-list-and-detail`,title:`Components/Screen/List and detail: cf-list-and-detail cf-list-and-detail-item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},backLabel:{control:`text`,name:`backLabel`,description:'The text of the link that goes back. Without it, the text `backToList` of the language of the page: "Back to the list" in English.',table:{category:`Settings`,type:{summary:`string`}}},detailEyebrow:{control:`text`,name:`detailEyebrow`,description:`A short line above the heading of the detail pane.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},emptyText:{control:`text`,name:`emptyText`,description:'The text shown when there is nothing to show. Without it, the text `selectItem` of the language of the page: "Select an item to see its details." in English.',table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},label:{control:`text`,name:`label`,description:`The accessible name of the layout. The default is the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},selected:{control:`text`,name:`selected`,description:`The value of the selected item.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},status:{control:`text`,name:`status`,description:`A message announced to screen readers politely, such as the result of an action on a record.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},summary:{control:`text`,name:`summary`,description:`The line above the list that states how many items there are.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},view:{control:`select`,options:[`list`,`detail`],name:`view`,description:`The pane shown below the wide range: list or detail.`,table:{category:`Settings`,type:{summary:`ListAndDetailView`,detail:`export type ListAndDetailView = 'list' | 'detail';`},defaultValue:{summary:`"list"`}}},"cf-list-and-detail slot ":{name:`default`,description:`The body of the detail: the facts and the sections about the selected record.`,control:!1,table:{category:`Slots`}},"cf-list-and-detail slot actions":{name:`actions`,description:`The actions on the selected record. The first one is the primary action.`,control:!1,table:{category:`Slots`}},"cf-list-and-detail slot status":{name:`status`,description:`The status of the selected record, shown next to its title, as a status pill.`,control:!1,table:{category:`Slots`}},"cf-list-and-detail event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-list-and-detail event cf-change":{name:`cf-change`,description:"The view changed below the wide range. The detail holds `view`, `list` or `detail`.",control:!1,table:{category:`Events`,type:{summary:`{ view: ListAndDetailView; }`}}},"cf-list-and-detail event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-list-and-detail event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-list-and-detail event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-list-and-detail event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-list-and-detail event cf-select":{name:`cf-select`,description:"The reader chose a record, with the pointer or the keyboard. The detail holds `value`.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-list-and-detail-item heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-list-and-detail-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-list-and-detail-item meta":{control:!1,name:`meta`,description:`A line of facts under the title of the item.`,table:{category:`Settings of cf-list-and-detail-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-list-and-detail-item value":{control:!1,name:`value`,description:`The value of the item, which the layout matches with the selected one.`,table:{category:`Settings of cf-list-and-detail-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-list-and-detail-item slot ":{name:`default`,description:`The status of the record, as a status pill.`,control:!1,table:{category:`Slots of cf-list-and-detail-item`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A list and a detail side by side: a list of records on one side and the selected record on the other. Below the wide range only one of them shows, and a back button returns from the detail to the list. The records are `cf-list-and-detail-item` tags between the tags. The detail of the selected record is the content of the default slot, the status next to its title is the `status` slot, and its actions are the `actions` slot. The consumer puts in the detail of the record that `selected` names, and changes it when [`cf-select`](?path=/docs/components-inputs-select--docs) fires.\n\n`<cf-list-and-detail>` `<cf-list-and-detail-item>`"},story:{inline:!1,height:`640px`}},confection:{title:`List and detail`,guidance:`## When to use

- A queue the reader works through one record at a time, such as access requests waiting for approval.
- A set of 5 to 50 records where each record is short enough to identify in 2 lines.
- A task where the reader compares the record they are reading with its neighbors in the list.

## When not to use

- A list of many records with sortable columns and filters: use a [\`data-table\`](?path=/docs/components-data-display-data-table--docs) with a [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs), and link each row to a page of its own.
- A record that needs the whole screen, such as a long form: give it a page of its own.
- A detail that the reader opens briefly, such as a preview: use a panel that opens beside the list ([\`split-panel-screen\`](?path=/docs/components-screen-split-panel-screen--docs)).

## Content rules

1. The item title is the name of the record: a project name, a case number, a person. It is never "Request 1".
2. The item metadata is 1 line with the 2 facts that tell items apart: "Editor for Marcus Webb, October 29, 2026".
3. The status is a [\`status\`](?path=/docs/components-status-status--docs) with \`form="pill"\` and words: "Waiting for approval", "Approved".
4. The primary action names the result: "Approve request". Secondary actions follow in descending order of use.
5. The back link names the list: "Back to access requests".

## Accessibility

- 4.1.2 Name, role, value: the list is a \`listbox\` named by the list header, each item is an \`option\` with \`aria-selected\`, and only the selected item has \`tabindex="0"\`.
- 1.4.1 Use of color: the selected item has a bar and a bold title in addition to the background.
- 2.1.1 Keyboard: Down Arrow and Up Arrow select the next and the previous item, Home and End the first and the last, and Enter or Space opens the detail view below the wide range.
- 2.4.3 Focus order: focus moves to the detail heading when the detail view opens, and to the selected item when the list view returns.
- 4.1.3 Status messages: record changes are announced in the polite status region.
- 1.3.1 Info and relationships: the list header and the detail title are headings at the level of \`heading-level\` (1 to 6, default 2).
- 1.4.10 Reflow: 1 pane at 320 CSS pixels.
- ARIA pattern: Listbox, with selection that follows focus.

## Events

Listen on the \`<cf-list-and-detail>\` itself:

\`\`\`js
document.querySelector('cf-list-and-detail').addEventListener('cf-change', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`app-shell\`](?path=/docs/components-screen-app-shell--docs): the frame around the layout.
- [\`status\`](?path=/docs/components-status-status--docs), [\`key-value-list\`](?path=/docs/components-content-key-value-list--docs), [\`button\`](?path=/docs/components-actions-button--docs): the parts of an item and of the detail.
- [\`empty-state\`](?path=/docs/components-feedback-empty-state--docs): the empty list.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs), [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs): the list as a page of its own.
- [\`split-panel-screen\`](?path=/docs/components-screen-split-panel-screen--docs): a panel that opens beside the content.`,components:{"cf-list-and-detail":{attributes:{backLabel:`back-label`,detailEyebrow:`detail-eyebrow`,emptyText:`empty-text`,heading:`heading`,headingLevel:`heading-level`,label:`label`,selected:`selected`,status:`status`,summary:`summary`,view:`view`},defaults:{detailEyebrow:``,heading:``,headingLevel:2,label:``,selected:``,status:``,summary:``,view:`list`}},"cf-list-and-detail-item":{attributes:{heading:`heading`,meta:`meta`,value:`value`},defaults:{heading:``,meta:``,value:``}}},events:[`cf-blur`,`cf-change`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-select`]}}},p={name:`List with a request selected`,args:{detailEyebrow:`Access request`,heading:`Access requests`,headingLevel:2,label:``,selected:`r1`,status:``,summary:`6 requests, 3 waiting`,view:`list`,backLabel:`Back to access requests`,innerHTML:`<span slot="status">
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</span>
<cf-list-and-detail-item
  value="r1"
  heading="storefront-refund-status-dev"
  meta="Editor for Marcus Webb, October 29, 2026"
>
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r2"
  heading="booking-portal-test"
  meta="Viewer for Priya Raman, October 29, 2026"
>
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r3"
  heading="records-lake-prod"
  meta="Data viewer for Jordan Ellis, October 28, 2026"
>
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r4"
  heading="orders-api-dev"
  meta="Developer for Lena Park, October 27, 2026"
>
  <cf-status form="pill" tone="success" label="Approved"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r5"
  heading="log-pipeline-prod"
  meta="Logs viewer for Sam Okafor, October 26, 2026"
>
  <cf-status form="pill" tone="info" label="Returned for changes"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r6"
  heading="phone-line-dev"
  meta="Editor for Tomas Reyes, October 23, 2026"
>
  <cf-status form="pill" tone="error" label="Declined"></cf-status>
</cf-list-and-detail-item>
<cf-key-value-list variant="bordered">
  <cf-key-value-list-row label="Requester">Marcus Webb</cf-key-value-list-row>
  <cf-key-value-list-row label="Team">Records team</cf-key-value-list-row>
  <cf-key-value-list-row label="Role requested">Editor</cf-key-value-list-row>
  <cf-key-value-list-row label="Submitted">October 29, 2026</cf-key-value-list-row>
</cf-key-value-list>
<section class="cf-stack cf-stack--tight">
  <h3 class="cf-subheading">Reason for the request</h3>
  <p class="cf-body-text">
    I am adding the refund status lookup to the dev environment and need to
    deploy and edit the service configuration.
  </p>
</section>
<cf-button slot="actions" icon-start="check">Approve request</cf-button>
<cf-button slot="actions" variant="secondary">Return for changes</cf-button>
<cf-button slot="actions" variant="tertiary">Decline</cf-button>`},parameters:{confection:{tag:`cf-list-and-detail`}}},m={name:`No request selected`,args:{detailEyebrow:``,heading:`Access requests`,headingLevel:2,label:``,selected:``,status:``,summary:`6 requests, 3 waiting`,view:`list`,emptyText:`Select a request to see its details.`,innerHTML:`<cf-list-and-detail-item
  value="r1"
  heading="storefront-refund-status-dev"
  meta="Editor for Marcus Webb, October 29, 2026"
>
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r2"
  heading="booking-portal-test"
  meta="Viewer for Priya Raman, October 29, 2026"
>
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r3"
  heading="records-lake-prod"
  meta="Data viewer for Jordan Ellis, October 28, 2026"
>
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r4"
  heading="orders-api-dev"
  meta="Developer for Lena Park, October 27, 2026"
>
  <cf-status form="pill" tone="success" label="Approved"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r5"
  heading="log-pipeline-prod"
  meta="Logs viewer for Sam Okafor, October 26, 2026"
>
  <cf-status form="pill" tone="info" label="Returned for changes"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r6"
  heading="phone-line-dev"
  meta="Editor for Tomas Reyes, October 23, 2026"
>
  <cf-status form="pill" tone="error" label="Declined"></cf-status>
</cf-list-and-detail-item>`},parameters:{confection:{tag:`cf-list-and-detail`}}},h={name:`Detail view, a declined request`,args:{detailEyebrow:`Access request`,heading:`Access requests`,headingLevel:3,label:``,selected:`r6`,status:``,summary:`6 requests, 3 waiting`,view:`detail`,backLabel:`Back to access requests`,innerHTML:`<span slot="status">
  <cf-status form="pill" tone="error" label="Declined"></cf-status>
</span>
<cf-list-and-detail-item
  value="r1"
  heading="storefront-refund-status-dev"
  meta="Editor for Marcus Webb, October 29, 2026"
>
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r2"
  heading="booking-portal-test"
  meta="Viewer for Priya Raman, October 29, 2026"
>
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r3"
  heading="records-lake-prod"
  meta="Data viewer for Jordan Ellis, October 28, 2026"
>
  <cf-status form="pill" tone="warning" label="Waiting for approval"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r4"
  heading="orders-api-dev"
  meta="Developer for Lena Park, October 27, 2026"
>
  <cf-status form="pill" tone="success" label="Approved"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r5"
  heading="log-pipeline-prod"
  meta="Logs viewer for Sam Okafor, October 26, 2026"
>
  <cf-status form="pill" tone="info" label="Returned for changes"></cf-status>
</cf-list-and-detail-item>
<cf-list-and-detail-item
  value="r6"
  heading="phone-line-dev"
  meta="Editor for Tomas Reyes, October 23, 2026"
>
  <cf-status form="pill" tone="error" label="Declined"></cf-status>
</cf-list-and-detail-item>
<cf-key-value-list variant="bordered">
  <cf-key-value-list-row label="Requester">Tomas Reyes</cf-key-value-list-row>
  <cf-key-value-list-row label="Role requested">Editor</cf-key-value-list-row>
  <cf-key-value-list-row label="Submitted">October 23, 2026</cf-key-value-list-row>
</cf-key-value-list>
<p class="cf-body-text">Declined: use the sandbox project instead.</p>`},parameters:{confection:{tag:`cf-list-and-detail`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "List with a request selected",
  "args": {
    "detailEyebrow": "Access request",
    "heading": "Access requests",
    "headingLevel": 2,
    "label": "",
    "selected": "r1",
    "status": "",
    "summary": "6 requests, 3 waiting",
    "view": "list",
    "backLabel": "Back to access requests",
    "innerHTML": "<span slot=\\"status\\">\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</span>\\n<cf-list-and-detail-item\\n  value=\\"r1\\"\\n  heading=\\"storefront-refund-status-dev\\"\\n  meta=\\"Editor for Marcus Webb, October 29, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r2\\"\\n  heading=\\"booking-portal-test\\"\\n  meta=\\"Viewer for Priya Raman, October 29, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r3\\"\\n  heading=\\"records-lake-prod\\"\\n  meta=\\"Data viewer for Jordan Ellis, October 28, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r4\\"\\n  heading=\\"orders-api-dev\\"\\n  meta=\\"Developer for Lena Park, October 27, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"Approved\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r5\\"\\n  heading=\\"log-pipeline-prod\\"\\n  meta=\\"Logs viewer for Sam Okafor, October 26, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"info\\" label=\\"Returned for changes\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r6\\"\\n  heading=\\"phone-line-dev\\"\\n  meta=\\"Editor for Tomas Reyes, October 23, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"error\\" label=\\"Declined\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-key-value-list variant=\\"bordered\\">\\n  <cf-key-value-list-row label=\\"Requester\\">Marcus Webb</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Team\\">Records team</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Role requested\\">Editor</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Submitted\\">October 29, 2026</cf-key-value-list-row>\\n</cf-key-value-list>\\n<section class=\\"cf-stack cf-stack--tight\\">\\n  <h3 class=\\"cf-subheading\\">Reason for the request</h3>\\n  <p class=\\"cf-body-text\\">\\n    I am adding the refund status lookup to the dev environment and need to\\n    deploy and edit the service configuration.\\n  </p>\\n</section>\\n<cf-button slot=\\"actions\\" icon-start=\\"check\\">Approve request</cf-button>\\n<cf-button slot=\\"actions\\" variant=\\"secondary\\">Return for changes</cf-button>\\n<cf-button slot=\\"actions\\" variant=\\"tertiary\\">Decline</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-list-and-detail"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "No request selected",
  "args": {
    "detailEyebrow": "",
    "heading": "Access requests",
    "headingLevel": 2,
    "label": "",
    "selected": "",
    "status": "",
    "summary": "6 requests, 3 waiting",
    "view": "list",
    "emptyText": "Select a request to see its details.",
    "innerHTML": "<cf-list-and-detail-item\\n  value=\\"r1\\"\\n  heading=\\"storefront-refund-status-dev\\"\\n  meta=\\"Editor for Marcus Webb, October 29, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r2\\"\\n  heading=\\"booking-portal-test\\"\\n  meta=\\"Viewer for Priya Raman, October 29, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r3\\"\\n  heading=\\"records-lake-prod\\"\\n  meta=\\"Data viewer for Jordan Ellis, October 28, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r4\\"\\n  heading=\\"orders-api-dev\\"\\n  meta=\\"Developer for Lena Park, October 27, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"Approved\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r5\\"\\n  heading=\\"log-pipeline-prod\\"\\n  meta=\\"Logs viewer for Sam Okafor, October 26, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"info\\" label=\\"Returned for changes\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r6\\"\\n  heading=\\"phone-line-dev\\"\\n  meta=\\"Editor for Tomas Reyes, October 23, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"error\\" label=\\"Declined\\"></cf-status>\\n</cf-list-and-detail-item>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-list-and-detail"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Detail view, a declined request",
  "args": {
    "detailEyebrow": "Access request",
    "heading": "Access requests",
    "headingLevel": 3,
    "label": "",
    "selected": "r6",
    "status": "",
    "summary": "6 requests, 3 waiting",
    "view": "detail",
    "backLabel": "Back to access requests",
    "innerHTML": "<span slot=\\"status\\">\\n  <cf-status form=\\"pill\\" tone=\\"error\\" label=\\"Declined\\"></cf-status>\\n</span>\\n<cf-list-and-detail-item\\n  value=\\"r1\\"\\n  heading=\\"storefront-refund-status-dev\\"\\n  meta=\\"Editor for Marcus Webb, October 29, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r2\\"\\n  heading=\\"booking-portal-test\\"\\n  meta=\\"Viewer for Priya Raman, October 29, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r3\\"\\n  heading=\\"records-lake-prod\\"\\n  meta=\\"Data viewer for Jordan Ellis, October 28, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Waiting for approval\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r4\\"\\n  heading=\\"orders-api-dev\\"\\n  meta=\\"Developer for Lena Park, October 27, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"Approved\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r5\\"\\n  heading=\\"log-pipeline-prod\\"\\n  meta=\\"Logs viewer for Sam Okafor, October 26, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"info\\" label=\\"Returned for changes\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-list-and-detail-item\\n  value=\\"r6\\"\\n  heading=\\"phone-line-dev\\"\\n  meta=\\"Editor for Tomas Reyes, October 23, 2026\\"\\n>\\n  <cf-status form=\\"pill\\" tone=\\"error\\" label=\\"Declined\\"></cf-status>\\n</cf-list-and-detail-item>\\n<cf-key-value-list variant=\\"bordered\\">\\n  <cf-key-value-list-row label=\\"Requester\\">Tomas Reyes</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Role requested\\">Editor</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Submitted\\">October 23, 2026</cf-key-value-list-row>\\n</cf-key-value-list>\\n<p class=\\"cf-body-text\\">Declined: use the sandbox project instead.</p>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-list-and-detail"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,id:`components-screen-split-panel-screen`,title:`Components/Screen/Split panel screen: cf-split-panel-screen cf-split-panel-trigger`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},backLabel:{control:`text`,name:`backLabel`,description:'The text of the link that goes back. Without it, the text `back` of the language of the page: "Back" in English.',table:{category:`Settings`,type:{summary:`string`}}},closeLabel:{control:`text`,name:`closeLabel`,description:'The text of the button that closes the panel. Without it, the text `closePanel` of the language of the page: "Close panel" in English.',table:{category:`Settings`,type:{summary:`string`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},label:{control:`text`,name:`label`,description:`The accessible name of the layout.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loading:{control:`boolean`,name:`loading`,description:`Shows that content is loading.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},loadingLabel:{control:`text`,name:`loadingLabel`,description:'What is loading in the panel, as a message for screen readers. Without it, the text `loadingPanel` of the language of the page: "Loading the panel" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the panel is shown.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},panelHeading:{control:`text`,name:`panelHeading`,description:`The title of the panel.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`number`,name:`size`,description:`The size of the panel, as a percent of the layout.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`33`}}},status:{control:`text`,name:`status`,description:`A message announced to screen readers politely, such as "Showing the details of the project".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`side`,`bottom`],name:`variant`,description:`Where the panel sits at the wide range: side or bottom.`,table:{category:`Settings`,type:{summary:`'side' | 'bottom'`},defaultValue:{summary:`"side"`}}},"cf-split-panel-screen slot ":{name:`default`,description:`The main content, normally a table of records.`,control:!1,table:{category:`Slots`}},"cf-split-panel-screen slot panel":{name:`panel`,description:"The body of the panel. Not drawn while `loading` is set.",control:!1,table:{category:`Slots`}},"cf-split-panel-screen event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-split-panel-screen event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-split-panel-screen event cf-close":{name:`cf-close`,description:`The reader closed the panel, with the close button, the back button, or Escape.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-split-panel-screen event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-split-panel-screen event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-split-panel-screen event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-split-panel-screen event cf-resize":{name:`cf-resize`,description:"The panel size changed. The detail holds `size`, in percent.",control:!1,table:{category:`Events`,type:{summary:`{ size: number; }`}}},"cf-split-panel-trigger action":{control:!1,name:`action`,description:'The words read after the name of the trigger. Without it, the text `showDetails` of the language of the page: "Show details" in English.',table:{category:`Settings of cf-split-panel-trigger`,type:{summary:`string`}}},"cf-split-panel-trigger expanded":{control:!1,name:`expanded`,description:`Marks the trigger whose record the panel shows.`,table:{category:`Settings of cf-split-panel-trigger`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-split-panel-trigger slot ":{name:`default`,description:`The name of the record.`,control:!1,table:{category:`Slots of cf-split-panel-trigger`}},"cf-split-panel-trigger event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events of cf-split-panel-trigger`,type:{summary:`void`}}},"cf-split-panel-trigger event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events of cf-split-panel-trigger`,type:{summary:`HeldKeys`}}},"cf-split-panel-trigger event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events of cf-split-panel-trigger`,type:{summary:`void`}}},"cf-split-panel-trigger event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events of cf-split-panel-trigger`,type:{summary:`KeyDetail`}}},"cf-split-panel-trigger event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events of cf-split-panel-trigger`,type:{summary:`KeyDetail`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A split panel screen shows a panel beside the main content, so a reader works in the main content while the panel stays in view. The main content is the content between the tags, normally a table. The panel body is the content of the `panel` slot, and the panel title is the `panel-heading` attribute. The reader resizes the panel with the divider, by dragging it or with the keyboard, between 20 and 50 percent of the width. Below the wide range the panel replaces the main content, and a back button returns to it. The consumer opens the panel by setting `open` and `panel-heading` when the reader chooses a record, and puts `aria-expanded` on the control that opened it. When the panel closes, focus returns to the control the reader last used in the main content.\n\n`<cf-split-panel-screen>` `<cf-split-panel-trigger>`"},story:{inline:!1,height:`640px`}},confection:{title:`Split panel screen`,guidance:`## When to use

- A table of records with a panel that shows the selected record, where the reader compares several records in turn.
- An editing screen with a live preview or a help panel beside it.
- A review screen with the document in the main content and the review checklist in the panel.

## When not to use

- A list and a detail that are 2 views of the same task on a narrow screen: use [\`list-and-detail\`](?path=/docs/components-screen-list-and-detail--docs).
- A record that needs a whole page: give it a page of its own, with [\`tabs\`](?path=/docs/components-navigation-tabs--docs) for its sections.
- A short message or confirmation: use a [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs) or an [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- Content that the reader needs once: link to it.

## Content rules

1. The panel title names the record or the topic: "storefront-prod", "Help for this form". It never says "Details".
2. The control that opens the panel names what opens: "Show details", "Open the checklist".
3. The panel holds 1 task. Content that needs more than the panel scroll height moves to a page of its own.
4. The close button says "Close panel". It has a visible text label or a \`title\` and accessible name that say so.

## Accessibility

- 1.3.1 Info and relationships: the panel is a \`complementary\` landmark labelled by its title.
- 2.1.1 Keyboard: on the divider, the arrow keys move it by 1 step of [\`space.200\`](?path=/story/tokens-spacing--all), Home and End set the panel to its minimum or maximum width, and Enter toggles between the last width and the minimum width. A drag is not the only way to resize.
- 2.5.7 Dragging movements: a double click on the divider switches between the smallest size and the one before, so both are reached without a drag.
- 2.4.3 Focus order: the panel follows \`main\` in the DOM and on the screen, and focus returns to the opener on close.
- 4.1.3 Status messages: a change in the panel content is announced in the polite status region.
- 1.3.1 Info and relationships: the panel title is a heading at the level of \`heading-level\` (1 to 6, default 2).
- 1.4.10 Reflow: the panel replaces \`main\` at 320 CSS pixels.
- ARIA pattern: Window Splitter.

## Events

Listen on the \`<cf-split-panel-screen>\` itself:

\`\`\`js
document.querySelector('cf-split-panel-screen').addEventListener('cf-close', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

Listen on the \`<cf-split-panel-trigger>\` itself:

\`\`\`js
document.querySelector('cf-split-panel-trigger').addEventListener('cf-blur', (event) => console.log(event.detail));
\`\`\`

A listener on it also hears the events of the components that you put inside it. \`event.target\` is the one that sent the event.

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`app-shell\`](?path=/docs/components-screen-app-shell--docs): the frame, and the supporting pane that does not resize.
- [\`list-and-detail\`](?path=/docs/components-screen-list-and-detail--docs): the list and detail layout that becomes 2 views on narrow screens.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): the usual \`main\` content.
- [\`splitter\`](?path=/docs/components-layout-primitives-splitter--docs): two panes that the user resizes, without a title or a close button.
- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs): for a task that must finish before the user continues.`,components:{"cf-split-panel-screen":{attributes:{backLabel:`back-label`,closeLabel:`close-label`,headingLevel:`heading-level`,label:`label`,loading:`loading`,loadingLabel:`loading-label`,open:`open`,panelHeading:`panel-heading`,size:`size`,status:`status`,variant:`variant`},defaults:{headingLevel:2,label:``,loading:!1,open:!1,panelHeading:``,size:33,status:``,variant:`side`}},"cf-split-panel-trigger":{attributes:{action:`action`,expanded:`expanded`},defaults:{expanded:!1}}},events:[`cf-blur`,`cf-click`,`cf-close`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-resize`,`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`]}}},b={name:`Panel open beside the table`,args:{headingLevel:2,label:`Projects and details`,loading:!1,open:!0,panelHeading:`storefront-prod`,size:33,status:``,variant:`side`,backLabel:`Back to projects`,innerHTML:`<cf-table
  stacked
  label="Projects, with the spend this month. Select a project name to show its details."
  data-inner="projects"
>
  <cf-split-panel-trigger slot="project-storefront-prod" expanded>storefront-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-records-dev">records-dev</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-booking-portal-prod">booking-portal-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-phone-line-prod">phone-line-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-records-lake-prod">records-lake-prod</cf-split-panel-trigger>
</cf-table>
<cf-progress-bar
  slot="panel"
  measure
  label="Spent this month"
  value-text="$48,200 of $60,000"
  value="80"
></cf-progress-bar>
<cf-key-value-list slot="panel" variant="bordered">
  <cf-key-value-list-row label="Team">Storefront team</cf-key-value-list-row>
  <cf-key-value-list-row label="Environment">Production</cf-key-value-list-row>
  <cf-key-value-list-row label="Region">Region one</cf-key-value-list-row>
  <cf-key-value-list-row label="Open findings">2</cf-key-value-list-row>
</cf-key-value-list>`,innerSettings:{projects:{columns:[{label:`Project`},{label:`Environment`},{label:`Spent this month`},{label:`Budget`}],rows:[[{slot:`project-storefront-prod`},`Production`,`$48,200`,{text:`On budget`,tone:`success`}],[{slot:`project-records-dev`},`Development`,`$2,480`,{text:`On budget`,tone:`success`}],[{slot:`project-booking-portal-prod`},`Production`,`$71,900`,{text:`Near budget limit`,tone:`warning`}],[{slot:`project-phone-line-prod`},`Production`,`$31,750`,{text:`Over budget`,tone:`error`}],[{slot:`project-records-lake-prod`},`Production`,`$22,400`,{text:`On budget`,tone:`success`}]]}}},parameters:{confection:{tag:`cf-split-panel-screen`}}},x={name:`Panel closed`,args:{headingLevel:2,label:`Projects and details`,loading:!1,open:!1,panelHeading:``,size:33,status:``,variant:`side`,innerHTML:`<cf-table
  stacked
  label="Projects, with the spend this month. Select a project name to show its details."
  data-inner="projects"
>
  <cf-split-panel-trigger slot="project-storefront-prod">storefront-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-records-dev">records-dev</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-booking-portal-prod">booking-portal-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-phone-line-prod">phone-line-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-records-lake-prod">records-lake-prod</cf-split-panel-trigger>
</cf-table>`,innerSettings:{projects:{columns:[{label:`Project`},{label:`Environment`},{label:`Spent this month`},{label:`Budget`}],rows:[[{slot:`project-storefront-prod`},`Production`,`$48,200`,{text:`On budget`,tone:`success`}],[{slot:`project-records-dev`},`Development`,`$2,480`,{text:`On budget`,tone:`success`}],[{slot:`project-booking-portal-prod`},`Production`,`$71,900`,{text:`Near budget limit`,tone:`warning`}],[{slot:`project-phone-line-prod`},`Production`,`$31,750`,{text:`Over budget`,tone:`error`}],[{slot:`project-records-lake-prod`},`Production`,`$22,400`,{text:`On budget`,tone:`success`}]]}}},parameters:{confection:{tag:`cf-split-panel-screen`}}},S={name:`Panel at the bottom, wide`,args:{headingLevel:2,label:`Projects and details`,loading:!1,open:!0,panelHeading:`booking-portal-prod`,size:50,status:``,variant:`bottom`,innerHTML:`<cf-table
  stacked
  label="Projects, with the spend this month. Select a project name to show its details."
  data-inner="projects"
>
  <cf-split-panel-trigger slot="project-storefront-prod">storefront-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-records-dev">records-dev</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-booking-portal-prod">booking-portal-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-phone-line-prod">phone-line-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-records-lake-prod">records-lake-prod</cf-split-panel-trigger>
</cf-table>
<cf-progress-bar
  slot="panel"
  measure
  label="Spent this month"
  value-text="$71,900 of $75,000"
  value="96"
  variant="warning"
></cf-progress-bar>
<cf-key-value-list slot="panel" variant="bordered">
  <cf-key-value-list-row label="Team">Operations team</cf-key-value-list-row>
  <cf-key-value-list-row label="Environment">Production</cf-key-value-list-row>
  <cf-key-value-list-row label="Region">Region one</cf-key-value-list-row>
  <cf-key-value-list-row label="Open findings">5</cf-key-value-list-row>
</cf-key-value-list>`,innerSettings:{projects:{columns:[{label:`Project`},{label:`Environment`},{label:`Spent this month`},{label:`Budget`}],rows:[[{slot:`project-storefront-prod`},`Production`,`$48,200`,{text:`On budget`,tone:`success`}],[{slot:`project-records-dev`},`Development`,`$2,480`,{text:`On budget`,tone:`success`}],[{slot:`project-booking-portal-prod`},`Production`,`$71,900`,{text:`Near budget limit`,tone:`warning`}],[{slot:`project-phone-line-prod`},`Production`,`$31,750`,{text:`Over budget`,tone:`error`}],[{slot:`project-records-lake-prod`},`Production`,`$22,400`,{text:`On budget`,tone:`success`}]]}}},parameters:{confection:{tag:`cf-split-panel-screen`}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Panel open beside the table",
  "args": {
    "headingLevel": 2,
    "label": "Projects and details",
    "loading": false,
    "open": true,
    "panelHeading": "storefront-prod",
    "size": 33,
    "status": "",
    "variant": "side",
    "backLabel": "Back to projects",
    "innerHTML": "<cf-table\\n  stacked\\n  label=\\"Projects, with the spend this month. Select a project name to show its details.\\"\\n  data-inner=\\"projects\\"\\n>\\n  <cf-split-panel-trigger slot=\\"project-storefront-prod\\" expanded>storefront-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-dev\\">records-dev</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-booking-portal-prod\\">booking-portal-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-phone-line-prod\\">phone-line-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-lake-prod\\">records-lake-prod</cf-split-panel-trigger>\\n</cf-table>\\n<cf-progress-bar\\n  slot=\\"panel\\"\\n  measure\\n  label=\\"Spent this month\\"\\n  value-text=\\"$48,200 of $60,000\\"\\n  value=\\"80\\"\\n></cf-progress-bar>\\n<cf-key-value-list slot=\\"panel\\" variant=\\"bordered\\">\\n  <cf-key-value-list-row label=\\"Team\\">Storefront team</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Environment\\">Production</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Region\\">Region one</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Open findings\\">2</cf-key-value-list-row>\\n</cf-key-value-list>",
    "innerSettings": {
      "projects": {
        "columns": [
          {
            "label": "Project"
          },
          {
            "label": "Environment"
          },
          {
            "label": "Spent this month"
          },
          {
            "label": "Budget"
          }
        ],
        "rows": [
          [
            {
              "slot": "project-storefront-prod"
            },
            "Production",
            "$48,200",
            {
              "text": "On budget",
              "tone": "success"
            }
          ],
          [
            {
              "slot": "project-records-dev"
            },
            "Development",
            "$2,480",
            {
              "text": "On budget",
              "tone": "success"
            }
          ],
          [
            {
              "slot": "project-booking-portal-prod"
            },
            "Production",
            "$71,900",
            {
              "text": "Near budget limit",
              "tone": "warning"
            }
          ],
          [
            {
              "slot": "project-phone-line-prod"
            },
            "Production",
            "$31,750",
            {
              "text": "Over budget",
              "tone": "error"
            }
          ],
          [
            {
              "slot": "project-records-lake-prod"
            },
            "Production",
            "$22,400",
            {
              "text": "On budget",
              "tone": "success"
            }
          ]
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-split-panel-screen"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Panel closed",
  "args": {
    "headingLevel": 2,
    "label": "Projects and details",
    "loading": false,
    "open": false,
    "panelHeading": "",
    "size": 33,
    "status": "",
    "variant": "side",
    "innerHTML": "<cf-table\\n  stacked\\n  label=\\"Projects, with the spend this month. Select a project name to show its details.\\"\\n  data-inner=\\"projects\\"\\n>\\n  <cf-split-panel-trigger slot=\\"project-storefront-prod\\">storefront-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-dev\\">records-dev</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-booking-portal-prod\\">booking-portal-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-phone-line-prod\\">phone-line-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-lake-prod\\">records-lake-prod</cf-split-panel-trigger>\\n</cf-table>",
    "innerSettings": {
      "projects": {
        "columns": [
          {
            "label": "Project"
          },
          {
            "label": "Environment"
          },
          {
            "label": "Spent this month"
          },
          {
            "label": "Budget"
          }
        ],
        "rows": [
          [
            {
              "slot": "project-storefront-prod"
            },
            "Production",
            "$48,200",
            {
              "text": "On budget",
              "tone": "success"
            }
          ],
          [
            {
              "slot": "project-records-dev"
            },
            "Development",
            "$2,480",
            {
              "text": "On budget",
              "tone": "success"
            }
          ],
          [
            {
              "slot": "project-booking-portal-prod"
            },
            "Production",
            "$71,900",
            {
              "text": "Near budget limit",
              "tone": "warning"
            }
          ],
          [
            {
              "slot": "project-phone-line-prod"
            },
            "Production",
            "$31,750",
            {
              "text": "Over budget",
              "tone": "error"
            }
          ],
          [
            {
              "slot": "project-records-lake-prod"
            },
            "Production",
            "$22,400",
            {
              "text": "On budget",
              "tone": "success"
            }
          ]
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-split-panel-screen"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Panel at the bottom, wide",
  "args": {
    "headingLevel": 2,
    "label": "Projects and details",
    "loading": false,
    "open": true,
    "panelHeading": "booking-portal-prod",
    "size": 50,
    "status": "",
    "variant": "bottom",
    "innerHTML": "<cf-table\\n  stacked\\n  label=\\"Projects, with the spend this month. Select a project name to show its details.\\"\\n  data-inner=\\"projects\\"\\n>\\n  <cf-split-panel-trigger slot=\\"project-storefront-prod\\">storefront-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-dev\\">records-dev</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-booking-portal-prod\\">booking-portal-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-phone-line-prod\\">phone-line-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-lake-prod\\">records-lake-prod</cf-split-panel-trigger>\\n</cf-table>\\n<cf-progress-bar\\n  slot=\\"panel\\"\\n  measure\\n  label=\\"Spent this month\\"\\n  value-text=\\"$71,900 of $75,000\\"\\n  value=\\"96\\"\\n  variant=\\"warning\\"\\n></cf-progress-bar>\\n<cf-key-value-list slot=\\"panel\\" variant=\\"bordered\\">\\n  <cf-key-value-list-row label=\\"Team\\">Operations team</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Environment\\">Production</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Region\\">Region one</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Open findings\\">5</cf-key-value-list-row>\\n</cf-key-value-list>",
    "innerSettings": {
      "projects": {
        "columns": [
          {
            "label": "Project"
          },
          {
            "label": "Environment"
          },
          {
            "label": "Spent this month"
          },
          {
            "label": "Budget"
          }
        ],
        "rows": [
          [
            {
              "slot": "project-storefront-prod"
            },
            "Production",
            "$48,200",
            {
              "text": "On budget",
              "tone": "success"
            }
          ],
          [
            {
              "slot": "project-records-dev"
            },
            "Development",
            "$2,480",
            {
              "text": "On budget",
              "tone": "success"
            }
          ],
          [
            {
              "slot": "project-booking-portal-prod"
            },
            "Production",
            "$71,900",
            {
              "text": "Near budget limit",
              "tone": "warning"
            }
          ],
          [
            {
              "slot": "project-phone-line-prod"
            },
            "Production",
            "$31,750",
            {
              "text": "Over budget",
              "tone": "error"
            }
          ],
          [
            {
              "slot": "project-records-lake-prod"
            },
            "Production",
            "$22,400",
            {
              "text": "On budget",
              "tone": "success"
            }
          ]
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-split-panel-screen"
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}export{i as app_shell_stories_exports,u as init_app_shell_stories,_ as init_list_and_detail_stories,w as init_split_panel_screen_stories,d as list_and_detail_stories_exports,v as split_panel_screen_stories_exports};