import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-screen-app-shell`,title:`Components/Screen/App shell: cf-app-shell`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},density:{control:`select`,options:[`default`,`compact`],name:`density`,description:`How much space a row takes.`,table:{category:`Settings`,type:{summary:`'default' | 'compact'`},defaultValue:{summary:`"default"`}}},paneLabel:{control:`text`,name:`paneLabel`,description:'The accessible name of the supporting pane. Without it, the text `supportingInformation` of the language of the page: "Supporting information" in English.',table:{category:`Settings`,type:{summary:`string`}}},skipLabel:{control:`text`,name:`skipLabel`,description:'The text of the link that skips to the main content. Without it, the text `skipToContent` of the language of the page: "Skip to main content" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-app-shell slot ":{name:`default`,description:"The main region: a [`cf-page-header`](?path=/docs/components-screen-page-header--docs) and the content of the screen. Each child is spaced as one block.",control:!1,table:{category:`Slots`}},"cf-app-shell slot banner":{name:`banner`,description:`A banner along the top edge. It scrolls away with the page.`,control:!1,table:{category:`Slots`}},"cf-app-shell slot footer":{name:`footer`,description:"The app footer, a [`cf-app-footer`](?path=/docs/components-navigation-app-footer--docs).",control:!1,table:{category:`Slots`}},"cf-app-shell slot header":{name:`header`,description:"The app header, a [`cf-app-header`](?path=/docs/components-navigation-app-header--docs). It sticks to the top from the default range.",control:!1,table:{category:`Slots`}},"cf-app-shell slot nav":{name:`nav`,description:"The side navigation, a [`cf-side-navigation`](?path=/docs/components-navigation-side-navigation--docs). Leave it empty for a screen without navigation.",control:!1,table:{category:`Slots`}},"cf-app-shell slot pane":{name:`pane`,description:`A supporting pane after the main region, such as help or related links.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"The app shell is the frame of an application screen: the skip link, a banner, the app header, the side navigation, the main region, a supporting pane, and the footer. Each region is a named slot that holds one tag ([`cf-app-header`](?path=/docs/components-navigation-app-header--docs), [`cf-side-navigation`](?path=/docs/components-navigation-side-navigation--docs), [`cf-app-footer`](?path=/docs/components-navigation-app-footer--docs), and for the banner the tag of a banner). The content between the tags is the main region, normally a [`cf-page-header`](?path=/docs/components-screen-page-header--docs) and then the content of the screen. A region with nothing in it is not drawn. The shell draws the skip link and sends focus to the main region when it is used.\n\n`<cf-app-shell>`"},story:{inline:!1,height:`640px`}},confection:{title:`App shell`,guidance:'## When to use\n\n- Every authenticated application screen and every customer-facing page: the shell is the outer frame, and the other screen and page layouts fill its main region.\n- A screen that needs persistent navigation between the sections of a service.\n- A screen that needs the app header, and the footer in the same place on every page.\n\n## When not to use\n\n- A document, report, or slide: use the document or slide layouts.\n- A full-screen task that must not show navigation, such as a signature step: keep the banner, header, and footer, and omit the side navigation (see "Variants and states").\n- A marketing page outside a company service: use the company website templates.\n\n## Content rules\n\n1. The page header has 1 `h1` that names the screen: "Overview", "Pending approvals".\n2. The eyebrow names the service or section. The lead text states the situation in 1 or 2 sentences with figures.\n3. The primary action of the page is the first button after the title. There is 1 primary action per page.\n4. The side navigation labels are nouns, in sentence case. The current page is marked with `aria-current="page"`.\n5. The footer holds the same links on every page.\n\n## Accessibility\n\n- 2.4.1 Bypass blocks: the skip link is the first focusable element and the `main` landmark exists once.\n- 1.3.1 Info and relationships: the title of [`cf-page-header`](?path=/docs/components-screen-page-header--docs) is a real heading. `heading-level` sets its level (1 to 6, default 1). The skip link names a region inside the shell, so the shell moves focus to `main` itself when the link is used.\n- 1.3.1 Info and relationships: the landmarks are `banner` (the header), `navigation` (primary and side, each with its own label), `main`, `complementary` (the pane, labelled), and `contentinfo` (the footer).\n- 2.4.3 Focus order: the DOM order matches the visual order at every range.\n- 2.4.11 Focus not obscured: the sticky header never covers the focused element, so `main` and anchors set a scroll margin equal to the header height.\n- 1.4.10 Reflow: the shell has no sideways scrolling at 320 CSS pixels.\n- 2.5.8 Target size: the navigation targets are at least 44 px high on narrow and default screens.\n- ARIA pattern: Disclosure Navigation for the narrow side navigation.\n\n## Related items\n\n- [`app-header`](?path=/docs/components-navigation-app-header--docs), [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs), [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs), [`app-footer`](?path=/docs/components-navigation-app-footer--docs): the regions.\n- [`dashboard`](?path=/docs/components-screen-dashboard--docs), [`list-and-detail`](?path=/docs/components-screen-list-and-detail--docs), [`settings-screen`](?path=/docs/components-screen-settings-screen--docs), [`split-panel-screen`](?path=/docs/components-screen-split-panel-screen--docs): screens that fill the main region.\n- [`home-page`](?path=/docs/components-page-home-page--docs), [`section-landing-page`](?path=/docs/components-page-section-landing-page--docs), [`list-page`](?path=/docs/components-page-list-page--docs), [`detail-page`](?path=/docs/components-page-detail-page--docs), [`search-results-page`](?path=/docs/components-page-search-results-page--docs): pages that fill the main region.',components:{"cf-app-shell":{attributes:{density:`density`,paneLabel:`pane-label`,skipLabel:`skip-label`},defaults:{density:`default`}}},events:[]}}},o={name:`Header, navigation, and footer`,args:{density:`default`,innerHTML:`<cf-app-header
  slot="header"
  service-name="Records portal"
  account-name="Records team"
  href="#home"
></cf-app-header>
<cf-side-navigation slot="nav" label="Workspace" data-inner="nav"></cf-side-navigation>
<cf-page-header
  eyebrow="Records portal"
  heading="Overview"
  lead="You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026."
>
  <cf-button slot="actions" icon-start="plus">Request a project</cf-button>
</cf-page-header>
<cf-card heading="This month at a glance" heading-level="2">
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row>
    <cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row>
    <cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row>
  </cf-key-value-list>
</cf-card>
<cf-app-footer
  slot="footer"
  account-name="Records team"
  copyright="Copyright 2026 Records team."
  data-inner="ftr"
></cf-app-footer>`,innerSettings:{ftr:{sections:[{heading:`Services`,links:[{label:`Permits`,href:`#permits`},{label:`Payments`,href:`#payments`}]},{heading:`Resources`,links:[{label:`Guides`,href:`#guides`},{label:`Contact us`,href:`#contact-us`}]}]},nav:{items:[{label:`Overview`,href:`#overview`,icon:`home`,current:!0},{label:`Projects`,href:`#projects`,icon:`folder`},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Settings`,href:`#settings`,icon:`settings`}]}}},parameters:{confection:{tag:`cf-app-shell`}}},s={name:`With a supporting pane`,args:{density:`default`,innerHTML:`<cf-app-header
  slot="header"
  service-name="Records portal"
  account-name="Records team"
  href="#home"
></cf-app-header>
<cf-side-navigation slot="nav" label="Workspace" data-inner="nav"></cf-side-navigation>
<cf-page-header
  eyebrow="Records portal"
  heading="Overview"
  lead="You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026."
>
  <cf-button slot="actions" icon-start="plus">Request a project</cf-button>
</cf-page-header>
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
<cf-app-footer
  slot="footer"
  account-name="Records team"
  copyright="Copyright 2026 Records team."
  data-inner="ftr"
></cf-app-footer>`,innerSettings:{ftr:{sections:[{heading:`Services`,links:[{label:`Permits`,href:`#permits`},{label:`Payments`,href:`#payments`}]},{heading:`Resources`,links:[{label:`Guides`,href:`#guides`},{label:`Contact us`,href:`#contact-us`}]}]},nav:{items:[{label:`Overview`,href:`#overview`,icon:`home`,current:!0},{label:`Projects`,href:`#projects`,icon:`folder`},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Settings`,href:`#settings`,icon:`settings`}]}}},parameters:{confection:{tag:`cf-app-shell`}}},c={name:`Internal tool, light and compact, no navigation`,args:{density:`compact`,innerHTML:`<cf-app-header
  slot="header"
  service-name="Records portal"
  account-name="Records team"
  href="#home"
  variant="light"
></cf-app-header>
<cf-page-header
  eyebrow="Records portal"
  heading="Overview"
  lead="You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026."
>
  <cf-button slot="actions" icon-start="plus">Request a project</cf-button>
</cf-page-header>
<cf-card heading="This month at a glance" heading-level="2">
  <cf-key-value-list variant="bordered">
    <cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row>
    <cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row>
    <cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row>
  </cf-key-value-list>
</cf-card>
<cf-app-footer
  slot="footer"
  account-name="Records team"
  copyright="Copyright 2026 Records team."
  data-inner="ftr"
  variant="light"
></cf-app-footer>`,innerSettings:{ftr:{sections:[{heading:`Services`,links:[{label:`Permits`,href:`#permits`},{label:`Payments`,href:`#payments`}]},{heading:`Resources`,links:[{label:`Guides`,href:`#guides`},{label:`Contact us`,href:`#contact-us`}]}]}}},parameters:{confection:{tag:`cf-app-shell`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Header, navigation, and footer",
  "args": {
    "density": "default",
    "innerHTML": "<cf-app-header\\n  slot=\\"header\\"\\n  service-name=\\"Records portal\\"\\n  account-name=\\"Records team\\"\\n  href=\\"#home\\"\\n></cf-app-header>\\n<cf-side-navigation slot=\\"nav\\" label=\\"Workspace\\" data-inner=\\"nav\\"></cf-side-navigation>\\n<cf-page-header\\n  eyebrow=\\"Records portal\\"\\n  heading=\\"Overview\\"\\n  lead=\\"You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.\\"\\n>\\n  <cf-button slot=\\"actions\\" icon-start=\\"plus\\">Request a project</cf-button>\\n</cf-page-header>\\n<cf-card heading=\\"This month at a glance\\" heading-level=\\"2\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Projects\\">4 across 3 teams</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Spend this month\\">$149,360 of $185,000 budgeted</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Open findings\\">24, and 3 need action this week</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>\\n<cf-app-footer\\n  slot=\\"footer\\"\\n  account-name=\\"Records team\\"\\n  copyright=\\"Copyright 2026 Records team.\\"\\n  data-inner=\\"ftr\\"\\n></cf-app-footer>",
    "innerSettings": {
      "ftr": {
        "sections": [
          {
            "heading": "Services",
            "links": [
              {
                "label": "Permits",
                "href": "#permits"
              },
              {
                "label": "Payments",
                "href": "#payments"
              }
            ]
          },
          {
            "heading": "Resources",
            "links": [
              {
                "label": "Guides",
                "href": "#guides"
              },
              {
                "label": "Contact us",
                "href": "#contact-us"
              }
            ]
          }
        ]
      },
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
    "innerHTML": "<cf-app-header\\n  slot=\\"header\\"\\n  service-name=\\"Records portal\\"\\n  account-name=\\"Records team\\"\\n  href=\\"#home\\"\\n></cf-app-header>\\n<cf-side-navigation slot=\\"nav\\" label=\\"Workspace\\" data-inner=\\"nav\\"></cf-side-navigation>\\n<cf-page-header\\n  eyebrow=\\"Records portal\\"\\n  heading=\\"Overview\\"\\n  lead=\\"You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.\\"\\n>\\n  <cf-button slot=\\"actions\\" icon-start=\\"plus\\">Request a project</cf-button>\\n</cf-page-header>\\n<cf-card heading=\\"This month at a glance\\" heading-level=\\"2\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Projects\\">4 across 3 teams</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Spend this month\\">$149,360 of $185,000 budgeted</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Open findings\\">24, and 3 need action this week</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>\\n<div slot=\\"pane\\" class=\\"cf-stack\\">\\n  <h2 class=\\"cf-subheading\\">Need help?</h2>\\n  <p class=\\"cf-body-text\\">\\n    The platform team answers requests within 1 business day.\\n  </p>\\n  <cf-link href=\\"#ticket\\">Submit a ticket</cf-link>\\n</div>\\n<cf-app-footer\\n  slot=\\"footer\\"\\n  account-name=\\"Records team\\"\\n  copyright=\\"Copyright 2026 Records team.\\"\\n  data-inner=\\"ftr\\"\\n></cf-app-footer>",
    "innerSettings": {
      "ftr": {
        "sections": [
          {
            "heading": "Services",
            "links": [
              {
                "label": "Permits",
                "href": "#permits"
              },
              {
                "label": "Payments",
                "href": "#payments"
              }
            ]
          },
          {
            "heading": "Resources",
            "links": [
              {
                "label": "Guides",
                "href": "#guides"
              },
              {
                "label": "Contact us",
                "href": "#contact-us"
              }
            ]
          }
        ]
      },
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
  "name": "Internal tool, light and compact, no navigation",
  "args": {
    "density": "compact",
    "innerHTML": "<cf-app-header\\n  slot=\\"header\\"\\n  service-name=\\"Records portal\\"\\n  account-name=\\"Records team\\"\\n  href=\\"#home\\"\\n  variant=\\"light\\"\\n></cf-app-header>\\n<cf-page-header\\n  eyebrow=\\"Records portal\\"\\n  heading=\\"Overview\\"\\n  lead=\\"You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.\\"\\n>\\n  <cf-button slot=\\"actions\\" icon-start=\\"plus\\">Request a project</cf-button>\\n</cf-page-header>\\n<cf-card heading=\\"This month at a glance\\" heading-level=\\"2\\">\\n  <cf-key-value-list variant=\\"bordered\\">\\n    <cf-key-value-list-row label=\\"Projects\\">4 across 3 teams</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Spend this month\\">$149,360 of $185,000 budgeted</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Open findings\\">24, and 3 need action this week</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>\\n<cf-app-footer\\n  slot=\\"footer\\"\\n  account-name=\\"Records team\\"\\n  copyright=\\"Copyright 2026 Records team.\\"\\n  data-inner=\\"ftr\\"\\n  variant=\\"light\\"\\n></cf-app-footer>",
    "innerSettings": {
      "ftr": {
        "sections": [
          {
            "heading": "Services",
            "links": [
              {
                "label": "Permits",
                "href": "#permits"
              },
              {
                "label": "Payments",
                "href": "#payments"
              }
            ]
          },
          {
            "heading": "Resources",
            "links": [
              {
                "label": "Guides",
                "href": "#guides"
              },
              {
                "label": "Contact us",
                "href": "#contact-us"
              }
            ]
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
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-screen-dashboard`,title:`Components/Screen/Dashboard: cf-dashboard cf-dashboard-card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},"cf-dashboard slot ":{name:`default`,description:"The cards, as `cf-dashboard-card` tags.",control:!1,table:{category:`Slots`}},"cf-dashboard slot controls":{name:`controls`,description:`The controls of the page: a period filter and an export button.`,control:!1,table:{category:`Slots`}},"cf-dashboard slot metrics":{name:`metrics`,description:`The strip of key figures above the cards.`,control:!1,table:{category:`Slots`}},"cf-dashboard-card columns":{control:!1,name:`columns`,description:`How many columns of figures the card holds: 1 or 2.`,table:{category:`Settings of cf-dashboard-card`,type:{summary:`number`},defaultValue:{summary:`1`}}},"cf-dashboard-card freshness":{control:!1,name:`freshness`,description:`A line under the title that says when the data was updated and where it comes from.`,table:{category:`Settings of cf-dashboard-card`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-dashboard-card heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-dashboard-card`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-dashboard-card headingLevel":{control:!1,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings of cf-dashboard-card`,type:{summary:`number`},defaultValue:{summary:`2`}}},"cf-dashboard-card linkHref":{control:!1,name:`linkHref`,description:`The address of the link to the full report.`,table:{category:`Settings of cf-dashboard-card`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},"cf-dashboard-card linkLabel":{control:!1,name:`linkLabel`,description:`The text of the link to the full report. Without it no link is shown.`,table:{category:`Settings of cf-dashboard-card`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-dashboard-card message":{control:!1,name:`message`,description:`The conclusion of the card in 1 sentence, with a figure.`,table:{category:`Settings of cf-dashboard-card`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-dashboard-card span":{control:!1,options:[`4`,`6`,`8`,`12`],name:`span`,description:`How many of the 12 columns of the page the card spans: 4, 6, 8, or 12.`,table:{category:`Settings of cf-dashboard-card`,type:{summary:`'4' | '6' | '8' | '12'`},defaultValue:{summary:`"12"`}}},"cf-dashboard-card slot ":{name:`default`,description:`The body of the card.`,control:!1,table:{category:`Slots of cf-dashboard-card`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A dashboard shows the state of a service in one screen: a page header with its controls, a strip of key figures, and a grid of cards. The title and the eyebrow are attributes. The cards are `cf-dashboard-card` tags between the tags. The controls (such as a period filter) are the content of the `controls` slot, and the key figures are the content of the `metrics` slot, normally a [`cf-metric-strip`](?path=/docs/components-data-display-metric-strip--docs).\n\n`<cf-dashboard>` `<cf-dashboard-card>`"},story:{inline:!1,height:`640px`}},confection:{title:`Dashboard`,guidance:'## When to use\n\n- An overview of a service, an account, or a program for a month, a quarter, or a year, such as "Company-wide service overview, October 2026".\n- A screen where the reader compares 4 to 8 measures and then follows 1 link to act on the one that matters.\n- An executive or program manager view that is read more often than it is edited.\n\n## When not to use\n\n- A single record: use [`detail-page`](?path=/docs/components-page-detail-page--docs).\n- A long list that the reader scans and filters: use [`list-page`](?path=/docs/components-page-list-page--docs).\n- A screen to edit settings: use [`settings-screen`](?path=/docs/components-screen-settings-screen--docs).\n- Exploratory analysis with many chart types: build a report in the analytics tool and link to it.\n\n## Content rules\n\n1. The `h1` names the subject and the period: "Company-wide service overview, October 2026".\n2. Each card has 1 message. The message states a conclusion with a figure: "Northgate Clinic is $4,750 over its October budget." It never repeats the card title.\n3. Every card has a freshness line with the date, the time, the time zone, and the source.\n4. A key figure shows its change from the period before, with the direction in text and a sentiment: a rise in findings is shown as negative, and a fall in spend is shown as positive.\n5. A dashboard has at most 8 cards. The first row holds the most important cards.\n6. Dates are in the form "October 30, 2026". Currency shows whole dollars, and large figures use K and M with 1 unit per figure on the same screen.\n\n## Accessibility\n\n- 1.3.1 Info and relationships: each card is an `article` labelled by its `h2`. The heading order is `h1`, then `h2` for every card.\n- 1.3.1 Info and relationships: the heading level of the title is `heading-level` of `cf-dashboard`, and the level of a card title is `heading-level` of its `cf-dashboard-card`. The link of a card has hidden text that names the card.\n- 1.4.1 Use of color: every status has text. A [`status`](?path=/docs/components-status-status--docs) shows words, and a key figure shows its direction in text.\n- 1.1.1 Non-text content: a trend line has a text alternative that gives its start, end, and direction.\n- 4.1.3 Status messages: a period change is announced in the polite status region.\n- 1.4.10 Reflow: cards stack to 1 column at 320 CSS pixels. Tables scroll inside their own region.\n- ARIA pattern: None.\n\n## Related items\n\n- [`app-shell`](?path=/docs/components-screen-app-shell--docs): the frame around the dashboard.\n- [`metric-strip`](?path=/docs/components-data-display-metric-strip--docs), [`stat-block`](?path=/docs/components-data-display-stat-block--docs), [`metric-card`](?path=/docs/components-cards-metric-card--docs): the key figures.\n- [`data-table`](?path=/docs/components-data-display-data-table--docs), [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs), [`status`](?path=/docs/components-status-status--docs), [`key-value-list`](?path=/docs/components-content-key-value-list--docs): the card bodies.\n- [`date-range-picker`](?path=/docs/components-inputs-date-range-picker--docs): the period control.\n- [`list-page`](?path=/docs/components-page-list-page--docs): for a long list.',components:{"cf-dashboard":{attributes:{eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`},defaults:{eyebrow:``,heading:``,headingLevel:1}},"cf-dashboard-card":{attributes:{columns:`columns`,freshness:`freshness`,heading:`heading`,headingLevel:`heading-level`,linkHref:`link-href`,linkLabel:`link-label`,message:`message`,span:`span`},defaults:{columns:1,freshness:``,heading:``,headingLevel:2,linkHref:`#`,linkLabel:``,message:``,span:`12`}}},events:[]}}},p={name:`Key figures and cards`,args:{eyebrow:`Platform team`,heading:`Platform overview, October 2026`,headingLevel:1,innerHTML:`<cf-metric-strip
  slot="metrics"
  data-inner="metrics"
  period="October 2026, compared with the month before"
></cf-metric-strip>
<cf-dashboard-card
  span="8"
  heading="Spend by team"
  freshness="Updated October 30, 2026, 6:00 a.m. UTC."
  message="Operations team is $4,750 over its October budget."
  link-label="View the cost report"
  link-href="#report"
>
  <cf-data-table
    data-inner="spend"
    caption="Spend by team, October 2026"
    hide-caption
    density="compact"
  ></cf-data-table>
</cf-dashboard-card>
<cf-dashboard-card
  span="4"
  heading="Open security findings"
  freshness="Updated October 30, 2026, 6:12 a.m. UTC."
  message="13 of 47 open findings are critical or high."
  link-label="Review findings"
  link-href="#report"
>
  <cf-progress-bar
    label="Critical"
    value="2"
    max="47"
    value-text="2 findings"
    variant="error"
    size="sm"
  ></cf-progress-bar>
  <cf-progress-bar
    label="High"
    value="11"
    max="47"
    value-text="11 findings"
    variant="error"
    size="sm"
  ></cf-progress-bar>
  <cf-progress-bar
    label="Medium"
    value="21"
    max="47"
    value-text="21 findings"
    variant="error"
    size="sm"
  ></cf-progress-bar>
  <cf-progress-bar
    label="Low"
    value="13"
    max="47"
    value-text="13 findings"
    variant="error"
    size="sm"
  ></cf-progress-bar>
</cf-dashboard-card>
<cf-dashboard-card
  span="4"
  columns="2"
  heading="Project requests"
  freshness="Updated October 30, 2026, 7:45 a.m. UTC."
  message="9 requests wait for approval."
  link-label="Open the queue"
  link-href="#report"
>
  <cf-stat-block label="Waiting for approval" value="9"></cf-stat-block>
  <cf-stat-block label="Approved in October" value="63"></cf-stat-block>
  <cf-stat-block label="Declined in October" value="2"></cf-stat-block>
  <cf-stat-block label="Days to approve" value="1.8"></cf-stat-block>
</cf-dashboard-card>
<cf-dashboard-card
  span="8"
  heading="Landing zone compliance"
  freshness="Updated October 30, 2026, 5:30 a.m. UTC."
  message="103 of 1,284 projects miss at least 1 baseline control."
  link-label="See which controls fail"
  link-href="#report"
>
  <cf-progress-bar
    label="Audit logging enabled"
    value="1262"
    max="1284"
    value-text="1,262 of 1,284"
    variant="success"
    size="sm"
  ></cf-progress-bar>
  <cf-progress-bar
    label="Organization policies applied"
    value="1219"
    max="1284"
    value-text="1,219 of 1,284"
    variant="success"
    size="sm"
  ></cf-progress-bar>
  <cf-progress-bar
    label="Network baseline met"
    value="1181"
    max="1284"
    value-text="1,181 of 1,284"
    variant="success"
    size="sm"
  ></cf-progress-bar>
</cf-dashboard-card>`,innerSettings:{metrics:{items:[{label:`Active projects`,value:`1,284`,direction:`increase`,sentiment:`positive`,delta:`47`,context:`vs. September`},{label:`Monthly cloud spend`,value:`$412K`,direction:`decrease`,sentiment:`positive`,delta:`$9K`,context:`vs. September`},{label:`Open security findings`,value:`47`,direction:`increase`,sentiment:`negative`,delta:`3`,context:`vs. September`},{label:`Projects over budget`,value:`4`,direction:`none`}]},spend:{columns:[{key:`team`,label:`Team`,sortable:!0},{key:`spend`,label:`Spend`,sortable:!0,numeric:!0},{key:`budget`,label:`Budget`,sortable:!0,numeric:!0},{key:`status`,label:`Status`}],rows:[{id:`t1`,team:`Data team`,spend:`$98,430`,budget:`$105,000`,status:`Near the limit`},{id:`t2`,team:`Operations team`,spend:`$82,750`,budget:`$78,000`,status:`Over budget`},{id:`t3`,team:`Records team`,spend:`$74,200`,budget:`$90,000`,status:`On track`},{id:`t4`,team:`Storefront team`,spend:`$61,980`,budget:`$80,000`,status:`On track`},{id:`t5`,team:`Platform team`,spend:`$41,300`,budget:`$55,000`,status:`On track`}]}}},parameters:{confection:{tag:`cf-dashboard`}}},m={name:`Cards without key figures`,args:{eyebrow:``,heading:`Requests and findings`,headingLevel:2,innerHTML:`<cf-dashboard-card
  span="6"
  heading="Project requests"
  freshness="Updated October 30, 2026, 7:45 a.m. UTC."
  message="9 requests wait for approval."
  columns="2"
>
  <cf-stat-block label="Waiting for approval" value="9"></cf-stat-block>
  <cf-stat-block label="Approved in October" value="63"></cf-stat-block>
</cf-dashboard-card>
<cf-dashboard-card
  span="6"
  heading="Open security findings"
  freshness="Updated October 30, 2026, 6:12 a.m. UTC."
  message="13 of 47 open findings are critical or high."
  link-label="Review findings"
  link-href="#report"
>
  <cf-progress-bar
    label="Critical"
    value="2"
    max="47"
    value-text="2 findings"
    variant="error"
    size="sm"
  ></cf-progress-bar>
  <cf-progress-bar
    label="High"
    value="11"
    max="47"
    value-text="11 findings"
    variant="error"
    size="sm"
  ></cf-progress-bar>
  <cf-progress-bar
    label="Medium"
    value="21"
    max="47"
    value-text="21 findings"
    variant="error"
    size="sm"
  ></cf-progress-bar>
  <cf-progress-bar
    label="Low"
    value="13"
    max="47"
    value-text="13 findings"
    variant="error"
    size="sm"
  ></cf-progress-bar>
</cf-dashboard-card>`},parameters:{confection:{tag:`cf-dashboard`}}},h={name:`With an export button and a full-width table`,args:{eyebrow:`Cost reports`,heading:`Spend by team`,headingLevel:1,innerHTML:`<cf-button slot="controls" variant="secondary" icon-start="download">Export PDF</cf-button>
<cf-dashboard-card
  span="12"
  heading="Spend by team"
  freshness="Updated October 30, 2026, 6:00 a.m. UTC."
  message="Operations team is $4,750 over its October budget."
  link-label="View the cost report"
  link-href="#report"
>
  <cf-data-table
    data-inner="spend"
    caption="Spend by team, October 2026"
    hide-caption
    density="compact"
  ></cf-data-table>
</cf-dashboard-card>`,innerSettings:{spend:{columns:[{key:`team`,label:`Team`,sortable:!0},{key:`spend`,label:`Spend`,sortable:!0,numeric:!0},{key:`budget`,label:`Budget`,sortable:!0,numeric:!0},{key:`status`,label:`Status`}],rows:[{id:`t1`,team:`Data team`,spend:`$98,430`,budget:`$105,000`,status:`Near the limit`},{id:`t2`,team:`Operations team`,spend:`$82,750`,budget:`$78,000`,status:`Over budget`},{id:`t3`,team:`Records team`,spend:`$74,200`,budget:`$90,000`,status:`On track`},{id:`t4`,team:`Storefront team`,spend:`$61,980`,budget:`$80,000`,status:`On track`},{id:`t5`,team:`Platform team`,spend:`$41,300`,budget:`$55,000`,status:`On track`}]}}},parameters:{confection:{tag:`cf-dashboard`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Key figures and cards",
  "args": {
    "eyebrow": "Platform team",
    "heading": "Platform overview, October 2026",
    "headingLevel": 1,
    "innerHTML": "<cf-metric-strip\\n  slot=\\"metrics\\"\\n  data-inner=\\"metrics\\"\\n  period=\\"October 2026, compared with the month before\\"\\n></cf-metric-strip>\\n<cf-dashboard-card\\n  span=\\"8\\"\\n  heading=\\"Spend by team\\"\\n  freshness=\\"Updated October 30, 2026, 6:00 a.m. UTC.\\"\\n  message=\\"Operations team is $4,750 over its October budget.\\"\\n  link-label=\\"View the cost report\\"\\n  link-href=\\"#report\\"\\n>\\n  <cf-data-table\\n    data-inner=\\"spend\\"\\n    caption=\\"Spend by team, October 2026\\"\\n    hide-caption\\n    density=\\"compact\\"\\n  ></cf-data-table>\\n</cf-dashboard-card>\\n<cf-dashboard-card\\n  span=\\"4\\"\\n  heading=\\"Open security findings\\"\\n  freshness=\\"Updated October 30, 2026, 6:12 a.m. UTC.\\"\\n  message=\\"13 of 47 open findings are critical or high.\\"\\n  link-label=\\"Review findings\\"\\n  link-href=\\"#report\\"\\n>\\n  <cf-progress-bar\\n    label=\\"Critical\\"\\n    value=\\"2\\"\\n    max=\\"47\\"\\n    value-text=\\"2 findings\\"\\n    variant=\\"error\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n  <cf-progress-bar\\n    label=\\"High\\"\\n    value=\\"11\\"\\n    max=\\"47\\"\\n    value-text=\\"11 findings\\"\\n    variant=\\"error\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n  <cf-progress-bar\\n    label=\\"Medium\\"\\n    value=\\"21\\"\\n    max=\\"47\\"\\n    value-text=\\"21 findings\\"\\n    variant=\\"error\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n  <cf-progress-bar\\n    label=\\"Low\\"\\n    value=\\"13\\"\\n    max=\\"47\\"\\n    value-text=\\"13 findings\\"\\n    variant=\\"error\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n</cf-dashboard-card>\\n<cf-dashboard-card\\n  span=\\"4\\"\\n  columns=\\"2\\"\\n  heading=\\"Project requests\\"\\n  freshness=\\"Updated October 30, 2026, 7:45 a.m. UTC.\\"\\n  message=\\"9 requests wait for approval.\\"\\n  link-label=\\"Open the queue\\"\\n  link-href=\\"#report\\"\\n>\\n  <cf-stat-block label=\\"Waiting for approval\\" value=\\"9\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Approved in October\\" value=\\"63\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Declined in October\\" value=\\"2\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Days to approve\\" value=\\"1.8\\"></cf-stat-block>\\n</cf-dashboard-card>\\n<cf-dashboard-card\\n  span=\\"8\\"\\n  heading=\\"Landing zone compliance\\"\\n  freshness=\\"Updated October 30, 2026, 5:30 a.m. UTC.\\"\\n  message=\\"103 of 1,284 projects miss at least 1 baseline control.\\"\\n  link-label=\\"See which controls fail\\"\\n  link-href=\\"#report\\"\\n>\\n  <cf-progress-bar\\n    label=\\"Audit logging enabled\\"\\n    value=\\"1262\\"\\n    max=\\"1284\\"\\n    value-text=\\"1,262 of 1,284\\"\\n    variant=\\"success\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n  <cf-progress-bar\\n    label=\\"Organization policies applied\\"\\n    value=\\"1219\\"\\n    max=\\"1284\\"\\n    value-text=\\"1,219 of 1,284\\"\\n    variant=\\"success\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n  <cf-progress-bar\\n    label=\\"Network baseline met\\"\\n    value=\\"1181\\"\\n    max=\\"1284\\"\\n    value-text=\\"1,181 of 1,284\\"\\n    variant=\\"success\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n</cf-dashboard-card>",
    "innerSettings": {
      "metrics": {
        "items": [
          {
            "label": "Active projects",
            "value": "1,284",
            "direction": "increase",
            "sentiment": "positive",
            "delta": "47",
            "context": "vs. September"
          },
          {
            "label": "Monthly cloud spend",
            "value": "$412K",
            "direction": "decrease",
            "sentiment": "positive",
            "delta": "$9K",
            "context": "vs. September"
          },
          {
            "label": "Open security findings",
            "value": "47",
            "direction": "increase",
            "sentiment": "negative",
            "delta": "3",
            "context": "vs. September"
          },
          {
            "label": "Projects over budget",
            "value": "4",
            "direction": "none"
          }
        ]
      },
      "spend": {
        "columns": [
          {
            "key": "team",
            "label": "Team",
            "sortable": true
          },
          {
            "key": "spend",
            "label": "Spend",
            "sortable": true,
            "numeric": true
          },
          {
            "key": "budget",
            "label": "Budget",
            "sortable": true,
            "numeric": true
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "rows": [
          {
            "id": "t1",
            "team": "Data team",
            "spend": "$98,430",
            "budget": "$105,000",
            "status": "Near the limit"
          },
          {
            "id": "t2",
            "team": "Operations team",
            "spend": "$82,750",
            "budget": "$78,000",
            "status": "Over budget"
          },
          {
            "id": "t3",
            "team": "Records team",
            "spend": "$74,200",
            "budget": "$90,000",
            "status": "On track"
          },
          {
            "id": "t4",
            "team": "Storefront team",
            "spend": "$61,980",
            "budget": "$80,000",
            "status": "On track"
          },
          {
            "id": "t5",
            "team": "Platform team",
            "spend": "$41,300",
            "budget": "$55,000",
            "status": "On track"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-dashboard"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Cards without key figures",
  "args": {
    "eyebrow": "",
    "heading": "Requests and findings",
    "headingLevel": 2,
    "innerHTML": "<cf-dashboard-card\\n  span=\\"6\\"\\n  heading=\\"Project requests\\"\\n  freshness=\\"Updated October 30, 2026, 7:45 a.m. UTC.\\"\\n  message=\\"9 requests wait for approval.\\"\\n  columns=\\"2\\"\\n>\\n  <cf-stat-block label=\\"Waiting for approval\\" value=\\"9\\"></cf-stat-block>\\n  <cf-stat-block label=\\"Approved in October\\" value=\\"63\\"></cf-stat-block>\\n</cf-dashboard-card>\\n<cf-dashboard-card\\n  span=\\"6\\"\\n  heading=\\"Open security findings\\"\\n  freshness=\\"Updated October 30, 2026, 6:12 a.m. UTC.\\"\\n  message=\\"13 of 47 open findings are critical or high.\\"\\n  link-label=\\"Review findings\\"\\n  link-href=\\"#report\\"\\n>\\n  <cf-progress-bar\\n    label=\\"Critical\\"\\n    value=\\"2\\"\\n    max=\\"47\\"\\n    value-text=\\"2 findings\\"\\n    variant=\\"error\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n  <cf-progress-bar\\n    label=\\"High\\"\\n    value=\\"11\\"\\n    max=\\"47\\"\\n    value-text=\\"11 findings\\"\\n    variant=\\"error\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n  <cf-progress-bar\\n    label=\\"Medium\\"\\n    value=\\"21\\"\\n    max=\\"47\\"\\n    value-text=\\"21 findings\\"\\n    variant=\\"error\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n  <cf-progress-bar\\n    label=\\"Low\\"\\n    value=\\"13\\"\\n    max=\\"47\\"\\n    value-text=\\"13 findings\\"\\n    variant=\\"error\\"\\n    size=\\"sm\\"\\n  ></cf-progress-bar>\\n</cf-dashboard-card>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-dashboard"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "With an export button and a full-width table",
  "args": {
    "eyebrow": "Cost reports",
    "heading": "Spend by team",
    "headingLevel": 1,
    "innerHTML": "<cf-button slot=\\"controls\\" variant=\\"secondary\\" icon-start=\\"download\\">Export PDF</cf-button>\\n<cf-dashboard-card\\n  span=\\"12\\"\\n  heading=\\"Spend by team\\"\\n  freshness=\\"Updated October 30, 2026, 6:00 a.m. UTC.\\"\\n  message=\\"Operations team is $4,750 over its October budget.\\"\\n  link-label=\\"View the cost report\\"\\n  link-href=\\"#report\\"\\n>\\n  <cf-data-table\\n    data-inner=\\"spend\\"\\n    caption=\\"Spend by team, October 2026\\"\\n    hide-caption\\n    density=\\"compact\\"\\n  ></cf-data-table>\\n</cf-dashboard-card>",
    "innerSettings": {
      "spend": {
        "columns": [
          {
            "key": "team",
            "label": "Team",
            "sortable": true
          },
          {
            "key": "spend",
            "label": "Spend",
            "sortable": true,
            "numeric": true
          },
          {
            "key": "budget",
            "label": "Budget",
            "sortable": true,
            "numeric": true
          },
          {
            "key": "status",
            "label": "Status"
          }
        ],
        "rows": [
          {
            "id": "t1",
            "team": "Data team",
            "spend": "$98,430",
            "budget": "$105,000",
            "status": "Near the limit"
          },
          {
            "id": "t2",
            "team": "Operations team",
            "spend": "$82,750",
            "budget": "$78,000",
            "status": "Over budget"
          },
          {
            "id": "t3",
            "team": "Records team",
            "spend": "$74,200",
            "budget": "$90,000",
            "status": "On track"
          },
          {
            "id": "t4",
            "team": "Storefront team",
            "spend": "$61,980",
            "budget": "$80,000",
            "status": "On track"
          },
          {
            "id": "t5",
            "team": "Platform team",
            "spend": "$41,300",
            "budget": "$55,000",
            "status": "On track"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-dashboard"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,id:`components-screen-list-and-detail`,title:`Components/Screen/List and detail: cf-list-and-detail cf-list-and-detail-item`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},backLabel:{control:`text`,name:`backLabel`,description:'The text of the link that goes back. Without it, the text `backToList` of the language of the page: "Back to the list" in English.',table:{category:`Settings`,type:{summary:`string`}}},detailEyebrow:{control:`text`,name:`detailEyebrow`,description:`A short line above the heading of the detail pane.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},emptyText:{control:`text`,name:`emptyText`,description:'The text shown when there is nothing to show. Without it, the text `selectItem` of the language of the page: "Select an item to see its details." in English.',table:{category:`Settings`,type:{summary:`string`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},label:{control:`text`,name:`label`,description:`The accessible name of the layout. The default is the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},selected:{control:`text`,name:`selected`,description:`The value of the selected item.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},status:{control:`text`,name:`status`,description:`A message announced to screen readers politely, such as the result of an action on a record.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},summary:{control:`text`,name:`summary`,description:`The line above the list that states how many items there are.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},view:{control:`select`,options:[`list`,`detail`],name:`view`,description:`The pane shown below the wide range: list or detail.`,table:{category:`Settings`,type:{summary:`ListAndDetailView`,detail:`export type ListAndDetailView = 'list' | 'detail';`},defaultValue:{summary:`"list"`}}},"cf-list-and-detail slot ":{name:`default`,description:`The body of the detail: the facts and the sections about the selected record.`,control:!1,table:{category:`Slots`}},"cf-list-and-detail slot actions":{name:`actions`,description:`The actions on the selected record. The first one is the primary action.`,control:!1,table:{category:`Slots`}},"cf-list-and-detail slot status":{name:`status`,description:`The status of the selected record, shown next to its title, as a status pill.`,control:!1,table:{category:`Slots`}},"cf-list-and-detail event cf-select":{name:`cf-select`,description:"The reader chose a record, with the pointer or the keyboard. The detail holds `value`.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-list-and-detail event cf-view-change":{name:`cf-view-change`,description:"The view changed below the wide range. The detail holds `view`, `list` or `detail`.",control:!1,table:{category:`Events`,type:{summary:`{ view: ListAndDetailView; }`}}},"cf-list-and-detail-item heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-list-and-detail-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-list-and-detail-item meta":{control:!1,name:`meta`,description:`A line of facts under the title of the item.`,table:{category:`Settings of cf-list-and-detail-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-list-and-detail-item value":{control:!1,name:`value`,description:`The value of the item, which the layout matches with the selected one.`,table:{category:`Settings of cf-list-and-detail-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-list-and-detail-item slot ":{name:`default`,description:`The status of the record, as a status pill.`,control:!1,table:{category:`Slots of cf-list-and-detail-item`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A list and a detail side by side: a list of records on one side and the selected record on the other. Below the wide range only one of them shows, and a back button returns from the detail to the list. The records are `cf-list-and-detail-item` tags between the tags. The detail of the selected record is the content of the default slot, the status next to its title is the `status` slot, and its actions are the `actions` slot. The consumer puts in the detail of the record that `selected` names, and changes it when [`cf-select`](?path=/docs/components-inputs-select--docs) fires.\n\n`<cf-list-and-detail>` `<cf-list-and-detail-item>`"},story:{inline:!1,height:`640px`}},confection:{title:`List and detail`,guidance:'## When to use\n\n- A queue the reader works through one record at a time, such as access requests waiting for approval.\n- A set of 5 to 50 records where each record is short enough to identify in 2 lines.\n- A task where the reader compares the record they are reading with its neighbors in the list.\n\n## When not to use\n\n- A list of many records with sortable columns and filters: use [`list-page`](?path=/docs/components-page-list-page--docs) and link each row to [`detail-page`](?path=/docs/components-page-detail-page--docs).\n- A record that needs the whole screen, such as a long form: use [`detail-page`](?path=/docs/components-page-detail-page--docs).\n- A detail that the reader opens briefly, such as a preview: use a panel that opens beside the list ([`split-panel-screen`](?path=/docs/components-screen-split-panel-screen--docs)).\n\n## Content rules\n\n1. The item title is the name of the record: a project name, a case number, a person. It is never "Request 1".\n2. The item metadata is 1 line with the 2 facts that tell items apart: "Editor for Marcus Webb, October 29, 2026".\n3. The status is a [`status`](?path=/docs/components-status-status--docs) with `form="pill"` and words: "Waiting for approval", "Approved".\n4. The primary action names the result: "Approve request". Secondary actions follow in descending order of use.\n5. The back link names the list: "Back to access requests".\n\n## Accessibility\n\n- 4.1.2 Name, role, value: the list is a `listbox` named by the list header, each item is an `option` with `aria-selected`, and only the selected item has `tabindex="0"`.\n- 1.4.1 Use of color: the selected item has a bar and a bold title in addition to the background.\n- 2.1.1 Keyboard: Down Arrow and Up Arrow select the next and the previous item, Home and End the first and the last, and Enter or Space opens the detail view below the wide range.\n- 2.4.3 Focus order: focus moves to the detail heading when the detail view opens, and to the selected item when the list view returns.\n- 4.1.3 Status messages: record changes are announced in the polite status region.\n- 1.3.1 Info and relationships: the list header and the detail title are headings at the level of `heading-level` (1 to 6, default 2).\n- 1.4.10 Reflow: 1 pane at 320 CSS pixels.\n- ARIA pattern: Listbox, with selection that follows focus.\n\n## Related items\n\n- [`app-shell`](?path=/docs/components-screen-app-shell--docs): the frame around the layout.\n- [`status`](?path=/docs/components-status-status--docs), [`key-value-list`](?path=/docs/components-content-key-value-list--docs), [`button`](?path=/docs/components-actions-button--docs): the parts of an item and of the detail.\n- [`empty-state`](?path=/docs/components-feedback-empty-state--docs): the empty list.\n- [`list-page`](?path=/docs/components-page-list-page--docs), [`detail-page`](?path=/docs/components-page-detail-page--docs): the separate-page form of the same task.\n- [`split-panel-screen`](?path=/docs/components-screen-split-panel-screen--docs): a panel that opens beside the content.',components:{"cf-list-and-detail":{attributes:{backLabel:`back-label`,detailEyebrow:`detail-eyebrow`,emptyText:`empty-text`,heading:`heading`,headingLevel:`heading-level`,label:`label`,selected:`selected`,status:`status`,summary:`summary`,view:`view`},defaults:{detailEyebrow:``,heading:``,headingLevel:2,label:``,selected:``,status:``,summary:``,view:`list`}},"cf-list-and-detail-item":{attributes:{heading:`heading`,meta:`meta`,value:`value`},defaults:{heading:``,meta:``,value:``}}},events:[`cf-select`,`cf-view-change`]}}},b={name:`List with a request selected`,args:{detailEyebrow:`Access request`,heading:`Access requests`,headingLevel:2,label:``,selected:`r1`,status:``,summary:`6 requests, 3 waiting`,view:`list`,backLabel:`Back to access requests`,innerHTML:`<span slot="status">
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
<cf-button slot="actions" variant="tertiary">Decline</cf-button>`},parameters:{confection:{tag:`cf-list-and-detail`}}},x={name:`No request selected`,args:{detailEyebrow:``,heading:`Access requests`,headingLevel:2,label:``,selected:``,status:``,summary:`6 requests, 3 waiting`,view:`list`,emptyText:`Select a request to see its details.`,innerHTML:`<cf-list-and-detail-item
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
</cf-list-and-detail-item>`},parameters:{confection:{tag:`cf-list-and-detail`}}},S={name:`Detail view, a declined request`,args:{detailEyebrow:`Access request`,heading:`Access requests`,headingLevel:3,label:``,selected:`r6`,status:``,summary:`6 requests, 3 waiting`,view:`detail`,backLabel:`Back to access requests`,innerHTML:`<span slot="status">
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
<p class="cf-body-text">Declined: use the sandbox project instead.</p>`},parameters:{confection:{tag:`cf-list-and-detail`}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,id:`components-screen-page-header`,title:`Components/Screen/Page header: cf-page-header`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},eyebrow:{control:`text`,name:`eyebrow`,description:`A short line above the heading that names the category.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The text of the heading.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},lead:{control:`text`,name:`lead`,description:`The opening sentence under the title.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-page-header slot actions":{name:`actions`,description:`The actions of the page. The first button is the primary action.`,control:!1,table:{category:`Slots`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"The header of a screen: an optional eyebrow, the page title, optional lead text, and the actions of the page. The eyebrow, title, and lead are attributes. The actions are the content of the `actions` slot. The title is the `h1` of the page unless `heading-level` says otherwise.\n\n`<cf-page-header>`"},story:{inline:!1,height:`640px`}},confection:{title:`Page header`,guidance:`## When to use

- The top of every screen inside an [\`app-shell\`](?path=/docs/components-screen-app-shell--docs): the title of the screen, and its actions.
- A screen that needs a line that names its service or section above the title, or a short lead under it.

## When not to use

- The header of the whole site, with the logo and the navigation: use [\`app-header\`](?path=/docs/components-navigation-app-header--docs).
- The title of a section inside a screen: use a heading.
- A slide or a document: use the title of that slide or document layout.

## Content rules

1. The title names the screen in sentence case: "Overview", "Pending approvals".
2. The eyebrow names the service or the section in 1 to 3 words.
3. The lead states the situation in 1 or 2 sentences, with figures where there are any.
4. The first action is the primary action of the screen. A screen has 1 primary action.
5. Action labels start with a verb: "Create project", "Export".

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading at the level of \`heading-level\` (1 to 6, default 1). A screen has 1 \`h1\`.
- 2.4.2 Page titled: the title of the screen matches the title of the browser page.
- 2.4.3 Focus order: the actions follow the title in the focus order, in the order they are shown.
- 1.4.10 Reflow: at 320 CSS pixels the actions wrap below the title, with no sideways scrolling.

## Related items

- [\`app-shell\`](?path=/docs/components-screen-app-shell--docs): the frame the header sits in.
- [\`app-header\`](?path=/docs/components-navigation-app-header--docs): the header of the whole site.
- [\`eyebrow-label\`](?path=/docs/components-text-styles-eyebrow-label--docs), [\`page-title\`](?path=/docs/components-text-styles-page-title--docs), [\`body-text\`](?path=/docs/components-text-styles-body-text--docs): the text styles of the header.
- [\`button\`](?path=/docs/components-actions-button--docs): the actions.`,components:{"cf-page-header":{attributes:{eyebrow:`eyebrow`,heading:`heading`,headingLevel:`heading-level`,lead:`lead`},defaults:{eyebrow:``,heading:``,headingLevel:1,lead:``}}},events:[]}}},D={name:`Heading, lead, and an action`,args:{eyebrow:`Records portal`,heading:`Overview`,headingLevel:1,lead:`You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.`,innerHTML:`<cf-button slot="actions" icon-start="plus">Request a project</cf-button>`},parameters:{confection:{tag:`cf-page-header`}}},O={name:`Heading only`,args:{eyebrow:``,heading:`Project requests`,headingLevel:1,lead:``,innerHTML:``},parameters:{confection:{tag:`cf-page-header`}}},k={name:`Second-level heading with two actions`,args:{eyebrow:`Cost reports`,heading:`Spend by team`,headingLevel:2,lead:`Monthly cloud spend for each team, October 2026.`,innerHTML:`<cf-button slot="actions">Export report</cf-button>
<cf-button slot="actions" variant="secondary">Share</cf-button>`},parameters:{confection:{tag:`cf-page-header`}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Heading, lead, and an action",
  "args": {
    "eyebrow": "Records portal",
    "heading": "Overview",
    "headingLevel": 1,
    "lead": "You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.",
    "innerHTML": "<cf-button slot=\\"actions\\" icon-start=\\"plus\\">Request a project</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-page-header"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Heading only",
  "args": {
    "eyebrow": "",
    "heading": "Project requests",
    "headingLevel": 1,
    "lead": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-page-header"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Second-level heading with two actions",
  "args": {
    "eyebrow": "Cost reports",
    "heading": "Spend by team",
    "headingLevel": 2,
    "lead": "Monthly cloud spend for each team, October 2026.",
    "innerHTML": "<cf-button slot=\\"actions\\">Export report</cf-button>\\n<cf-button slot=\\"actions\\" variant=\\"secondary\\">Share</cf-button>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-page-header"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,id:`components-screen-settings-screen`,title:`Components/Screen/Settings screen: cf-settings-screen cf-settings-actions cf-settings-row cf-settings-section`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},group:{control:`text`,name:`group`,description:`The name of the section that is shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},navLabel:{control:`text`,name:`navLabel`,description:'The accessible name of the navigation of sections. Without it, the text `settingsGroups` of the language of the page: "Settings groups" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-settings-screen slot ":{name:`default`,description:"The sections, as `cf-settings-section` tags.",control:!1,table:{category:`Slots`}},"cf-settings-screen event cf-group-change":{name:`cf-group-change`,description:"The reader chose a section in the navigation. The detail holds `group`.",control:!1,table:{category:`Events`,type:{summary:`{ group: string; }`}}},"cf-settings-screen method goTo":{name:`goTo`,description:"Makes the section named `name` current, scrolls to it, and moves focus to its heading.",control:!1,table:{category:`Methods`,type:{summary:`goTo(name: string) => Promise<void>`}}},"cf-settings-actions saved":{control:!1,name:`saved`,description:"Shows that the changes were saved. With `saved`, the status shows the check mark and the success color.",table:{category:`Settings of cf-settings-actions`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-settings-actions status":{control:!1,name:`status`,description:`The status line beside the buttons, such as "Unsaved changes".`,table:{category:`Settings of cf-settings-actions`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-settings-actions slot ":{name:`default`,description:`The buttons: Save, then Cancel.`,control:!1,table:{category:`Slots of cf-settings-actions`}},"cf-settings-row description":{control:!1,name:`description`,description:`The description of the setting, under its title.`,table:{category:`Settings of cf-settings-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-settings-row heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-settings-row`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-settings-row slot ":{name:`default`,description:`The action: a button.`,control:!1,table:{category:`Slots of cf-settings-row`}},"cf-settings-section description":{control:!1,name:`description`,description:`The paragraph under the heading of the section.`,table:{category:`Settings of cf-settings-section`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-settings-section heading":{control:!1,name:`heading`,description:`The text of the heading.`,table:{category:`Settings of cf-settings-section`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-settings-section headingLevel":{control:!1,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings of cf-settings-section`,type:{summary:`number`},defaultValue:{summary:`2`}}},"cf-settings-section icon":{control:!1,name:`icon`,description:`The icon of the section in the navigation.`,table:{category:`Settings of cf-settings-section`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-settings-section irreversible":{control:!1,name:`irreversible`,description:`Marks a section of actions that cannot be undone.`,table:{category:`Settings of cf-settings-section`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-settings-section name":{control:!1,name:`name`,description:`The id of the section, which its link in the navigation points to.`,table:{category:`Settings of cf-settings-section`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-settings-section saved":{control:!1,name:`saved`,description:"Shows that the changes of the section were saved. With `saved`, the status shows the check mark and the success color.",table:{category:`Settings of cf-settings-section`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-settings-section status":{control:!1,name:`status`,description:`The status line of the section, such as "Budget alerts saved.".`,table:{category:`Settings of cf-settings-section`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-settings-section slot ":{name:`default`,description:`The settings of the section.`,control:!1,table:{category:`Slots of cf-settings-section`}},"cf-settings-section method focusHeading":{name:`focusHeading`,description:`Moves focus to the heading of the section.`,control:!1,table:{category:`Methods of cf-settings-section`,type:{summary:`focusHeading() => Promise<void>`}}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A settings screen groups the settings of one subject into sections, with a navigation of the sections beside them. The sections are `cf-settings-section` tags between the tags. The navigation is made from them: each section adds one link, with its `heading` as the label and its `icon`. Choosing a link scrolls to the section and moves focus to its heading. `group` names the section that is current.\n\n`<cf-settings-screen>` `<cf-settings-actions>` `<cf-settings-row>` `<cf-settings-section>`"},story:{inline:!1,height:`640px`}},confection:{title:`Settings screen`,guidance:`## When to use

- A screen with 3 to 8 groups of settings for 1 subject, such as a project, an account, or a user profile.
- Settings that change how a service behaves for a long time and are not changed on every visit.
- A screen where some settings take effect at once and others are saved together.

## When not to use

- A setting that the reader changes as part of a task: put it in that task's screen.
- A form that creates something, such as a project request: use [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs).
- Fewer than 3 settings: show them inside the screen they affect.

## Content rules

1. Group names are nouns, in sentence case: "Notifications", "Budget alerts".
2. A switch label states what turns on: "Email me when a budget threshold is reached". The hint says when and where.
3. The Save button names the section: "Save budget alerts". The same words appear in the saved status.
4. The saved status says what was saved, in 1 sentence, with no exclamation mark.
5. An action in the irreversible actions section names the subject and the result: "Delete project". The dialog states the consequence with figures: "The project and its 14 Cloud Run services are deleted."
6. Never use "Apply" for a button that saves, and never use "OK".

## Accessibility

- 1.3.1 Info and relationships: each section is labelled by its heading, and the heading order is \`h1\`, then \`h2\` for each section.
- 3.3.1 Error identification: an invalid field shows its message in text under the field and is marked invalid.
- 3.3.2 Labels or instructions: every field has a visible label above it, and hints sit under the label.
- 3.3.4 Error prevention: delete and archive actions use a confirmation dialog, and delete requires typing the name.
- 4.1.3 Status messages: saved and unsaved status lines use \`role="status"\`.
- 1.3.1 Info and relationships: each section heading is a heading at the level of its \`heading-level\`. The heading of a section takes focus when the navigation chooses the section.
- 2.4.11 Focus not obscured: jumping to a section sets a scroll margin equal to the header height.
- 1.4.10 Reflow: 1 column at 320 CSS pixels.
- ARIA pattern: Disclosure Navigation for the narrow group navigation. Switch for the instant settings.

## Related items

- [\`app-shell\`](?path=/docs/components-screen-app-shell--docs): the frame around the screen.
- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs), [\`switch\`](?path=/docs/components-inputs-switch--docs), [\`form-field\`](?path=/docs/components-inputs-form-field--docs), [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`select\`](?path=/docs/components-inputs-select--docs), [\`checkbox\`](?path=/docs/components-inputs-checkbox--docs), [\`button\`](?path=/docs/components-actions-button--docs): the parts.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): the actions in the irreversible actions section.`,components:{"cf-settings-screen":{attributes:{group:`group`,navLabel:`nav-label`},defaults:{group:``}},"cf-settings-actions":{attributes:{saved:`saved`,status:`status`},defaults:{saved:!1,status:``}},"cf-settings-row":{attributes:{description:`description`,heading:`heading`},defaults:{description:``,heading:``}},"cf-settings-section":{attributes:{description:`description`,heading:`heading`,headingLevel:`heading-level`,icon:`icon`,irreversible:`irreversible`,name:`name`,saved:`saved`,status:`status`},defaults:{description:``,heading:``,headingLevel:2,icon:``,irreversible:!1,name:``,saved:!1,status:``}}},events:[`cf-group-change`]}}},P={name:`Notifications group`,args:{group:`notifications`,innerHTML:`<cf-settings-section
  name="notifications"
  icon="bell"
  heading="Notifications"
  description="Each switch saves when you change it."
>
  <cf-switch
    label="Email me when a budget threshold is reached"
    hint="Sent once for each threshold."
    show-state
    checked
  ></cf-switch>
  <cf-switch
    label="Email me about new critical security findings"
    hint="Sent within 1 hour of the finding."
    show-state
    checked
  ></cf-switch>
  <cf-switch
    label="Send me a weekly cost summary"
    hint="Sent on Mondays at 7 a.m. UTC."
    show-state
  ></cf-switch>
</cf-settings-section>
<cf-settings-section
  name="budget"
  icon="chart"
  heading="Budget alerts"
  description="The platform team sends an alert to these addresses when spend reaches the threshold in a month."
>
  <form novalidate>
    <cf-text-input
      label="Monthly budget"
      prefix-text="$"
      inputmode="numeric"
      width="md"
      hint="In whole dollars."
      value="60000"
    ></cf-text-input>
    <cf-select
      label="Send an alert when spend reaches"
      data-inner="thr"
      value="90"
    ></cf-select>
    <cf-text-input
      label="Send alerts to"
      hint="Use a group address."
      value="storefront-owners@example.test"
    ></cf-text-input>
    <cf-settings-actions status="You have unsaved changes.">
      <cf-button type="submit">Save budget alerts</cf-button>
      <cf-button variant="tertiary">Cancel</cf-button>
    </cf-settings-actions>
  </form>
</cf-settings-section>
<cf-settings-section
  name="defaults"
  icon="settings"
  heading="Project defaults"
  description="New resources start with these settings."
>
  <form>
    <cf-select label="Default region" data-inner="reg" value="region-one"></cf-select>
    <cf-checkbox
      label="Require approval before changes to production"
      hint="A project owner approves each change before it applies."
      checked
    ></cf-checkbox>
    <cf-settings-actions status="Project defaults saved." saved>
      <cf-button type="submit">Save project defaults</cf-button>
    </cf-settings-actions>
  </form>
</cf-settings-section>
<cf-settings-section
  name="irreversible"
  icon="warning"
  heading="Irreversible actions"
  irreversible
  description="These actions affect every user of the project. Only project owners can use them."
>
  <cf-settings-row
    heading="Archive this project"
    description="The project becomes read only. You can restore it within 90 days."
  >
    <cf-button variant="secondary" icon-start="document">Archive project</cf-button>
  </cf-settings-row>
  <cf-settings-row
    heading="Delete this project"
    description="The project and all of its resources are removed after 30 days."
  >
    <cf-button variant="secondary" icon-start="trash">Delete project</cf-button>
  </cf-settings-row>
</cf-settings-section>`,innerSettings:{thr:{options:[{value:`50`,label:`50 percent of the budget`},{value:`80`,label:`80 percent of the budget`},{value:`90`,label:`90 percent of the budget`},{value:`100`,label:`100 percent of the budget`}]},reg:{options:[{value:`region-one`,label:`Region one`},{value:`region-two`,label:`Region two`},{value:`region-three`,label:`Region three`}]}}},parameters:{confection:{tag:`cf-settings-screen`}}},F={name:`Budget alerts group`,args:{group:`budget`,navLabel:`Project settings`,innerHTML:`<cf-settings-section
  name="notifications"
  icon="bell"
  heading="Notifications"
  description="Each switch saves when you change it."
>
  <cf-switch
    label="Email me when a budget threshold is reached"
    hint="Sent once for each threshold."
    show-state
    checked
  ></cf-switch>
  <cf-switch
    label="Email me about new critical security findings"
    hint="Sent within 1 hour of the finding."
    show-state
    checked
  ></cf-switch>
  <cf-switch
    label="Send me a weekly cost summary"
    hint="Sent on Mondays at 7 a.m. UTC."
    show-state
  ></cf-switch>
</cf-settings-section>
<cf-settings-section
  name="budget"
  icon="chart"
  heading="Budget alerts"
  description="The platform team sends an alert to these addresses when spend reaches the threshold in a month."
>
  <form novalidate>
    <cf-text-input
      label="Monthly budget"
      prefix-text="$"
      inputmode="numeric"
      width="md"
      hint="In whole dollars."
      value="60000"
    ></cf-text-input>
    <cf-select
      label="Send an alert when spend reaches"
      data-inner="thr"
      value="90"
    ></cf-select>
    <cf-text-input
      label="Send alerts to"
      hint="Use a group address."
      value="storefront-owners@example.test"
    ></cf-text-input>
    <cf-settings-actions status="You have unsaved changes.">
      <cf-button type="submit">Save budget alerts</cf-button>
      <cf-button variant="tertiary">Cancel</cf-button>
    </cf-settings-actions>
  </form>
</cf-settings-section>
<cf-settings-section
  name="defaults"
  icon="settings"
  heading="Project defaults"
  description="New resources start with these settings."
>
  <form>
    <cf-select label="Default region" data-inner="reg" value="region-one"></cf-select>
    <cf-checkbox
      label="Require approval before changes to production"
      hint="A project owner approves each change before it applies."
      checked
    ></cf-checkbox>
    <cf-settings-actions status="Project defaults saved." saved>
      <cf-button type="submit">Save project defaults</cf-button>
    </cf-settings-actions>
  </form>
</cf-settings-section>
<cf-settings-section
  name="irreversible"
  icon="warning"
  heading="Irreversible actions"
  irreversible
  description="These actions affect every user of the project. Only project owners can use them."
>
  <cf-settings-row
    heading="Archive this project"
    description="The project becomes read only. You can restore it within 90 days."
  >
    <cf-button variant="secondary" icon-start="document">Archive project</cf-button>
  </cf-settings-row>
  <cf-settings-row
    heading="Delete this project"
    description="The project and all of its resources are removed after 30 days."
  >
    <cf-button variant="secondary" icon-start="trash">Delete project</cf-button>
  </cf-settings-row>
</cf-settings-section>`,innerSettings:{thr:{options:[{value:`50`,label:`50 percent of the budget`},{value:`80`,label:`80 percent of the budget`},{value:`90`,label:`90 percent of the budget`},{value:`100`,label:`100 percent of the budget`}]},reg:{options:[{value:`region-one`,label:`Region one`},{value:`region-two`,label:`Region two`},{value:`region-three`,label:`Region three`}]}}},parameters:{confection:{tag:`cf-settings-screen`}}},I={name:`Irreversible actions group`,args:{group:`irreversible`,innerHTML:`<cf-settings-section
  name="notifications"
  icon="bell"
  heading="Notifications"
  description="Each switch saves when you change it."
>
  <cf-switch
    label="Email me when a budget threshold is reached"
    hint="Sent once for each threshold."
    show-state
    checked
  ></cf-switch>
  <cf-switch
    label="Email me about new critical security findings"
    hint="Sent within 1 hour of the finding."
    show-state
    checked
  ></cf-switch>
  <cf-switch
    label="Send me a weekly cost summary"
    hint="Sent on Mondays at 7 a.m. UTC."
    show-state
  ></cf-switch>
</cf-settings-section>
<cf-settings-section
  name="irreversible"
  icon="warning"
  heading="Irreversible actions"
  irreversible
  description="These actions affect every user of the project. Only project owners can use them."
>
  <cf-settings-row
    heading="Archive this project"
    description="The project becomes read only. You can restore it within 90 days."
  >
    <cf-button variant="secondary" icon-start="document">Archive project</cf-button>
  </cf-settings-row>
  <cf-settings-row
    heading="Delete this project"
    description="The project and all of its resources are removed after 30 days."
  >
    <cf-button variant="secondary" icon-start="trash">Delete project</cf-button>
  </cf-settings-row>
</cf-settings-section>`},parameters:{confection:{tag:`cf-settings-screen`}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Notifications group",
  "args": {
    "group": "notifications",
    "innerHTML": "<cf-settings-section\\n  name=\\"notifications\\"\\n  icon=\\"bell\\"\\n  heading=\\"Notifications\\"\\n  description=\\"Each switch saves when you change it.\\"\\n>\\n  <cf-switch\\n    label=\\"Email me when a budget threshold is reached\\"\\n    hint=\\"Sent once for each threshold.\\"\\n    show-state\\n    checked\\n  ></cf-switch>\\n  <cf-switch\\n    label=\\"Email me about new critical security findings\\"\\n    hint=\\"Sent within 1 hour of the finding.\\"\\n    show-state\\n    checked\\n  ></cf-switch>\\n  <cf-switch\\n    label=\\"Send me a weekly cost summary\\"\\n    hint=\\"Sent on Mondays at 7 a.m. UTC.\\"\\n    show-state\\n  ></cf-switch>\\n</cf-settings-section>\\n<cf-settings-section\\n  name=\\"budget\\"\\n  icon=\\"chart\\"\\n  heading=\\"Budget alerts\\"\\n  description=\\"The platform team sends an alert to these addresses when spend reaches the threshold in a month.\\"\\n>\\n  <form novalidate>\\n    <cf-text-input\\n      label=\\"Monthly budget\\"\\n      prefix-text=\\"$\\"\\n      inputmode=\\"numeric\\"\\n      width=\\"md\\"\\n      hint=\\"In whole dollars.\\"\\n      value=\\"60000\\"\\n    ></cf-text-input>\\n    <cf-select\\n      label=\\"Send an alert when spend reaches\\"\\n      data-inner=\\"thr\\"\\n      value=\\"90\\"\\n    ></cf-select>\\n    <cf-text-input\\n      label=\\"Send alerts to\\"\\n      hint=\\"Use a group address.\\"\\n      value=\\"storefront-owners@example.test\\"\\n    ></cf-text-input>\\n    <cf-settings-actions status=\\"You have unsaved changes.\\">\\n      <cf-button type=\\"submit\\">Save budget alerts</cf-button>\\n      <cf-button variant=\\"tertiary\\">Cancel</cf-button>\\n    </cf-settings-actions>\\n  </form>\\n</cf-settings-section>\\n<cf-settings-section\\n  name=\\"defaults\\"\\n  icon=\\"settings\\"\\n  heading=\\"Project defaults\\"\\n  description=\\"New resources start with these settings.\\"\\n>\\n  <form>\\n    <cf-select label=\\"Default region\\" data-inner=\\"reg\\" value=\\"region-one\\"></cf-select>\\n    <cf-checkbox\\n      label=\\"Require approval before changes to production\\"\\n      hint=\\"A project owner approves each change before it applies.\\"\\n      checked\\n    ></cf-checkbox>\\n    <cf-settings-actions status=\\"Project defaults saved.\\" saved>\\n      <cf-button type=\\"submit\\">Save project defaults</cf-button>\\n    </cf-settings-actions>\\n  </form>\\n</cf-settings-section>\\n<cf-settings-section\\n  name=\\"irreversible\\"\\n  icon=\\"warning\\"\\n  heading=\\"Irreversible actions\\"\\n  irreversible\\n  description=\\"These actions affect every user of the project. Only project owners can use them.\\"\\n>\\n  <cf-settings-row\\n    heading=\\"Archive this project\\"\\n    description=\\"The project becomes read only. You can restore it within 90 days.\\"\\n  >\\n    <cf-button variant=\\"secondary\\" icon-start=\\"document\\">Archive project</cf-button>\\n  </cf-settings-row>\\n  <cf-settings-row\\n    heading=\\"Delete this project\\"\\n    description=\\"The project and all of its resources are removed after 30 days.\\"\\n  >\\n    <cf-button variant=\\"secondary\\" icon-start=\\"trash\\">Delete project</cf-button>\\n  </cf-settings-row>\\n</cf-settings-section>",
    "innerSettings": {
      "thr": {
        "options": [
          {
            "value": "50",
            "label": "50 percent of the budget"
          },
          {
            "value": "80",
            "label": "80 percent of the budget"
          },
          {
            "value": "90",
            "label": "90 percent of the budget"
          },
          {
            "value": "100",
            "label": "100 percent of the budget"
          }
        ]
      },
      "reg": {
        "options": [
          {
            "value": "region-one",
            "label": "Region one"
          },
          {
            "value": "region-two",
            "label": "Region two"
          },
          {
            "value": "region-three",
            "label": "Region three"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-settings-screen"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Budget alerts group",
  "args": {
    "group": "budget",
    "navLabel": "Project settings",
    "innerHTML": "<cf-settings-section\\n  name=\\"notifications\\"\\n  icon=\\"bell\\"\\n  heading=\\"Notifications\\"\\n  description=\\"Each switch saves when you change it.\\"\\n>\\n  <cf-switch\\n    label=\\"Email me when a budget threshold is reached\\"\\n    hint=\\"Sent once for each threshold.\\"\\n    show-state\\n    checked\\n  ></cf-switch>\\n  <cf-switch\\n    label=\\"Email me about new critical security findings\\"\\n    hint=\\"Sent within 1 hour of the finding.\\"\\n    show-state\\n    checked\\n  ></cf-switch>\\n  <cf-switch\\n    label=\\"Send me a weekly cost summary\\"\\n    hint=\\"Sent on Mondays at 7 a.m. UTC.\\"\\n    show-state\\n  ></cf-switch>\\n</cf-settings-section>\\n<cf-settings-section\\n  name=\\"budget\\"\\n  icon=\\"chart\\"\\n  heading=\\"Budget alerts\\"\\n  description=\\"The platform team sends an alert to these addresses when spend reaches the threshold in a month.\\"\\n>\\n  <form novalidate>\\n    <cf-text-input\\n      label=\\"Monthly budget\\"\\n      prefix-text=\\"$\\"\\n      inputmode=\\"numeric\\"\\n      width=\\"md\\"\\n      hint=\\"In whole dollars.\\"\\n      value=\\"60000\\"\\n    ></cf-text-input>\\n    <cf-select\\n      label=\\"Send an alert when spend reaches\\"\\n      data-inner=\\"thr\\"\\n      value=\\"90\\"\\n    ></cf-select>\\n    <cf-text-input\\n      label=\\"Send alerts to\\"\\n      hint=\\"Use a group address.\\"\\n      value=\\"storefront-owners@example.test\\"\\n    ></cf-text-input>\\n    <cf-settings-actions status=\\"You have unsaved changes.\\">\\n      <cf-button type=\\"submit\\">Save budget alerts</cf-button>\\n      <cf-button variant=\\"tertiary\\">Cancel</cf-button>\\n    </cf-settings-actions>\\n  </form>\\n</cf-settings-section>\\n<cf-settings-section\\n  name=\\"defaults\\"\\n  icon=\\"settings\\"\\n  heading=\\"Project defaults\\"\\n  description=\\"New resources start with these settings.\\"\\n>\\n  <form>\\n    <cf-select label=\\"Default region\\" data-inner=\\"reg\\" value=\\"region-one\\"></cf-select>\\n    <cf-checkbox\\n      label=\\"Require approval before changes to production\\"\\n      hint=\\"A project owner approves each change before it applies.\\"\\n      checked\\n    ></cf-checkbox>\\n    <cf-settings-actions status=\\"Project defaults saved.\\" saved>\\n      <cf-button type=\\"submit\\">Save project defaults</cf-button>\\n    </cf-settings-actions>\\n  </form>\\n</cf-settings-section>\\n<cf-settings-section\\n  name=\\"irreversible\\"\\n  icon=\\"warning\\"\\n  heading=\\"Irreversible actions\\"\\n  irreversible\\n  description=\\"These actions affect every user of the project. Only project owners can use them.\\"\\n>\\n  <cf-settings-row\\n    heading=\\"Archive this project\\"\\n    description=\\"The project becomes read only. You can restore it within 90 days.\\"\\n  >\\n    <cf-button variant=\\"secondary\\" icon-start=\\"document\\">Archive project</cf-button>\\n  </cf-settings-row>\\n  <cf-settings-row\\n    heading=\\"Delete this project\\"\\n    description=\\"The project and all of its resources are removed after 30 days.\\"\\n  >\\n    <cf-button variant=\\"secondary\\" icon-start=\\"trash\\">Delete project</cf-button>\\n  </cf-settings-row>\\n</cf-settings-section>",
    "innerSettings": {
      "thr": {
        "options": [
          {
            "value": "50",
            "label": "50 percent of the budget"
          },
          {
            "value": "80",
            "label": "80 percent of the budget"
          },
          {
            "value": "90",
            "label": "90 percent of the budget"
          },
          {
            "value": "100",
            "label": "100 percent of the budget"
          }
        ]
      },
      "reg": {
        "options": [
          {
            "value": "region-one",
            "label": "Region one"
          },
          {
            "value": "region-two",
            "label": "Region two"
          },
          {
            "value": "region-three",
            "label": "Region three"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-settings-screen"
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Irreversible actions group",
  "args": {
    "group": "irreversible",
    "innerHTML": "<cf-settings-section\\n  name=\\"notifications\\"\\n  icon=\\"bell\\"\\n  heading=\\"Notifications\\"\\n  description=\\"Each switch saves when you change it.\\"\\n>\\n  <cf-switch\\n    label=\\"Email me when a budget threshold is reached\\"\\n    hint=\\"Sent once for each threshold.\\"\\n    show-state\\n    checked\\n  ></cf-switch>\\n  <cf-switch\\n    label=\\"Email me about new critical security findings\\"\\n    hint=\\"Sent within 1 hour of the finding.\\"\\n    show-state\\n    checked\\n  ></cf-switch>\\n  <cf-switch\\n    label=\\"Send me a weekly cost summary\\"\\n    hint=\\"Sent on Mondays at 7 a.m. UTC.\\"\\n    show-state\\n  ></cf-switch>\\n</cf-settings-section>\\n<cf-settings-section\\n  name=\\"irreversible\\"\\n  icon=\\"warning\\"\\n  heading=\\"Irreversible actions\\"\\n  irreversible\\n  description=\\"These actions affect every user of the project. Only project owners can use them.\\"\\n>\\n  <cf-settings-row\\n    heading=\\"Archive this project\\"\\n    description=\\"The project becomes read only. You can restore it within 90 days.\\"\\n  >\\n    <cf-button variant=\\"secondary\\" icon-start=\\"document\\">Archive project</cf-button>\\n  </cf-settings-row>\\n  <cf-settings-row\\n    heading=\\"Delete this project\\"\\n    description=\\"The project and all of its resources are removed after 30 days.\\"\\n  >\\n    <cf-button variant=\\"secondary\\" icon-start=\\"trash\\">Delete project</cf-button>\\n  </cf-settings-row>\\n</cf-settings-section>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-settings-screen"
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,id:`components-screen-split-panel-screen`,title:`Components/Screen/Split panel screen: cf-split-panel-screen cf-split-panel-trigger`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},backLabel:{control:`text`,name:`backLabel`,description:'The text of the link that goes back. Without it, the text `back` of the language of the page: "Back" in English.',table:{category:`Settings`,type:{summary:`string`}}},closeLabel:{control:`text`,name:`closeLabel`,description:'The text of the button that closes the panel. Without it, the text `closePanel` of the language of the page: "Close panel" in English.',table:{category:`Settings`,type:{summary:`string`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},label:{control:`text`,name:`label`,description:`The accessible name of the layout.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},loading:{control:`boolean`,name:`loading`,description:`Shows that content is loading.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},loadingLabel:{control:`text`,name:`loadingLabel`,description:'What is loading in the panel, as a message for screen readers. Without it, the text `loadingPanel` of the language of the page: "Loading the panel" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the panel is shown.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},panelHeading:{control:`text`,name:`panelHeading`,description:`The title of the panel.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},size:{control:`number`,name:`size`,description:`The size of the panel, as a percent of the layout.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`33`}}},status:{control:`text`,name:`status`,description:`A message announced to screen readers politely, such as "Showing the details of the project".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`side`,`bottom`],name:`variant`,description:`Where the panel sits at the wide range: side or bottom.`,table:{category:`Settings`,type:{summary:`'side' | 'bottom'`},defaultValue:{summary:`"side"`}}},"cf-split-panel-screen slot ":{name:`default`,description:`The main content, normally a table of records.`,control:!1,table:{category:`Slots`}},"cf-split-panel-screen slot panel":{name:`panel`,description:"The body of the panel. Not drawn while `loading` is set.",control:!1,table:{category:`Slots`}},"cf-split-panel-screen event cf-close":{name:`cf-close`,description:`The reader closed the panel, with the close button, the back button, or Escape.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-split-panel-screen event cf-resize":{name:`cf-resize`,description:"The panel size changed. The detail holds `size`, in percent.",control:!1,table:{category:`Events`,type:{summary:`{ size: number; }`}}},"cf-split-panel-trigger action":{control:!1,name:`action`,description:'The words read after the name of the trigger. Without it, the text `showDetails` of the language of the page: "Show details" in English.',table:{category:`Settings of cf-split-panel-trigger`,type:{summary:`string`}}},"cf-split-panel-trigger expanded":{control:!1,name:`expanded`,description:`Marks the trigger whose record the panel shows.`,table:{category:`Settings of cf-split-panel-trigger`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-split-panel-trigger slot ":{name:`default`,description:`The name of the record.`,control:!1,table:{category:`Slots of cf-split-panel-trigger`}}},parameters:{layout:`fullscreen`,docs:{description:{component:"A split panel screen shows a panel beside the main content, so a reader works in the main content while the panel stays in view. The main content is the content between the tags, normally a table. The panel body is the content of the `panel` slot, and the panel title is the `panel-heading` attribute. The reader resizes the panel with the divider, by dragging it or with the keyboard, between 20 and 50 percent of the width. Below the wide range the panel replaces the main content, and a back button returns to it. The consumer opens the panel by setting `open` and `panel-heading` when the reader chooses a record, and puts `aria-expanded` on the control that opened it. When the panel closes, focus returns to the control the reader last used in the main content.\n\n`<cf-split-panel-screen>` `<cf-split-panel-trigger>`"},story:{inline:!1,height:`640px`}},confection:{title:`Split panel screen`,guidance:`## When to use

- A table of records with a panel that shows the selected record, where the reader compares several records in turn.
- An editing screen with a live preview or a help panel beside it.
- A review screen with the document in the main content and the review checklist in the panel.

## When not to use

- A list and a detail that are 2 views of the same task on a narrow screen: use [\`list-and-detail\`](?path=/docs/components-screen-list-and-detail--docs).
- A record that needs a whole page: use [\`detail-page\`](?path=/docs/components-page-detail-page--docs).
- A short message or confirmation: use a [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs) or an [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs).
- Content that the reader needs once: link to it.

## Content rules

1. The panel title names the record or the topic: "storefront-prod", "Help for this form". It never says "Details".
2. The control that opens the panel names what opens: "Show details", "Open the checklist".
3. The panel holds 1 task. Content that needs more than the panel scroll height moves to [\`detail-page\`](?path=/docs/components-page-detail-page--docs).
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

## Related items

- [\`app-shell\`](?path=/docs/components-screen-app-shell--docs): the frame, and the supporting pane that does not resize.
- [\`list-and-detail\`](?path=/docs/components-screen-list-and-detail--docs): the list and detail layout that becomes 2 views on narrow screens.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): the usual \`main\` content.
- [\`splitter\`](?path=/docs/components-layout-primitives-splitter--docs): two panes that the user resizes, without a title or a close button.
- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs): for a task that must finish before the user continues.`,components:{"cf-split-panel-screen":{attributes:{backLabel:`back-label`,closeLabel:`close-label`,headingLevel:`heading-level`,label:`label`,loading:`loading`,loadingLabel:`loading-label`,open:`open`,panelHeading:`panel-heading`,size:`size`,status:`status`,variant:`variant`},defaults:{headingLevel:2,label:``,loading:!1,open:!1,panelHeading:``,size:33,status:``,variant:`side`}},"cf-split-panel-trigger":{attributes:{action:`action`,expanded:`expanded`},defaults:{expanded:!1}}},events:[`cf-close`,`cf-resize`]}}},V={name:`Panel open beside the table`,args:{headingLevel:2,label:`Projects and details`,loading:!1,open:!0,panelHeading:`storefront-prod`,size:33,status:``,variant:`side`,backLabel:`Back to projects`,innerHTML:`<cf-table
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
<cf-meter-bar
  slot="panel"
  label="Spent this month"
  value="$48,200 of $60,000"
  percent="80"
  state="normal"
></cf-meter-bar>
<cf-key-value-list slot="panel" variant="bordered">
  <cf-key-value-list-row label="Team">Storefront team</cf-key-value-list-row>
  <cf-key-value-list-row label="Environment">Production</cf-key-value-list-row>
  <cf-key-value-list-row label="Region">Region one</cf-key-value-list-row>
  <cf-key-value-list-row label="Open findings">2</cf-key-value-list-row>
</cf-key-value-list>`,innerSettings:{projects:{columns:[{label:`Project`},{label:`Environment`},{label:`Spent this month`},{label:`Budget`}],rows:[[{slot:`project-storefront-prod`},`Production`,`$48,200`,{text:`On budget`,tone:`success`}],[{slot:`project-records-dev`},`Development`,`$2,480`,{text:`On budget`,tone:`success`}],[{slot:`project-booking-portal-prod`},`Production`,`$71,900`,{text:`Near budget limit`,tone:`warning`}],[{slot:`project-phone-line-prod`},`Production`,`$31,750`,{text:`Over budget`,tone:`error`}],[{slot:`project-records-lake-prod`},`Production`,`$22,400`,{text:`On budget`,tone:`success`}]]}}},parameters:{confection:{tag:`cf-split-panel-screen`}}},H={name:`Panel closed`,args:{headingLevel:2,label:`Projects and details`,loading:!1,open:!1,panelHeading:``,size:33,status:``,variant:`side`,innerHTML:`<cf-table
  stacked
  label="Projects, with the spend this month. Select a project name to show its details."
  data-inner="projects"
>
  <cf-split-panel-trigger slot="project-storefront-prod">storefront-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-records-dev">records-dev</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-booking-portal-prod">booking-portal-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-phone-line-prod">phone-line-prod</cf-split-panel-trigger>
  <cf-split-panel-trigger slot="project-records-lake-prod">records-lake-prod</cf-split-panel-trigger>
</cf-table>`,innerSettings:{projects:{columns:[{label:`Project`},{label:`Environment`},{label:`Spent this month`},{label:`Budget`}],rows:[[{slot:`project-storefront-prod`},`Production`,`$48,200`,{text:`On budget`,tone:`success`}],[{slot:`project-records-dev`},`Development`,`$2,480`,{text:`On budget`,tone:`success`}],[{slot:`project-booking-portal-prod`},`Production`,`$71,900`,{text:`Near budget limit`,tone:`warning`}],[{slot:`project-phone-line-prod`},`Production`,`$31,750`,{text:`Over budget`,tone:`error`}],[{slot:`project-records-lake-prod`},`Production`,`$22,400`,{text:`On budget`,tone:`success`}]]}}},parameters:{confection:{tag:`cf-split-panel-screen`}}},U={name:`Panel at the bottom, wide`,args:{headingLevel:2,label:`Projects and details`,loading:!1,open:!0,panelHeading:`booking-portal-prod`,size:50,status:``,variant:`bottom`,innerHTML:`<cf-table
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
<cf-meter-bar
  slot="panel"
  label="Spent this month"
  value="$71,900 of $75,000"
  percent="96"
  state="warning"
></cf-meter-bar>
<cf-key-value-list slot="panel" variant="bordered">
  <cf-key-value-list-row label="Team">Operations team</cf-key-value-list-row>
  <cf-key-value-list-row label="Environment">Production</cf-key-value-list-row>
  <cf-key-value-list-row label="Region">Region one</cf-key-value-list-row>
  <cf-key-value-list-row label="Open findings">5</cf-key-value-list-row>
</cf-key-value-list>`,innerSettings:{projects:{columns:[{label:`Project`},{label:`Environment`},{label:`Spent this month`},{label:`Budget`}],rows:[[{slot:`project-storefront-prod`},`Production`,`$48,200`,{text:`On budget`,tone:`success`}],[{slot:`project-records-dev`},`Development`,`$2,480`,{text:`On budget`,tone:`success`}],[{slot:`project-booking-portal-prod`},`Production`,`$71,900`,{text:`Near budget limit`,tone:`warning`}],[{slot:`project-phone-line-prod`},`Production`,`$31,750`,{text:`Over budget`,tone:`error`}],[{slot:`project-records-lake-prod`},`Production`,`$22,400`,{text:`On budget`,tone:`success`}]]}}},parameters:{confection:{tag:`cf-split-panel-screen`}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
    "innerHTML": "<cf-table\\n  stacked\\n  label=\\"Projects, with the spend this month. Select a project name to show its details.\\"\\n  data-inner=\\"projects\\"\\n>\\n  <cf-split-panel-trigger slot=\\"project-storefront-prod\\" expanded>storefront-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-dev\\">records-dev</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-booking-portal-prod\\">booking-portal-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-phone-line-prod\\">phone-line-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-lake-prod\\">records-lake-prod</cf-split-panel-trigger>\\n</cf-table>\\n<cf-meter-bar\\n  slot=\\"panel\\"\\n  label=\\"Spent this month\\"\\n  value=\\"$48,200 of $60,000\\"\\n  percent=\\"80\\"\\n  state=\\"normal\\"\\n></cf-meter-bar>\\n<cf-key-value-list slot=\\"panel\\" variant=\\"bordered\\">\\n  <cf-key-value-list-row label=\\"Team\\">Storefront team</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Environment\\">Production</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Region\\">Region one</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Open findings\\">2</cf-key-value-list-row>\\n</cf-key-value-list>",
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
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
    "innerHTML": "<cf-table\\n  stacked\\n  label=\\"Projects, with the spend this month. Select a project name to show its details.\\"\\n  data-inner=\\"projects\\"\\n>\\n  <cf-split-panel-trigger slot=\\"project-storefront-prod\\">storefront-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-dev\\">records-dev</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-booking-portal-prod\\">booking-portal-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-phone-line-prod\\">phone-line-prod</cf-split-panel-trigger>\\n  <cf-split-panel-trigger slot=\\"project-records-lake-prod\\">records-lake-prod</cf-split-panel-trigger>\\n</cf-table>\\n<cf-meter-bar\\n  slot=\\"panel\\"\\n  label=\\"Spent this month\\"\\n  value=\\"$71,900 of $75,000\\"\\n  percent=\\"96\\"\\n  state=\\"warning\\"\\n></cf-meter-bar>\\n<cf-key-value-list slot=\\"panel\\" variant=\\"bordered\\">\\n  <cf-key-value-list-row label=\\"Team\\">Operations team</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Environment\\">Production</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Region\\">Region one</cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Open findings\\">5</cf-key-value-list-row>\\n</cf-key-value-list>",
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
}`,...U.parameters?.docs?.source}}}})))()}export{i as app_shell_stories_exports,d as dashboard_stories_exports,u as init_app_shell_stories,_ as init_dashboard_stories,w as init_list_and_detail_stories,j as init_page_header_stories,R as init_settings_screen_stories,G as init_split_panel_screen_stories,v as list_and_detail_stories_exports,T as page_header_stories_exports,M as settings_screen_stories_exports,z as split_panel_screen_stories_exports};