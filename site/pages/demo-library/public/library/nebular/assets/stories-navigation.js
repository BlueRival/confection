import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>i,Sample2:()=>a,Sample3:()=>o,__namedExportsOrder:()=>ne,default:()=>te}),te,i,a,o,ne;function re(){return(re=e((()=>{n(),te={render:r,title:`Components/Navigation/App footer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},accountName:{control:`text`,name:`accountName`,description:`The name of the account.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},copyright:{control:`text`,name:`copyright`,description:`The copyright line.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideBrandBand:{control:`boolean`,name:`hideBrandBand`,description:`Hides the brand band.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},metaLinks:{control:`object`,name:`metaLinks`,description:`The standard links in the identifier row, each with an address and a label. Without it, the links to accessibility, privacy, terms and contact, in the language of the page.`,table:{category:`Settings`,type:{summary:`FooterLink[]`,detail:`export interface FooterLink {
  label: string;
  href: string;
}`}}},sections:{control:`object`,name:`sections`,description:`The columns of links, each with a heading.`,table:{category:`Settings`,type:{summary:`FooterSection[]`,detail:`export interface FooterSection {
  heading: string;
  links: FooterLink[];
}`},defaultValue:{summary:`[]`}}},variant:{control:`select`,options:[`default`,`light`],name:`variant`,description:`The look of the footer: default or light.`,table:{category:`Settings`,type:{summary:`'default' | 'light'`},defaultValue:{summary:`"default"`}}},"cf-app-footer slot logo":{name:`logo`,description:`An img with the logo, supplied by the consumer and used as supplied. Use the mark on a light surface and the lockup on a dark one.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:`The bottom of an application: the brand band, columns of links, the site identifier with the standard links, and a copyright line.

\`<cf-app-footer>\``}},confection:{guidance:`## When to use

- Place 1 app footer at the bottom of every company application and every multi-page company service.
- Use the default variant with the app header. Use the \`light\` variant with the \`light\` app header.

## When not to use

- A short page of an editorial site that needs only the identity and the required links: use [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs).
- The footer of a printed page: use [\`running-header-and-footer\`](?path=/docs/components-document-running-header-and-footer--docs).
- Links that apply to one section only: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs).

## Content rules

1. Use at most 4 sections with at most 6 links each. Order the sections and the links from most to least used.
2. A section heading names the group with a noun, such as "Support". Use sentence case and no final period.
3. The standard company links, in this order: Accessibility, Privacy, Terms, Contact.
4. The account name is the full legal name. The copyright line reads "Copyright 2026 Example Company".

## Accessibility

- 1.4.3 Contrast (minimum): [\`color.text.on-brand\`](?path=/story/tokens-colors--all) on [\`color.background.brand\`](?path=/story/tokens-colors--all) meets 4.5:1 in both modes. In the \`light\` variant [\`color.text.link\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface-subtle\`](?path=/story/tokens-colors--all).
- 1.4.1 Use of color: links are underlined.
- 2.4.7 Focus visible: all links show a focus ring that meets 3:1 on their surface.
- 2.5.8 Target size (minimum): links are 24 px tall, and 44 px at narrow.
- 1.3.1 Info and relationships: the footer is a \`footer\` element, each column is a list with a heading, and the identifier is a [\`section\`](?path=/docs/components-content-section--docs) with an accessible name.
- ARIA pattern: none.

## Related items

- [\`site-identifier\`](?path=/docs/components-navigation-site-identifier--docs): the identifier inside the footer.
- [\`divider\`](?path=/docs/components-content-divider--docs): its brand look is the band on the top edge.
- [\`app-header\`](?path=/docs/components-navigation-app-header--docs): the matching top of the page.
- [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs): the tag for the foot of a page.`,components:{"cf-app-footer":{attributes:{accountName:`account-name`,copyright:`copyright`,hideBrandBand:`hide-brand-band`,variant:`variant`},defaults:{accountName:``,copyright:``,hideBrandBand:!1,sections:[],variant:`default`}}},events:[]}}},i={name:`Default footer with three columns`,args:{accountName:`Records team`,copyright:`Copyright 2026 Records team. All rights reserved.`,hideBrandBand:!1,sections:[{heading:`Services`,links:[{label:`Permits`,href:`#permits`},{label:`Licenses`,href:`#licenses`},{label:`Payments`,href:`#payments`}]},{heading:`Resources`,links:[{label:`Guides`,href:`#guides`},{label:`Forms`,href:`#forms`},{label:`Contact us`,href:`#contact-us`}]},{heading:`About`,links:[{label:`Our team`,href:`#our-team`},{label:`News`,href:`#news`},{label:`Careers`,href:`#careers`}]}],variant:`default`,innerHTML:``},parameters:{confection:{tag:`cf-app-footer`}}},a={name:`Light footer with two columns`,args:{accountName:`Storefront`,copyright:`Copyright 2026 Storefront.`,hideBrandBand:!1,sections:[{heading:`Shop`,links:[{label:`New items`,href:`#new-items`},{label:`Sale`,href:`#sale`}]},{heading:`Help`,links:[{label:`Shipping`,href:`#shipping`},{label:`Returns`,href:`#returns`},{label:`Support`,href:`#support`}]}],variant:`light`,innerHTML:``},parameters:{confection:{tag:`cf-app-footer`}}},o={name:`Footer without the brand band and with custom meta links`,args:{accountName:`Operations`,copyright:`Copyright 2026 Operations.`,hideBrandBand:!0,sections:[{heading:`Support`,links:[{label:`Status`,href:`#status`},{label:`Contact us`,href:`#contact-us`}]}],variant:`default`,metaLinks:[{label:`Privacy`,href:`#privacy`},{label:`Terms`,href:`#terms`},{label:`Accessibility`,href:`#accessibility`}],innerHTML:``},parameters:{confection:{tag:`cf-app-footer`}}},ne=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Default footer with three columns",
  "args": {
    "accountName": "Records team",
    "copyright": "Copyright 2026 Records team. All rights reserved.",
    "hideBrandBand": false,
    "sections": [
      {
        "heading": "Services",
        "links": [
          {
            "label": "Permits",
            "href": "#permits"
          },
          {
            "label": "Licenses",
            "href": "#licenses"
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
            "label": "Forms",
            "href": "#forms"
          },
          {
            "label": "Contact us",
            "href": "#contact-us"
          }
        ]
      },
      {
        "heading": "About",
        "links": [
          {
            "label": "Our team",
            "href": "#our-team"
          },
          {
            "label": "News",
            "href": "#news"
          },
          {
            "label": "Careers",
            "href": "#careers"
          }
        ]
      }
    ],
    "variant": "default",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-app-footer"
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "Light footer with two columns",
  "args": {
    "accountName": "Storefront",
    "copyright": "Copyright 2026 Storefront.",
    "hideBrandBand": false,
    "sections": [
      {
        "heading": "Shop",
        "links": [
          {
            "label": "New items",
            "href": "#new-items"
          },
          {
            "label": "Sale",
            "href": "#sale"
          }
        ]
      },
      {
        "heading": "Help",
        "links": [
          {
            "label": "Shipping",
            "href": "#shipping"
          },
          {
            "label": "Returns",
            "href": "#returns"
          },
          {
            "label": "Support",
            "href": "#support"
          }
        ]
      }
    ],
    "variant": "light",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-app-footer"
    }
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Footer without the brand band and with custom meta links",
  "args": {
    "accountName": "Operations",
    "copyright": "Copyright 2026 Operations.",
    "hideBrandBand": true,
    "sections": [
      {
        "heading": "Support",
        "links": [
          {
            "label": "Status",
            "href": "#status"
          },
          {
            "label": "Contact us",
            "href": "#contact-us"
          }
        ]
      }
    ],
    "variant": "default",
    "metaLinks": [
      {
        "label": "Privacy",
        "href": "#privacy"
      },
      {
        "label": "Terms",
        "href": "#terms"
      },
      {
        "label": "Accessibility",
        "href": "#accessibility"
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-app-footer"
    }
  }
}`,...o.parameters?.docs?.source}}}})))()}var ie=t({Sample1:()=>s,Sample2:()=>c,Sample3:()=>l,__namedExportsOrder:()=>oe,default:()=>ae}),ae,s,c,l,oe;function se(){return(se=e((()=>{n(),ae={render:r,title:`Components/Navigation/App header`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},accountName:{control:`text`,name:`accountName`,description:`The name of the account.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},hideBrandBand:{control:`boolean`,name:`hideBrandBand`,description:`Hides the brand band along the top edge.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},href:{control:`text`,name:`href`,description:`The address the link opens.`,table:{category:`Settings`,type:{summary:`string`}}},menuLabel:{control:`text`,name:`menuLabel`,description:'The accessible name of the menu. Without it, the text `menu` of the language of the page: "Menu" in English.',table:{category:`Settings`,type:{summary:`string`}}},menuOpen:{control:`boolean`,name:`menuOpen`,description:`Whether the navigation panel is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},serviceName:{control:`text`,name:`serviceName`,description:`The name of the service.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},variant:{control:`select`,options:[`default`,`light`],name:`variant`,description:`The look of the header: default or light.`,table:{category:`Settings`,type:{summary:`'default' | 'light'`},defaultValue:{summary:`"default"`}}},"cf-app-header slot actions":{name:`actions`,description:`Buttons for the user menu and help.`,control:!1,table:{category:`Slots`}},"cf-app-header slot logo":{name:`logo`,description:`An img with the logo, supplied by the consumer and used as supplied. Use the mark on a light surface and the lockup on a dark one.`,control:!1,table:{category:`Slots`}},"cf-app-header slot navigation":{name:`navigation`,description:'The main sections, normally a [`cf-primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs) with `variant="on-brand"`.',control:!1,table:{category:`Slots`}},"cf-app-header slot search":{name:`search`,description:`A search field.`,control:!1,table:{category:`Slots`}},"cf-app-header event cf-toggle":{name:`cf-toggle`,description:"When the navigation panel opens or closes. The detail holds `open`.",control:!1,table:{category:`Events`,type:{summary:`{ open: boolean; }`}}}},parameters:{docs:{description:{component:`The top of an application: the brand band, the account and service name, navigation, search, and actions. Below the wide range the navigation opens from a menu button as a full-width panel under the bar.

\`<cf-app-header>\``}},confection:{guidance:'## When to use\n\n- Place 1 app header at the top of every company application and every multi-page company service.\n- Use the default variant for customer-facing services and the `light` variant for internal tools that want less color.\n\n## When not to use\n\n- A page of an editorial or informational site with only a title and a few links: use [`page-header-block`](?path=/docs/components-page-page-header-block--docs).\n- The navigation links of one section: use [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs).\n- The identity statement at the foot of a page: use [`site-identifier`](?path=/docs/components-navigation-site-identifier--docs) through [`app-footer`](?path=/docs/components-navigation-app-footer--docs).\n- The title of a document: use [`document-title-block`](?path=/docs/examples-document-title-block--docs).\n\n## Content rules\n\n1. The service name names what the user does or uses, such as "Example Company Services". It is not the account name.\n2. The account name is the full legal name, such as "Example Company". No acronym alone.\n3. Use at most 6 navigation items. Name each with a noun in sentence case.\n4. Action buttons at narrow show an icon with an accessible name. Name the action, such as "Help".\n\n## Accessibility\n\n- 1.4.3 Contrast (minimum): [`color.text.on-brand`](?path=/story/tokens-colors--all) on [`color.background.brand`](?path=/story/tokens-colors--all) meets 4.5:1 in both modes.\n- 1.4.11 Non-text contrast: the on-brand focus ring meets 3:1 against the navy bar.\n- 2.1.1 Keyboard: Tab moves through the menu button, the home link, the navigation, the search field, and the actions, in that order. Enter activates the focused button or link, and Space activates the menu button. Escape closes the open navigation panel and returns focus to the menu button.\n- 2.4.7 Focus visible: all controls show a focus ring.\n- 2.5.8 Target size (minimum): the menu button is 44 px and each action is 40 px.\n- 4.1.2 Name, role, value: the menu button exposes its name and `aria-expanded`.\n- 1.4.10 Reflow: the header reflows to 320 CSS pixels with no two-dimensional scrolling.\n- ARIA pattern: Disclosure Navigation (WAI-ARIA Authoring Practices) for the menu button and panel. The header is a `header` element, and the navigation inside it is a `nav` landmark with its own name.\n\n## Related items\n\n- [`link`](?path=/docs/components-actions-link--docs) with `variant="skip"`: comes before the banner and the header. [`app-shell`](?path=/docs/components-screen-app-shell--docs) brings it.\n- [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs): fills the navigation slot, with `variant="on-brand"` on the navy bar.\n- [`side-navigation`](?path=/docs/components-navigation-side-navigation--docs): the navigation for one section, below the header.\n- [`app-footer`](?path=/docs/components-navigation-app-footer--docs): the matching bottom of the page.\n- [`divider`](?path=/docs/components-content-divider--docs), [`site-identifier`](?path=/docs/components-navigation-site-identifier--docs): parts the header and footer reuse.\n- [`button`](?path=/docs/components-actions-button--docs), [`text-input`](?path=/docs/components-inputs-text-input--docs): fill the actions and search slots.',components:{"cf-app-header":{attributes:{accountName:`account-name`,hideBrandBand:`hide-brand-band`,href:`href`,menuLabel:`menu-label`,menuOpen:`menu-open`,serviceName:`service-name`,variant:`variant`},defaults:{accountName:``,hideBrandBand:!1,menuOpen:!1,serviceName:``,variant:`default`}}},events:[`cf-toggle`]}}},s={name:`Header with its navigation`,args:{accountName:`Records team`,hideBrandBand:!1,menuOpen:!1,serviceName:`Records portal`,variant:`default`,href:`#home`,innerHTML:`<cf-primary-navigation
  slot="navigation"
  variant="on-brand"
  data-inner="navigation"
></cf-primary-navigation>`,innerSettings:{navigation:{items:[{href:`#home`,label:`Home`,current:!0},{label:`Projects`,children:[{href:`#active`,label:`Active projects`},{href:`#closed`,label:`Closed projects`}]},{href:`#reports`,label:`Reports`}]}}},parameters:{confection:{tag:`cf-app-header`}}},c={name:`Light header`,args:{accountName:`Storefront`,hideBrandBand:!1,menuOpen:!1,serviceName:`Storefront admin`,variant:`light`,href:`#home`,innerHTML:``},parameters:{confection:{tag:`cf-app-header`}}},l={name:`Narrow header with the menu open and no brand band`,args:{innerHTML:`<div style="max-inline-size: 26rem">
  <cf-app-header
    service-name="Operations console"
    hide-brand-band
    menu-label="Sections"
    menu-open
  >
    <cf-primary-navigation
      slot="navigation"
      variant="on-brand"
      data-inner="navigation"
    ></cf-primary-navigation>
  </cf-app-header>
</div>`,innerSettings:{navigation:{items:[{href:`#home`,label:`Home`,current:!0},{label:`Projects`,children:[{href:`#active`,label:`Active projects`},{href:`#closed`,label:`Closed projects`}]},{href:`#reports`,label:`Reports`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},oe=[`Sample1`,`Sample2`,`Sample3`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Header with its navigation",
  "args": {
    "accountName": "Records team",
    "hideBrandBand": false,
    "menuOpen": false,
    "serviceName": "Records portal",
    "variant": "default",
    "href": "#home",
    "innerHTML": "<cf-primary-navigation\\n  slot=\\"navigation\\"\\n  variant=\\"on-brand\\"\\n  data-inner=\\"navigation\\"\\n></cf-primary-navigation>",
    "innerSettings": {
      "navigation": {
        "items": [
          {
            "href": "#home",
            "label": "Home",
            "current": true
          },
          {
            "label": "Projects",
            "children": [
              {
                "href": "#active",
                "label": "Active projects"
              },
              {
                "href": "#closed",
                "label": "Closed projects"
              }
            ]
          },
          {
            "href": "#reports",
            "label": "Reports"
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-app-header"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Light header",
  "args": {
    "accountName": "Storefront",
    "hideBrandBand": false,
    "menuOpen": false,
    "serviceName": "Storefront admin",
    "variant": "light",
    "href": "#home",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-app-header"
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  "name": "Narrow header with the menu open and no brand band",
  "args": {
    "innerHTML": "<div style=\\"max-inline-size: 26rem\\">\\n  <cf-app-header\\n    service-name=\\"Operations console\\"\\n    hide-brand-band\\n    menu-label=\\"Sections\\"\\n    menu-open\\n  >\\n    <cf-primary-navigation\\n      slot=\\"navigation\\"\\n      variant=\\"on-brand\\"\\n      data-inner=\\"navigation\\"\\n    ></cf-primary-navigation>\\n  </cf-app-header>\\n</div>",
    "innerSettings": {
      "navigation": {
        "items": [
          {
            "href": "#home",
            "label": "Home",
            "current": true
          },
          {
            "label": "Projects",
            "children": [
              {
                "href": "#active",
                "label": "Active projects"
              },
              {
                "href": "#closed",
                "label": "Closed projects"
              }
            ]
          },
          {
            "href": "#reports",
            "label": "Reports"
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
}`,...l.parameters?.docs?.source}}}})))()}var ce=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>ue,default:()=>le}),le,u,d,f,ue;function de(){return(de=e((()=>{n(),le={render:r,title:`Components/Navigation/Back link`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},href:{control:`text`,name:`href`,description:`The address the link opens.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},parent:{control:`text`,name:`parent`,description:`The name of the parent page. The link text is "Back to" and this name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:'A back link returns to the parent page. The text is "Back to" and the `parent` attribute, so the link names where it goes.\n\n`<cf-back-link>`'}},confection:{guidance:`## When to use

- A page belongs to a parent page and the user needs a clear way up, such as a project page below a project list.
- A step of a [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs) or a detail page opened from a list, where the user may want to return without losing their place.

## When not to use

- The site has 3 or more levels and the user needs to see where they are: use [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs). A breadcrumb shows the back link by itself in the narrow range.
- The user moves forward and backward through a sequence of pages: use [\`previous-and-next-pager\`](?path=/docs/components-navigation-previous-and-next-pager--docs).
- The action discards work, such as "Cancel": use a [\`button\`](?path=/docs/components-actions-button--docs).
- The page has no parent, such as the home page: show nothing.

## Content rules

1. The text is "Back to" followed by the name of the parent page: "Back to Projects".
2. The name is the page title of the parent, shortened to a name. It is not "Back" alone, because the destination must be clear from the link text.
3. Use sentence case. A proper name keeps its capitals: "Back to Harbor Supply Company".
4. Do not end with a period.

## Accessibility

- 2.4.4 Link purpose (in context): the text names the destination.
- 1.4.1 Use of color: the link is underlined.
- 1.4.3 Contrast (minimum): the link text meets 4.5:1 on the canvas and on a card in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the surface.
- 2.5.8 Target size (minimum): the link is at least 40 px tall.
- 1.3.1 Info and relationships: the icon is decorative and has \`aria-hidden="true"\`.
- ARIA pattern: None.

## Related items

- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs): the full trail of parent pages. Its narrow range shows this link.
- [\`previous-and-next-pager\`](?path=/docs/components-navigation-previous-and-next-pager--docs): moves along a sequence of sibling pages.
- [\`link\`](?path=/docs/components-actions-link--docs): the back link is a link with an icon.
- [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs): a step above step 1 has no back link, and later steps have one.`,components:{"cf-back-link":{attributes:{href:`href`,parent:`parent`},defaults:{href:`#`,parent:``}}},events:[]}}},u={name:`Back to the parent page`,args:{href:`#projects`,parent:`Projects`,innerHTML:``},parameters:{confection:{tag:`cf-back-link`}}},d={name:`Back to a report list`,args:{href:`#reports`,parent:`All reports`,innerHTML:``},parameters:{confection:{tag:`cf-back-link`}}},f={name:`Back to the account settings`,args:{href:`#account`,parent:`Account settings`,innerHTML:``},parameters:{confection:{tag:`cf-back-link`}}},ue=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "Back to the parent page",
  "args": {
    "href": "#projects",
    "parent": "Projects",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-back-link"
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "Back to a report list",
  "args": {
    "href": "#reports",
    "parent": "All reports",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-back-link"
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Back to the account settings",
  "args": {
    "href": "#account",
    "parent": "Account settings",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-back-link"
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}var et=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>nt,default:()=>tt}),tt,p,m,h,nt;function rt(){return(rt=e((()=>{n(),tt={render:r,title:`Components/Navigation/Bottom navigation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The sections to show, as a list.`,table:{category:`Settings`,type:{summary:`BottomNavigationItem[]`,detail:`export interface BottomNavigationItem {
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
  readonly current?: boolean;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the navigation. Without it, the text `main` of the language of the page: "Main" in English.',table:{category:`Settings`,type:{summary:`string`}}}},parameters:{docs:{description:{component:"Links to the 3 to 5 main sections of an application on a phone, each with an icon and a name. The bar stays at the bottom edge of the window while the page scrolls, and it takes its own room at the end of the page, so it never hides the last lines. Place it last in the page. Each item is `{ label, href, icon, current }`.\n\n`<cf-bottom-navigation>`"}},confection:{guidance:`## When to use

- An application that people use on a phone has 3 to 5 main sections, and people move between them often.

## When not to use

- The window is wide: show [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs) or [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs) there, and hide this bar. A page shows one of them at a time.
- There are more than 5 sections: use [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs), which folds into a menu.
- The entries do something on the page, such as save or share: use [\`button-group\`](?path=/docs/components-actions-button-group--docs).
- It is a public website that people visit once: the links in [\`app-header\`](?path=/docs/components-navigation-app-header--docs) are enough.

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

## Related items

- [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs): the main sections in a wide window.
- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): the pages of one section.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): views of the same page.
- [\`button-group\`](?path=/docs/components-actions-button-group--docs): actions on the page.`,components:{"cf-bottom-navigation":{attributes:{label:`label`},defaults:{items:[]}}},events:[]}}},p={name:`Five sections`,args:{items:[{label:`Home`,href:`#home`,icon:`home`},{label:`Projects`,href:`#projects`,icon:`folder`,current:!0},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Team`,href:`#team`,icon:`users`},{label:`Settings`,href:`#settings`,icon:`settings`}],innerHTML:``},parameters:{confection:{tag:`cf-bottom-navigation`}}},m={name:`Three sections, named`,args:{items:[{label:`Open`,href:`#open`,icon:`folder-open`,current:!0},{label:`Receipts`,href:`#receipts`,icon:`receipt`},{label:`History`,href:`#history`,icon:`history`}],label:`Orders`,innerHTML:``},parameters:{confection:{tag:`cf-bottom-navigation`}}},h={name:`Long names`,args:{items:[{label:`Home`,href:`#home`,icon:`home`,current:!0},{label:`Open requests`,href:`#requests`,icon:`document`},{label:`Payments`,href:`#payments`,icon:`receipt`},{label:`Account settings`,href:`#account`,icon:`settings`}],innerHTML:``},parameters:{confection:{tag:`cf-bottom-navigation`}}},nt=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}})))()}var it=t({Sample1:()=>g,Sample2:()=>_,Sample3:()=>v,__namedExportsOrder:()=>ot,default:()=>at}),at,g,_,v,ot;function st(){return(st=e((()=>{n(),at={render:r,title:`Components/Navigation/Breadcrumb`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The accessible name of the breadcrumb, read by a screen reader. Without it, the text `breadcrumb` of the language of the page: "Breadcrumb" in English.',table:{category:`Settings`,type:{summary:`string`}}},trail:{control:`object`,name:`trail`,description:`Set this array of { text, href } instead of the child tags. The last entry has no href.`,table:{category:`Settings`,type:{summary:`BreadcrumbLevel[]`,detail:`export interface BreadcrumbLevel {
  readonly text: string;
  readonly href?: string;
}`},defaultValue:{summary:`[]`}}},"cf-breadcrumb slot ":{name:`default`,description:"The levels of the trail, as `cf-breadcrumb-item` tags, in order.",control:!1,table:{category:`Slots`}},"cf-breadcrumb-item href":{control:!1,name:`href`,description:`The address the link opens.`,table:{category:`Settings of cf-breadcrumb-item`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-breadcrumb-item slot ":{name:`default`,description:`The text of the level.`,control:!1,table:{category:`Slots of cf-breadcrumb-item`}}},parameters:{docs:{description:{component:"A breadcrumb is a trail of links from the home page to the current page. Each level is a `cf-breadcrumb-item` between the tags. The last item has no `href`: it is the current page. A narrow container shows one link back to the parent page instead of the trail.\n\n`<cf-breadcrumb>` `<cf-breadcrumb-item>`"}},confection:{guidance:`## When to use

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

## Related items

- [\`link\`](?path=/docs/components-actions-link--docs): the back link and the trail links are links.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): peers on one level.
- [\`pagination\`](?path=/docs/components-navigation-pagination--docs): moves between pages of results.
- [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs): the breadcrumb sits below it, above the page title.`,components:{"cf-breadcrumb":{attributes:{label:`label`},defaults:{trail:[]}},"cf-breadcrumb-item":{attributes:{href:`href`},defaults:{href:``}}},events:[]}}},g={name:`Trail as a setting`,args:{trail:[{text:`Home`,href:`#home`},{text:`Projects`,href:`#projects`},{text:`Storefront`,href:`#storefront`},{text:`Budget`}],innerHTML:``},parameters:{confection:{tag:`cf-breadcrumb`}}},_={name:`Trail as items, with a label`,args:{trail:[],label:`You are here`,innerHTML:`<cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item>
<cf-breadcrumb-item href="#reports">Reports</cf-breadcrumb-item>
<cf-breadcrumb-item>Quarterly summary</cf-breadcrumb-item>`},parameters:{confection:{tag:`cf-breadcrumb`}}},v={name:`Short trail`,args:{trail:[{text:`Dashboard`,href:`#dashboard`},{text:`Settings`}],innerHTML:``},parameters:{confection:{tag:`cf-breadcrumb`}}},ot=[`Sample1`,`Sample2`,`Sample3`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}}})))()}var ct=t({Sample1:()=>y,Sample2:()=>b,Sample3:()=>x,__namedExportsOrder:()=>ut,default:()=>lt}),lt,y,b,x,ut;function dt(){return(dt=e((()=>{n(),lt={render:r,title:`Components/Navigation/Command palette`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},commands:{control:`object`,name:`commands`,description:`The commands to find, as a list.`,table:{category:`Settings`,type:{summary:`PaletteCommand[]`,detail:`export interface PaletteCommand {
  label: string;
  value?: string;
  group?: string;
  icon?: IconName;
  description?: string;
  /** Other words people may type to find the command. They are not shown. */
  keywords?: string;
  href?: string;
}`},defaultValue:{summary:`[]`}}},hotkey:{control:`text`,name:`hotkey`,description:"A letter that opens and closes the palette together with Ctrl, or Command on a Mac: `k`. Empty means the page opens it.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:'The accessible name of the window and of its field. Without it, the text `commands` of the language of the page: "Commands" in English.',table:{category:`Settings`,type:{summary:`string`}}},noResultsText:{control:`text`,name:`noResultsText`,description:'The text shown when no command matches. Without it, the text `noCommands` of the language of the page: "No commands found. Try another word." in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the palette is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{control:`text`,name:`placeholder`,description:'Example text shown while the field is empty. Without it, the text `searchCommands` of the language of the page: "Search commands" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-command-palette event cf-close":{name:`cf-close`,description:"The palette has closed. `detail.reason` is `select`, `escape`, `close-button`, `backdrop`, `hotkey`, or `method`.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-command-palette event cf-select":{name:`cf-select`,description:"The user chose a command. Cancelable. `detail.value` is its `value`, or its `label` when it has no value. Unless canceled, the page goes to its `href`.",control:!1,table:{category:`Events`,type:{summary:`{ value: string; }`}}},"cf-command-palette method close":{name:`close`,description:`Closes the palette.`,control:!1,table:{category:`Methods`,type:{summary:`close() => Promise<void>`}}},"cf-command-palette method show":{name:`show`,description:`Opens the palette.`,control:!1,table:{category:`Methods`,type:{summary:`show() => Promise<void>`}}}},parameters:{docs:{description:{component:"A window that finds a command or a page by a few typed letters and runs it, without leaving the keyboard. Follows the Combobox pattern of the WAI-ARIA Authoring Practices. Each command is `{ label, value, group, icon, description, keywords, href }`.\n\n`<cf-command-palette>`"}},confection:{guidance:`## When to use

- An application has more commands and pages than its menus show at once, and people use it every day.
- People who know the name of a command want to run it without taking their hands off the keyboard.

## When not to use

- People look for content, such as a document or a customer: use [\`global-search\`](?path=/docs/components-navigation-global-search--docs).
- The commands fit in a few menus: use [\`menubar\`](?path=/docs/components-navigation-menubar--docs) or [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).
- It would be the only way to reach a command. Every command also has a place on a page or in a menu.

## Content rules

1. Show a button that opens the palette, with the hotkey in its label: "Search commands (Ctrl+K)". Nobody finds a hotkey that is not written down.
2. Name a command with a verb and a thing: "New invoice". Name a page with the word its heading has: "Invoices".
3. Use 2 to 5 groups, named for what the commands do: "Create", "Go to". Put the group people use most first.
4. Put other words for the same command in \`keywords\`: "add bill" for "New invoice".
5. Add a \`description\` only where two commands could be mixed up. It is one short phrase.
6. Give every command an icon, or none of them, so the names stay in one line.
7. A command that deletes something opens a [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs).

## Accessibility

- 1.4.10 Reflow: in a narrow window the palette fills the screen.
- 2.1.1 Keyboard: typing filters the commands, Up and Down move through them, Enter runs the active one, and Escape closes the palette.
- 2.1.2 No keyboard trap: Tab moves between the field and the close button, and Escape or the close button leaves the palette.
- 2.1.4 Character key shortcuts: the hotkey always needs Ctrl or Command.
- 2.4.3 Focus order: focus moves into the field when the palette opens and returns to where it was when the palette closes.
- 2.4.7 Focus visible: the line under the field takes the focus color, and the active command has a bar at its edge and a background.
- 4.1.2 Name, role, value: the field has \`role="combobox"\` and names the active command with \`aria-activedescendant\`. The commands are options of a listbox.
- 4.1.3 Status messages: the number of commands found is announced.
- ARIA pattern: Combobox and Dialog (Modal) (WAI-ARIA Authoring Practices).

## Related items

- [\`global-search\`](?path=/docs/components-navigation-global-search--docs): finds content, from the page header.
- [\`menubar\`](?path=/docs/components-navigation-menubar--docs): the same commands, in menus that stay on the screen.
- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs): a window with other content.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a command that cannot be undone.`,components:{"cf-command-palette":{attributes:{hotkey:`hotkey`,label:`label`,noResultsText:`no-results-text`,open:`open`,placeholder:`placeholder`},defaults:{commands:[],hotkey:``,open:!1}}},events:[`cf-close`,`cf-select`]}}},y={name:`Commands and pages of a project application`,args:{commands:[{label:`New project`,value:`new-project`,group:`Create`,icon:`plus`,keywords:`add start`},{label:`New invoice`,value:`new-invoice`,group:`Create`,icon:`plus`,keywords:`add bill`},{label:`Projects`,group:`Go to`,icon:`folder`,href:`#projects`,description:`All open and closed projects`},{label:`Invoices`,group:`Go to`,icon:`receipt`,href:`#invoices`,description:`Sent, paid, and overdue`},{label:`Download this page`,value:`download`,group:`This page`,icon:`download`,keywords:`export save`}],hotkey:`k`,open:!0,innerHTML:``},parameters:{confection:{tag:`cf-command-palette`}}},b={name:`One list without groups`,args:{commands:[{label:`Income by month`,value:`income`},{label:`Open invoices`,value:`invoices`}],hotkey:``,open:!0,label:`Reports`,placeholder:`Search reports`,innerHTML:``},parameters:{confection:{tag:`cf-command-palette`}}},x={name:`No commands`,args:{commands:[],hotkey:``,open:!0,noResultsText:`No commands on this page.`,innerHTML:``},parameters:{confection:{tag:`cf-command-palette`}}},ut=[`Sample1`,`Sample2`,`Sample3`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Commands and pages of a project application",
  "args": {
    "commands": [
      {
        "label": "New project",
        "value": "new-project",
        "group": "Create",
        "icon": "plus",
        "keywords": "add start"
      },
      {
        "label": "New invoice",
        "value": "new-invoice",
        "group": "Create",
        "icon": "plus",
        "keywords": "add bill"
      },
      {
        "label": "Projects",
        "group": "Go to",
        "icon": "folder",
        "href": "#projects",
        "description": "All open and closed projects"
      },
      {
        "label": "Invoices",
        "group": "Go to",
        "icon": "receipt",
        "href": "#invoices",
        "description": "Sent, paid, and overdue"
      },
      {
        "label": "Download this page",
        "value": "download",
        "group": "This page",
        "icon": "download",
        "keywords": "export save"
      }
    ],
    "hotkey": "k",
    "open": true,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-command-palette"
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "One list without groups",
  "args": {
    "commands": [
      {
        "label": "Income by month",
        "value": "income"
      },
      {
        "label": "Open invoices",
        "value": "invoices"
      }
    ],
    "hotkey": "",
    "open": true,
    "label": "Reports",
    "placeholder": "Search reports",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-command-palette"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "No commands",
  "args": {
    "commands": [],
    "hotkey": "",
    "open": true,
    "noResultsText": "No commands on this page.",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-command-palette"
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}var en=t({Sample1:()=>S,Sample2:()=>C,Sample3:()=>w,__namedExportsOrder:()=>nn,default:()=>tn}),tn,S,C,w,nn;function rn(){return(rn=e((()=>{n(),tn={render:r,title:`Components/Navigation/Context menu`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`DropdownMenuItem[]`,detail:`export interface DropdownMenuItem extends DropdownMenuEntry {
  items?: DropdownMenuEntry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the menu. Without it, the text `actions` of the language of the page: "Actions" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-context-menu slot ":{name:`default`,description:`The content whose rows or items open the menu.`,control:!1,table:{category:`Slots`}},"cf-context-menu event cf-context-open":{name:`cf-context-open`,description:"Before the menu opens. Cancelable. `detail.context` is the `data-context` value of the target.",control:!1,table:{category:`Events`,type:{summary:`{ context: string; }`}}},"cf-context-menu event cf-select":{name:`cf-select`,description:"The user chose an item. `detail.value` is the item's value and `detail.context` is the context.",control:!1,table:{category:`Events`,type:{summary:`MenuChoice & { context: string; }`}}}},parameters:{docs:{description:{component:"A menu of actions that opens on a row or item by right click, Shift+F10, or the Menu key. It is a shortcut: every action must also be available from a visible control. Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens a submenu. Mark the rows or items that open the menu with a `data-context` attribute: its value comes back in `detail.context`. `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.\n\n`<cf-context-menu>`"}},confection:{guidance:`## When to use

- Expert users work in dense lists, such as a table of service projects, and want actions at the place they are working.
- The same actions are also available in another visible control, such as a row actions button.

## When not to use

- The actions are the only way to reach a function: a context menu is a shortcut and is never the only path. Add a visible control, such as [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) on the row.
- The user is on a touch device with no right click: provide the visible control.
- The menu is for the whole page: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) or [\`menu-button\`](?path=/docs/components-navigation-menu-button--docs).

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

## Related items

- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): the visible control with the same actions.
- [\`menu-button\`](?path=/docs/components-navigation-menu-button--docs): a menu opened by a button.
- [\`data-table\`](?path=/docs/components-data-display-data-table--docs): rows that open a context menu.
- [\`confirmation-dialog\`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a destructive item.`,components:{"cf-context-menu":{attributes:{label:`label`,open:`open`},defaults:{items:[],open:!1}}},events:[`cf-context-open`,`cf-select`]}}},S={name:`Menu with five actions, opens by right click`,args:{items:[{label:`Open`,value:`open`,icon:`folder-open`},{label:`Rename`,value:`rename`,icon:`edit`,shortcut:`F2`},{label:`Copy link`,value:`copy`,icon:`link`,divider:!0},{label:`Archive`,value:`archive`,icon:`archive`,disabled:!0},{label:`Delete`,value:`delete`,icon:`trash`,warning:!0}],open:!1,label:`File actions`,innerHTML:`<p data-context="file-1">
  Right click this row to open the menu: budget-2026.csv
</p>`},parameters:{confection:{tag:`cf-context-menu`}}},C={name:`Menu with a short list, opens by right click`,args:{items:[{label:`Open`,value:`open`,icon:`folder-open`},{label:`Rename`,value:`rename`,icon:`edit`,shortcut:`F2`}],open:!1,innerHTML:`<p data-context="note-1">
  Right click this row to open the menu: Meeting notes
</p>`},parameters:{confection:{tag:`cf-context-menu`}}},w={name:`Menu on an invoice row, opens by right click`,args:{items:[{label:`Open`,value:`open`,icon:`folder-open`},{label:`Rename`,value:`rename`,icon:`edit`,shortcut:`F2`},{label:`Copy link`,value:`copy`,icon:`link`,divider:!0},{label:`Archive`,value:`archive`,icon:`archive`,disabled:!0},{label:`Delete`,value:`delete`,icon:`trash`,warning:!0},{label:`Paid`,value:`paid`,type:`checkbox`,checked:!0,heading:`Status`,divider:!0}],open:!1,label:`Row actions`,innerHTML:`<p data-context="row-1">Right click this row to open the menu: Invoice 1001</p>`},parameters:{confection:{tag:`cf-context-menu`}}},nn=[`Sample1`,`Sample2`,`Sample3`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}})))()}var an=t({Sample1:()=>T,Sample2:()=>E,Sample3:()=>D,__namedExportsOrder:()=>sn,default:()=>on}),on,T,E,D,sn;function cn(){return(cn=e((()=>{n(),on={render:r,title:`Components/Navigation/Dropdown menu`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`start`,`end`],name:`align`,description:`The edge of the trigger that the menu lines up with: start or end.`,table:{category:`Settings`,type:{summary:`MenuAlign`,detail:`export type MenuAlign = 'start' | 'end';`},defaultValue:{summary:`"start"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Turns the menu off: it cannot be used and the keyboard skips it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},iconOnly:{control:`boolean`,name:`iconOnly`,description:`Shows an icon in place of the label. The label stays as the accessible name.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`DropdownMenuItem[]`,detail:`export interface DropdownMenuItem extends DropdownMenuEntry {
  items?: DropdownMenuEntry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The text of the button that opens the menu. Without it, the text `actions` of the language of the page: "Actions" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the button that opens the menu: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`],name:`variant`,description:`The look of the button that opens the menu: primary, secondary, or tertiary.`,table:{category:`Settings`,type:{summary:`MenuButtonVariant`,detail:`export type MenuButtonVariant = 'primary' | 'secondary' | 'tertiary';`},defaultValue:{summary:`"secondary"`}}},"cf-dropdown-menu event cf-select":{name:`cf-select`,description:"When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. `detail.checked` says whether an item with a `type` is now checked.",control:!1,table:{category:`Events`,type:{summary:`MenuChoice`}}}},parameters:{docs:{description:{component:"A button that opens a list of actions. Follows the Menu Button pattern of the WAI-ARIA Authoring Practices. Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens a submenu. `divider: true` draws a line above the item. `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.\n\n`<cf-dropdown-menu>`"}},confection:{guidance:'## When to use\n\n- A page, card, or table row has 3 or more related actions and only room for one control, such as "View details", "Export", and "Delete project" on a table row.\n- A secondary action set belongs next to a primary action, such as "More actions" next to "Save".\n\n## When not to use\n\n- There is 1 action, or 2 actions that fit on the screen: use [`button`](?path=/docs/components-actions-button--docs) or [`button-group`](?path=/docs/components-actions-button-group--docs).\n- The user chooses a value for a form field: use [`select`](?path=/docs/components-inputs-select--docs).\n- The items go to other pages as site navigation: use navigation links or [`tabs`](?path=/docs/components-navigation-tabs--docs).\n- The list is long, needs search, or holds more than 10 items: use a [`combobox`](?path=/docs/components-inputs-combobox--docs) or a dedicated page.\n- The content is not a list of actions, such as a form or a description: use [`popover`](?path=/docs/components-overlays-popover--docs).\n\n## Content rules\n\n1. The trigger label names the group: "Actions", "More actions", "Export". An icon-only trigger has an accessible name that names the object: "Actions for storefront-prod".\n2. Each item starts with a verb and names the result: "View details", "Export CSV", "Delete project".\n3. Use sentence case and no final period. Keep the label to 1 to 4 words.\n4. Put the most used items first and destructive items last, below a divider.\n5. Use at most 7 items. Use an icon on every item or on none.\n6. A destructive item opens a [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs). The menu does not delete on its own.\n7. Give each group of more than 2 items a short heading: "Columns", "Order". Keep items that a person checks in a group of their own.\n8. Use `type: \'checkbox\'` for settings that go on and off, and `type: \'radio\'` for one choice out of a few. Name the setting, not the action: "Show totals".\n9. Use a submenu for choices of one kind, such as file formats, with at most 7 items. Name it so that the item and the choice read together: "Export as", then "PDF". A menu with a submenu does not scroll, so keep it to 10 items.\n10. Show a `shortcut` only when the page listens for those keys. The menu shows the text and does nothing with the keys.\n\n## Accessibility\n\n- 1.4.1 Use of color: a warning item has a label that names the destructive result, and sits below a divider.\n- 1.4.3 Contrast (minimum): item text meets 4.5:1 on [`color.background.surface-raised`](?path=/story/tokens-colors--all) in every state, in both modes.\n- 1.4.13 Content on hover or focus: the menu opens on activation only, stays open until dismissed, and Escape closes it.\n- 2.1.1 Keyboard: every action works from the keyboard. Right opens a submenu, and Left or Escape closes it.\n- 2.4.3 Focus order: focus moves into the menu on open and returns to the trigger on Escape and on choosing an item.\n- 2.4.7 Focus visible: the focus ring sits inside the item and meets 3:1.\n- 2.5.8 Target size (minimum): the trigger and every item are at least 40 px tall.\n- 4.1.2 Name, role, value: the trigger sets `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`. The menu has `role="menu"` and is named by the trigger. Items have `role="menuitem"`, or `menuitemcheckbox` or `menuitemradio` with `aria-checked`. A heading names its group. A disabled item sets `aria-disabled`.\n- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).\n\n## Related items\n\n- [`button`](?path=/docs/components-actions-button--docs): the trigger is a button.\n- [`button-group`](?path=/docs/components-actions-button-group--docs): related actions that stay visible.\n- [`combo-button`](?path=/docs/components-actions-combo-button--docs): one action with other ways to do it in a menu.\n- [`select`](?path=/docs/components-inputs-select--docs): the user chooses a value for a field.\n- [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a destructive item.\n- [`table`](?path=/docs/components-data-display-table--docs): row actions sit in the last column of a table.',components:{"cf-dropdown-menu":{attributes:{align:`align`,disabled:`disabled`,iconOnly:`icon-only`,label:`label`,open:`open`,size:`size`,variant:`variant`},defaults:{align:`start`,disabled:!1,iconOnly:!1,items:[],open:!1,size:`md`,variant:`secondary`}}},events:[`cf-select`]}}},T={name:`Secondary menu, open`,args:{align:`start`,disabled:!1,iconOnly:!1,items:[{label:`Edit`,value:`edit`,icon:`edit`},{label:`Duplicate`,value:`duplicate`,icon:`copy`},{label:`Share`,value:`share`,icon:`link`,disabled:!0},{label:`Export as`,icon:`download`,items:[{label:`PDF`,value:`pdf`},{label:`Word`,value:`word`}]},{label:`Delete`,value:`delete`,icon:`trash`,warning:!0,divider:!0}],open:!0,size:`md`,variant:`secondary`,label:`Actions`,innerHTML:``},parameters:{confection:{tag:`cf-dropdown-menu`}}},E={name:`Primary large menu of choices aligned to the end, open`,args:{align:`end`,disabled:!1,iconOnly:!1,items:[{label:`Show totals`,value:`totals`,type:`checkbox`,checked:!0,shortcut:`Alt+T`,heading:`Columns`},{label:`Show notes`,value:`notes`,type:`checkbox`},{label:`Newest first`,value:`newest`,type:`radio`,checked:!0,heading:`Order`,divider:!0},{label:`Oldest first`,value:`oldest`,type:`radio`}],open:!0,size:`lg`,variant:`primary`,label:`View`,innerHTML:``},parameters:{confection:{tag:`cf-dropdown-menu`}}},D={name:`Small icon only menu that is not available`,args:{align:`start`,disabled:!0,iconOnly:!0,items:[{label:`Edit`,value:`edit`,icon:`edit`},{label:`Duplicate`,value:`duplicate`,icon:`copy`},{label:`Share`,value:`share`,icon:`link`,disabled:!0},{label:`Export as`,icon:`download`,items:[{label:`PDF`,value:`pdf`},{label:`Word`,value:`word`}]},{label:`Delete`,value:`delete`,icon:`trash`,warning:!0,divider:!0}],open:!1,size:`sm`,variant:`secondary`,label:`More options`,innerHTML:``},parameters:{confection:{tag:`cf-dropdown-menu`}}},sn=[`Sample1`,`Sample2`,`Sample3`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "Secondary menu, open",
  "args": {
    "align": "start",
    "disabled": false,
    "iconOnly": false,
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
        "items": [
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "Primary large menu of choices aligned to the end, open",
  "args": {
    "align": "end",
    "disabled": false,
    "iconOnly": false,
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
    "size": "lg",
    "variant": "primary",
    "label": "View",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-dropdown-menu"
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Small icon only menu that is not available",
  "args": {
    "align": "start",
    "disabled": true,
    "iconOnly": true,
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
        "items": [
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
    "open": false,
    "size": "sm",
    "variant": "secondary",
    "label": "More options",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-dropdown-menu"
    }
  }
}`,...D.parameters?.docs?.source}}}})))()}var ln=t({Sample1:()=>O,Sample2:()=>k,Sample3:()=>A,__namedExportsOrder:()=>dn,default:()=>un}),un,O,k,A,dn;function er(){return(er=e((()=>{n(),un={render:r,title:`Components/Navigation/Exit this page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},hint:{control:`text`,name:`hint`,description:'The hint under the label. Without it, the text `exitPageHint` of the language of the page: "Press Shift 3 times" in English.',table:{category:`Settings`,type:{summary:`string`}}},href:{control:`text`,name:`href`,description:`The address of the neutral site that replaces the page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"https://www.google.com"`}}},label:{control:`text`,name:`label`,description:'The text of the control. Without it, the text `exitPage` of the language of the page: "Exit this page" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-exit-this-page event cf-exit":{name:`cf-exit`,description:"Before the page is replaced. Cancelable. `detail.reason` is `click`, `keyboard`, or `method`.",control:!1,table:{category:`Events`,type:{summary:`{ reason: string; }`}}},"cf-exit-this-page method exit":{name:`exit`,description:`Fires the cancelable cf-exit event, then replaces the page. Returns false when a listener canceled the exit.`,control:!1,table:{category:`Methods`,type:{summary:`exit(reason?: string) => Promise<boolean>`}}}},parameters:{docs:{description:{component:`A control fixed to the top of the viewport that leaves the site at once. A click, Enter, or 3 presses of Shift within 1 second replace the page with the neutral site, so Back does not return to it. It does not clear the browser history. See the spec for what else a service must do.

\`<cf-exit-this-page>\``}},confection:{guidance:`## When to use

Use it on every page of a service where a visitor could be harmed if someone saw the page on their screen:

- Domestic violence and abuse services.
- Child welfare and child abuse reporting.
- Victim services and victim compensation.
- Sexual assault resources.
- Any service where a visitor tells a person who controls their device or home what they browse.

The service owner decides. When there is doubt, include it. The component is required on these services, on every page of the service, including the confirmation and error pages.

## When not to use

- A page whose content would not harm the visitor if seen, such as a price list or a plan renewal form.
- As a replacement for a Cancel or Back link. Exit this page leaves the site. It does not go back one step.
- On a page that has unsaved input that matters more than the risk, unless the service owner has decided that safety comes first. The control does not ask for confirmation.

## Content rules

1. The label is "Exit this page". Do not rename it.
2. The hint is "Press Shift 3 times". Do not rename it.
3. Set \`href\` to a neutral page that a visitor can explain, with no link to the service.
4. Put the component on every page of the service, in the same place.
5. Write the history note in plain language, with numbered steps for each browser.

## Accessibility

- 2.1.1 Keyboard: the link works with Tab and Enter, and the Shift shortcut works from anywhere on the page.
- 2.1.4 Character key shortcuts: the shortcut uses a modifier key pressed 3 times, and any other key resets it. The hint names the shortcut on screen.
- 4.1.3 Status messages: "Shift", "Shift, Shift", and "Exiting" are announced through a polite status region.
- 2.4.7 Focus visible: the focus ring is inside the bar edge so it is not clipped at the top of the viewport.
- 1.4.3 Contrast (minimum): the label and hint meet 4.5:1 on the primary action surface in both modes.
- 2.5.8 Target size (minimum): the link is at least 44 px tall.
- 2.4.1 Bypass blocks: place the component right after the skip link, so the skip link stays the first Tab stop.

## Related items

- [\`link\`](?path=/docs/components-actions-link--docs) with \`variant="skip"\`: the first link for keyboard users.
- [\`print-this-page\`](?path=/docs/components-actions-print-this-page--docs): another control for content pages.
- [\`alert-banner\`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.
- [\`link\`](?path=/docs/components-actions-link--docs): a plain link.`,components:{"cf-exit-this-page":{attributes:{hint:`hint`,href:`href`,label:`label`},defaults:{href:`https://www.google.com`}}},events:[`cf-exit`]}}},O={name:`Default bar`,args:{href:`#safe-page`,innerHTML:``},parameters:{confection:{tag:`cf-exit-this-page`}}},k={name:`Custom label and hint`,args:{href:`#safe-page`,label:`Leave now`,hint:`Press Shift 3 times to leave`,innerHTML:``},parameters:{confection:{tag:`cf-exit-this-page`}}},A={name:`Bar above page content`,args:{innerHTML:`<cf-exit-this-page href="#safe-page"></cf-exit-this-page>
<div class="cf-container cf-stack">
  <p class="cf-eyebrow-label">Support team</p>
  <h1 class="cf-page-title">Get help in private</h1>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dn=[`Sample1`,`Sample2`,`Sample3`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Default bar",
  "args": {
    "href": "#safe-page",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-exit-this-page"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Custom label and hint",
  "args": {
    "href": "#safe-page",
    "label": "Leave now",
    "hint": "Press Shift 3 times to leave",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-exit-this-page"
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  "name": "Bar above page content",
  "args": {
    "innerHTML": "<cf-exit-this-page href=\\"#safe-page\\"></cf-exit-this-page>\\n<div class=\\"cf-container cf-stack\\">\\n  <p class=\\"cf-eyebrow-label\\">Support team</p>\\n  <h1 class=\\"cf-page-title\\">Get help in private</h1>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...A.parameters?.docs?.source}}}})))()}var tr=t({Sample1:()=>j,Sample2:()=>M,Sample3:()=>N,__namedExportsOrder:()=>rr,default:()=>nr}),nr,j,M,N,rr;function ir(){return(ir=e((()=>{n(),nr={render:r,title:`Components/Navigation/Global search`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},action:{control:`text`,name:`action`,description:`The address of the results page. The search is sent to it.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},disabled:{control:`boolean`,name:`disabled`,description:`Turns the field off.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},filter:{control:`boolean`,name:`filter`,description:`Narrows the suggestions by the typed text. Off means the application sets the suggestions.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`true`}}},label:{control:`text`,name:`label`,description:`The accessible name of the item, read by a screen reader.`,table:{category:`Settings`,type:{summary:`string`}}},minChars:{control:`number`,name:`minChars`,description:`How many characters must be typed before suggestions show.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`2`}}},name:{control:`text`,name:`name`,description:`The name the value is sent under with a form.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"q"`}}},open:{control:`boolean`,name:`open`,description:`Whether the list of suggestions is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},placeholder:{control:`text`,name:`placeholder`,description:'Example text shown while the field is empty. Without it, the text `searchPlaceholder` of the language of the page: "Projects, budgets" in English.',table:{category:`Settings`,type:{summary:`string`}}},showLabel:{control:`boolean`,name:`showLabel`,description:`Shows the label above the field.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},suggestions:{control:`object`,name:`suggestions`,description:`Suggestions to show, as a list.`,table:{category:`Settings`,type:{summary:`SearchSuggestion[]`,detail:`export interface SearchSuggestion {
  label: string;
  type?: string;
  href?: string;
  description?: string;
}`},defaultValue:{summary:`[]`}}},value:{control:`text`,name:`value`,description:`The text typed in the field.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-global-search event cf-search":{name:`cf-search`,description:"The user sent the query. Cancelable. `detail.query` is the text. Unless canceled, the page goes to `action` with the query.",control:!1,table:{category:`Events`,type:{summary:`{ query: string; }`}}},"cf-global-search event cf-search-input":{name:`cf-search-input`,description:"The query changed. `detail.query` is the text.",control:!1,table:{category:`Events`,type:{summary:`{ query: string; }`}}},"cf-global-search event cf-search-select":{name:`cf-search-select`,description:"The user chose a suggestion. Cancelable. `detail` is `{ label, type, href }`. Unless canceled, the page goes to `href`.",control:!1,table:{category:`Events`,type:{summary:`{ label: string; type: string; href: string; }`}}}},parameters:{docs:{description:{component:"The search field of the app header. It suggests results grouped by type and sends the full query to a results page. It follows the Combobox with Listbox Popup pattern of the WAI-ARIA Authoring Practices. `suggestions` is an array of `{ label, type, href, description }`.\n\n`<cf-global-search>`"}},confection:{guidance:`## When to use

- An application or site has more than about 30 pages or records of several types, such as projects, budgets, and guides, and people look for something by name.
- The search must work from every page, so it sits in the app header.

## When not to use

- The user filters the rows of one table or list: use the search field of [\`filtering-and-search\`](?path=/docs/components-inputs-filtering-and-search--docs).
- The user chooses 1 value for a form field from a long list: use a combobox in [\`form-field\`](?path=/docs/components-inputs-form-field--docs).
- A small site with a few pages: use navigation.
- The search form is the main content of a page, such as a search page: use [\`text-input\`](?path=/docs/components-inputs-text-input--docs) with a [\`button\`](?path=/docs/components-actions-button--docs) on a [\`search-results-page\`](?path=/docs/components-page-search-results-page--docs).

## Content rules

1. The label names the scope: "Search Example Company Services".
2. The placeholder gives an example, not an instruction: "Projects, budgets".
3. A group heading is a plural noun: "Projects", "Budgets", "Guides".
4. A title is the name of the result. The detail line names where it is: "Harbor Supply Company, Production".
5. The last option reads "See all results for" followed by the query in quotes.
6. The empty message is "No suggestions. Press Enter to search all results."

## Accessibility

- 1.3.1 Info and relationships: the form is a \`search\` landmark. The groups are named by their headings.
- 1.4.1 Use of color: the active option has a bar as well as a tint.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: every action works from the keyboard.
- 2.4.7 Focus visible: focus stays in the input and the active option is visible.
- 2.5.8 Target size (minimum): the field, the button, and every option are at least 40 px tall.
- 3.3.2 Labels or instructions: the field has a label.
- 4.1.2 Name, role, value: the input has \`role="combobox"\`, \`aria-expanded\`, \`aria-controls\`, \`aria-autocomplete="list"\`, and \`aria-activedescendant\`. The popup is a \`listbox\` with \`option\` children in \`group\` elements.
- 4.1.3 Status messages: the live region announces the number of suggestions without moving focus.
- ARIA pattern: Combobox with Listbox Popup (WAI-ARIA Authoring Practices).

## Related items

- [\`app-header\`](?path=/docs/components-navigation-app-header--docs): the header that holds it.
- [\`search-results-page\`](?path=/docs/components-page-search-results-page--docs): the page that the query opens.
- [\`filtering-and-search\`](?path=/docs/components-inputs-filtering-and-search--docs): the search field of a table or list.
- [\`text-input\`](?path=/docs/components-inputs-text-input--docs), [\`button\`](?path=/docs/components-actions-button--docs): the field and the submit button follow the same tokens.
- [\`no-results-state\`](?path=/docs/components-feedback-no-results-state--docs): the page for a query with no results.`,components:{"cf-global-search":{attributes:{action:`action`,disabled:`disabled`,filter:`filter`,label:`label`,minChars:`min-chars`,name:`name`,open:`open`,placeholder:`placeholder`,showLabel:`show-label`,value:`value`},defaults:{action:``,disabled:!1,filter:!0,minChars:2,name:`q`,open:!1,showLabel:!1,suggestions:[],value:``}}},events:[`cf-search`,`cf-search-input`,`cf-search-select`]}}},j={name:`Search with suggestions open`,args:{action:``,disabled:!1,filter:!0,minChars:2,name:`q`,open:!0,showLabel:!0,suggestions:[{label:`Budget 2026`,type:`Report`,href:`#budget-2026`,description:`Yearly planning`},{label:`Budget review`,type:`Meeting`,href:`#budget-review`},{label:`Storefront launch`,type:`Project`,href:`#storefront`},{label:`Records team`,type:`Team`,href:`#records-team`}],value:`bud`,label:`Search the portal`,innerHTML:``},parameters:{confection:{tag:`cf-global-search`}}},M={name:`Empty search with a placeholder`,args:{action:`#search`,disabled:!1,filter:!0,minChars:2,name:`query`,open:!1,showLabel:!1,suggestions:[{label:`Budget 2026`,type:`Report`,href:`#budget-2026`,description:`Yearly planning`},{label:`Budget review`,type:`Meeting`,href:`#budget-review`},{label:`Storefront launch`,type:`Project`,href:`#storefront`},{label:`Records team`,type:`Team`,href:`#records-team`}],value:``,placeholder:`Search reports and projects`,innerHTML:``},parameters:{confection:{tag:`cf-global-search`}}},N={name:`Search that is not available`,args:{action:``,disabled:!0,filter:!0,minChars:2,name:`q`,open:!1,showLabel:!0,suggestions:[],value:`quarterly`,label:`Search`,innerHTML:``},parameters:{confection:{tag:`cf-global-search`}}},rr=[`Sample1`,`Sample2`,`Sample3`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Search with suggestions open",
  "args": {
    "action": "",
    "disabled": false,
    "filter": true,
    "minChars": 2,
    "name": "q",
    "open": true,
    "showLabel": true,
    "suggestions": [
      {
        "label": "Budget 2026",
        "type": "Report",
        "href": "#budget-2026",
        "description": "Yearly planning"
      },
      {
        "label": "Budget review",
        "type": "Meeting",
        "href": "#budget-review"
      },
      {
        "label": "Storefront launch",
        "type": "Project",
        "href": "#storefront"
      },
      {
        "label": "Records team",
        "type": "Team",
        "href": "#records-team"
      }
    ],
    "value": "bud",
    "label": "Search the portal",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-global-search"
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Empty search with a placeholder",
  "args": {
    "action": "#search",
    "disabled": false,
    "filter": true,
    "minChars": 2,
    "name": "query",
    "open": false,
    "showLabel": false,
    "suggestions": [
      {
        "label": "Budget 2026",
        "type": "Report",
        "href": "#budget-2026",
        "description": "Yearly planning"
      },
      {
        "label": "Budget review",
        "type": "Meeting",
        "href": "#budget-review"
      },
      {
        "label": "Storefront launch",
        "type": "Project",
        "href": "#storefront"
      },
      {
        "label": "Records team",
        "type": "Team",
        "href": "#records-team"
      }
    ],
    "value": "",
    "placeholder": "Search reports and projects",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-global-search"
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Search that is not available",
  "args": {
    "action": "",
    "disabled": true,
    "filter": true,
    "minChars": 2,
    "name": "q",
    "open": false,
    "showLabel": true,
    "suggestions": [],
    "value": "quarterly",
    "label": "Search",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-global-search"
    }
  }
}`,...N.parameters?.docs?.source}}}})))()}var ar=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>sr,default:()=>or}),or,P,F,I,sr;function cr(){return(cr=e((()=>{n(),or={render:r,title:`Components/Navigation/In-page navigation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},current:{control:`text`,name:`current`,description:`The id of the section that is in view. The value that the page sets holds until a section comes into view, and above the first section.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:'The text of the heading. Without it, the text `onThisPage` of the language of the page: "On this page" in English.',table:{category:`Settings`,type:{summary:`string`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`InPageItem[]`,detail:`export interface InPageItem {
  readonly id: string;
  readonly label: string;
  readonly level?: number;
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:`The accessible name of the navigation. When empty, the heading is used.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},sticky:{control:`boolean`,name:`sticky`,description:`Keeps the list at the top of its column while the page scrolls.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-in-page-navigation event cf-section-change":{name:`cf-section-change`,description:"The section in view changed. `detail.id` is the id of the section, or empty before the first one.",control:!1,table:{category:`Events`,type:{summary:`{ id: string; }`}}}},parameters:{docs:{description:{component:'A list titled "On this page" that links to the sections of the page and marks the section in view. `items` is an array of `{ id, label, level }`. `id` is the id of the section heading. `level` is 2 (default) or 3. With `sticky`, the list stays at the top of its column. Put it in a column as tall as the content.\n\n`<cf-in-page-navigation>`'}},confection:{guidance:`## When to use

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

## Related items

- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): links to other pages.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): views that replace each other.
- [\`accordion\`](?path=/docs/components-data-display-accordion--docs): sections that open and close.
- [\`table-of-contents\`](?path=/docs/components-document-table-of-contents--docs): a list at the start of a document that takes its entries and numbers from the [\`section\`](?path=/docs/components-content-section--docs) elements by itself.
- [\`heading\`](?path=/docs/components-content-heading--docs): the target of each link.`,components:{"cf-in-page-navigation":{attributes:{current:`current`,heading:`heading`,label:`label`,sticky:`sticky`},defaults:{current:``,items:[],label:``,sticky:!1}}},events:[`cf-section-change`]}}},P={name:`Sections with the current one marked`,args:{current:`eligibility`,items:[{id:`overview`,label:`Overview`},{id:`eligibility`,label:`Eligibility`},{id:`who-can-apply`,label:`Who can apply`,level:3},{id:`documents`,label:`Documents`,level:3},{id:`fees`,label:`Fees`},{id:`contact`,label:`Contact`}],label:``,sticky:!1,innerHTML:``},parameters:{confection:{tag:`cf-in-page-navigation`}}},F={name:`Custom heading and label`,args:{current:`overview`,items:[{id:`overview`,label:`Overview`},{id:`eligibility`,label:`Eligibility`},{id:`who-can-apply`,label:`Who can apply`,level:3}],label:`Guide sections`,sticky:!1,heading:`In this guide`,innerHTML:``},parameters:{confection:{tag:`cf-in-page-navigation`}}},I={name:`Sticky list with sub sections`,args:{current:`documents`,items:[{id:`overview`,label:`Overview`},{id:`eligibility`,label:`Eligibility`},{id:`who-can-apply`,label:`Who can apply`,level:3},{id:`documents`,label:`Documents`,level:3},{id:`fees`,label:`Fees`},{id:`contact`,label:`Contact`}],label:``,sticky:!0,innerHTML:``},parameters:{confection:{tag:`cf-in-page-navigation`}}},sr=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}}})))()}var lr=t({Sample1:()=>L,Sample2:()=>R,Sample3:()=>z,__namedExportsOrder:()=>dr,default:()=>ur}),ur,L,R,z,dr;function ei(){return(ei=e((()=>{n(),ur={render:r,title:`Components/Navigation/Language selector`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},compact:{control:`boolean`,name:`compact`,description:`Hides the label and draws a smaller select.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:'The text of the label. Without it, the text `language` of the language of the page: "Language" in English.',table:{category:`Settings`,type:{summary:`string`}}},languages:{control:`object`,name:`languages`,description:`The languages offered, each with a code and its own name.`,table:{category:`Settings`,type:{summary:`Language[]`,detail:`export interface Language {
  readonly code: string;
  readonly label: string;
}`}}},storageKey:{control:`text`,name:`storageKey`,description:`The key under which the choice is kept in the browser. An empty key keeps nothing.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},value:{control:`text`,name:`value`,description:`The code of the chosen language, such as en.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-language-selector event cf-language-change":{name:`cf-language-change`,description:"The language changed. `detail.code` is the language code and `detail.label` is its name.",control:!1,table:{category:`Events`,type:{summary:`{ code: string; label: string; }`}}}},parameters:{docs:{description:{component:"A control that lists languages by their own names and sets the language of the page. It sets `lang` on the `html` element and fires `cf-language-change`. It does not translate text. `languages` is an array of `{ code, label }`.\n\n`<cf-language-selector>`"}},confection:{guidance:`## When to use

- A service has pages in more than 1 language, such as English and Spanish, and a person may need to switch at any point.
- The service is for customers in many countries, and the first screen must let a person read it in their language.

## When not to use

- The service has 1 language: show nothing.
- Only a few pages have a translation: link to the translated page from the English page, with the language name as the link.
- The choice is a regional format or a time zone, not a language: use [\`select\`](?path=/docs/components-inputs-select--docs).

## Content rules

1. List each language by its own name: "English", "Espanol". Do not translate the names and do not use flags or country names.
2. Write the name of each language in that language, in its own script where the product supports that script.
3. The label is "Language". When the page is in another language, the label is in that language.
4. List the languages in the same order on every page. English is first.

## Accessibility

- 3.1.1 Language of page: the element sets \`lang\` on the \`html\` element.
- 3.1.2 Language of parts: each option sets \`lang\` for its name.
- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the select is at least 40 px tall.
- 3.2.2 On input: choosing a language changes the page language and nothing else.
- 3.2.6 Consistent help: the selector sits in the same place on every page.
- 4.1.2 Name, role, value: a native select with a label.
- ARIA pattern: None.

## Related items

- [\`select\`](?path=/docs/components-inputs-select--docs): the native control it is built from.
- [\`app-header\`](?path=/docs/components-navigation-app-header--docs), [\`app-footer\`](?path=/docs/components-navigation-app-footer--docs): where it sits.
- [\`link\`](?path=/docs/components-actions-link--docs): the translated page link in static pages.`,components:{"cf-language-selector":{attributes:{compact:`compact`,label:`label`,storageKey:`storage-key`,value:`value`},defaults:{compact:!1,storageKey:``,value:``}}},events:[`cf-language-change`]}}},L={name:`Two languages by default`,args:{compact:!1,storageKey:``,value:`en`,innerHTML:``},parameters:{confection:{tag:`cf-language-selector`}}},R={name:`Five languages with another selected`,args:{compact:!1,storageKey:``,value:`fr`,label:`Choose a language`,languages:[{code:`en`,label:`English`},{code:`es`,label:`Espanol`},{code:`fr`,label:`Francais`},{code:`de`,label:`Deutsch`},{code:`pt`,label:`Portugues`}],innerHTML:``},parameters:{confection:{tag:`cf-language-selector`}}},z={name:`Compact selector`,args:{compact:!0,storageKey:``,value:`es`,innerHTML:``},parameters:{confection:{tag:`cf-language-selector`}}},dr=[`Sample1`,`Sample2`,`Sample3`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Two languages by default",
  "args": {
    "compact": false,
    "storageKey": "",
    "value": "en",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-language-selector"
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Five languages with another selected",
  "args": {
    "compact": false,
    "storageKey": "",
    "value": "fr",
    "label": "Choose a language",
    "languages": [
      {
        "code": "en",
        "label": "English"
      },
      {
        "code": "es",
        "label": "Espanol"
      },
      {
        "code": "fr",
        "label": "Francais"
      },
      {
        "code": "de",
        "label": "Deutsch"
      },
      {
        "code": "pt",
        "label": "Portugues"
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-language-selector"
    }
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "Compact selector",
  "args": {
    "compact": true,
    "storageKey": "",
    "value": "es",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-language-selector"
    }
  }
}`,...z.parameters?.docs?.source}}}})))()}var ti=t({Sample1:()=>B,Sample2:()=>ri,Sample3:()=>V,__namedExportsOrder:()=>ii,default:()=>ni}),ni,B,ri,V,ii;function ai(){return(ai=e((()=>{n(),ni={render:r,title:`Components/Navigation/Menu button`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},align:{control:`select`,options:[`start`,`end`],name:`align`,description:`The edge of the trigger that the menu lines up with: start or end.`,table:{category:`Settings`,type:{summary:`MenuAlign`,detail:`export type MenuAlign = 'start' | 'end';`},defaultValue:{summary:`"start"`}}},disabled:{control:`boolean`,name:`disabled`,description:`Turns the menu off: it cannot be used and the keyboard skips it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},iconOnly:{control:`boolean`,name:`iconOnly`,description:`Shows an icon in place of the label. The label stays as the accessible name.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`DropdownMenuItem[]`,detail:`export interface DropdownMenuItem extends DropdownMenuEntry {
  items?: DropdownMenuEntry[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The text of the button that opens the menu. Without it, the text `actions` of the language of the page: "Actions" in English.',table:{category:`Settings`,type:{summary:`string`}}},leadingIcon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`leadingIcon`,description:`The icon before the label.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`},defaultValue:{summary:`"menu"`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the button that opens the menu: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`],name:`variant`,description:`The look of the button that opens the menu: primary, secondary, or tertiary.`,table:{category:`Settings`,type:{summary:`MenuButtonVariant`,detail:`export type MenuButtonVariant = 'primary' | 'secondary' | 'tertiary';`},defaultValue:{summary:`"secondary"`}}},"cf-menu-button event cf-select":{name:`cf-select`,description:"When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. `detail.checked` says whether an item with a `type` is now checked.",control:!1,table:{category:`Events`,type:{summary:`MenuChoice`}}}},parameters:{docs:{description:{component:"A button that opens a menu, with a leading icon. It follows the Menu Button pattern of the WAI-ARIA Authoring Practices and works like [`cf-dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs). Use it for the menu of a narrow header. Use [`cf-dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) for a group of actions on a page. Each entry of `items` is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens a submenu. `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.\n\n`<cf-menu-button>`"}},confection:{guidance:`## When to use

- A control opens a short list of actions or links and the list is not shown until the user asks, such as "Menu" on a narrow screen that holds the site navigation.
- A product needs the general menu button with a leading icon, such as the menu icon, and a label.

## When not to use

- A page, card, or table row has a group of related actions with a chevron: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs), which is the specialized form of this component.
- The account actions of the signed-in person: use [\`user-menu\`](?path=/docs/components-navigation-user-menu--docs).
- The menu opens on a right click on a row or item: use [\`context-menu\`](?path=/docs/components-navigation-context-menu--docs).
- The user chooses a value for a field: use [\`select\`](?path=/docs/components-inputs-select--docs).
- The list is long or needs search: use [\`global-search\`](?path=/docs/components-navigation-global-search--docs) or a dedicated page.

## Content rules

1. The label names what opens: "Menu", "Navigation", "Actions".
2. Each item starts with a verb or is the name of a page: "Projects", "Export CSV".
3. Use sentence case and no final period. Use at most 7 items.
4. An icon-only trigger has an accessible name that says what it opens: "Menu".

## Accessibility

- 1.4.3 Contrast (minimum): trigger and item text meet 4.5:1 in every state in both modes.
- 2.1.1 Keyboard: every item works from the keyboard.
- 2.4.3 Focus order: focus moves into the menu on open and back to the trigger on Escape and on choosing an item.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.3 Label in name: the accessible name contains the visible label.
- 2.5.8 Target size (minimum): the trigger and every item are at least 40 px tall.
- 4.1.2 Name, role, value: the trigger sets \`aria-haspopup="menu"\`, \`aria-expanded\`, and \`aria-controls\`. The menu has \`role="menu"\`.
- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).

## Related items

- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): the specialized form, with a chevron and a group name.
- [\`user-menu\`](?path=/docs/components-navigation-user-menu--docs): the menu for the signed-in person.
- [\`context-menu\`](?path=/docs/components-navigation-context-menu--docs): the menu that opens on a right click.
- [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs), [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): the navigation that the menu button opens in the narrow range.`,components:{"cf-menu-button":{attributes:{align:`align`,disabled:`disabled`,iconOnly:`icon-only`,label:`label`,leadingIcon:`leading-icon`,open:`open`,size:`size`,variant:`variant`},defaults:{align:`start`,disabled:!1,iconOnly:!1,items:[],leadingIcon:`menu`,open:!1,size:`md`,variant:`secondary`}}},events:[`cf-select`]}}},B={name:`Default menu button, open`,args:{align:`start`,disabled:!1,iconOnly:!1,items:[{label:`New project`,value:`new-project`,icon:`plus`},{label:`Import`,value:`import`,icon:`upload`},{label:`Settings`,value:`settings`,icon:`settings`,divider:!0},{label:`Remove`,value:`remove`,icon:`trash`,warning:!0}],leadingIcon:`menu`,open:!0,size:`md`,variant:`secondary`,innerHTML:``},parameters:{confection:{tag:`cf-menu-button`}}},ri={name:`Primary button with another icon, open`,args:{align:`start`,disabled:!1,iconOnly:!1,items:[{label:`New project`,value:`new-project`,icon:`plus`},{label:`Import`,value:`import`,icon:`upload`},{label:`Settings`,value:`settings`,icon:`settings`,divider:!0}],leadingIcon:`person`,open:!0,size:`md`,variant:`primary`,label:`Account`,innerHTML:``},parameters:{confection:{tag:`cf-menu-button`}}},V={name:`Small tertiary button aligned to the end`,args:{align:`end`,disabled:!1,iconOnly:!1,items:[{label:`New project`,value:`new-project`,icon:`plus`},{label:`Import`,value:`import`,icon:`upload`},{label:`Settings`,value:`settings`,icon:`settings`,divider:!0},{label:`Remove`,value:`remove`,icon:`trash`,warning:!0}],leadingIcon:`menu`,open:!1,size:`sm`,variant:`tertiary`,label:`Options`,innerHTML:``},parameters:{confection:{tag:`cf-menu-button`}}},ii=[`Sample1`,`Sample2`,`Sample3`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "Default menu button, open",
  "args": {
    "align": "start",
    "disabled": false,
    "iconOnly": false,
    "items": [
      {
        "label": "New project",
        "value": "new-project",
        "icon": "plus"
      },
      {
        "label": "Import",
        "value": "import",
        "icon": "upload"
      },
      {
        "label": "Settings",
        "value": "settings",
        "icon": "settings",
        "divider": true
      },
      {
        "label": "Remove",
        "value": "remove",
        "icon": "trash",
        "warning": true
      }
    ],
    "leadingIcon": "menu",
    "open": true,
    "size": "md",
    "variant": "secondary",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-menu-button"
    }
  }
}`,...B.parameters?.docs?.source}}},ri.parameters={...ri.parameters,docs:{...ri.parameters?.docs,source:{originalSource:`{
  "name": "Primary button with another icon, open",
  "args": {
    "align": "start",
    "disabled": false,
    "iconOnly": false,
    "items": [
      {
        "label": "New project",
        "value": "new-project",
        "icon": "plus"
      },
      {
        "label": "Import",
        "value": "import",
        "icon": "upload"
      },
      {
        "label": "Settings",
        "value": "settings",
        "icon": "settings",
        "divider": true
      }
    ],
    "leadingIcon": "person",
    "open": true,
    "size": "md",
    "variant": "primary",
    "label": "Account",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-menu-button"
    }
  }
}`,...ri.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Small tertiary button aligned to the end",
  "args": {
    "align": "end",
    "disabled": false,
    "iconOnly": false,
    "items": [
      {
        "label": "New project",
        "value": "new-project",
        "icon": "plus"
      },
      {
        "label": "Import",
        "value": "import",
        "icon": "upload"
      },
      {
        "label": "Settings",
        "value": "settings",
        "icon": "settings",
        "divider": true
      },
      {
        "label": "Remove",
        "value": "remove",
        "icon": "trash",
        "warning": true
      }
    ],
    "leadingIcon": "menu",
    "open": false,
    "size": "sm",
    "variant": "tertiary",
    "label": "Options",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-menu-button"
    }
  }
}`,...V.parameters?.docs?.source}}}})))()}var oi=t({Sample1:()=>H,Sample2:()=>U,Sample3:()=>W,__namedExportsOrder:()=>ci,default:()=>si}),si,H,U,W,ci;function li(){return(li=e((()=>{n(),si={render:r,title:`Components/Navigation/Menubar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The accessible name of the bar. Without it, the text `commands` of the language of the page: "Commands" in English.',table:{category:`Settings`,type:{summary:`string`}}},menus:{control:`object`,name:`menus`,description:`The menus to show, as a list.`,table:{category:`Settings`,type:{summary:`MenubarMenu[]`,detail:`export interface MenubarMenu {
  label: string;
  items: DropdownMenuItem[];
}`},defaultValue:{summary:`[]`}}},"cf-menubar event cf-select":{name:`cf-select`,description:"When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value.",control:!1,table:{category:`Events`,type:{summary:`MenuChoice`}}}},parameters:{docs:{description:{component:"A row of menus that stays on the screen and holds the commands of an application, such as File, Edit and View. Follows the Menubar pattern of the WAI-ARIA Authoring Practices. Each entry of `menus` is `{ label, items }`. Each of its items is `{ label, value, icon, href, warning, disabled, divider, heading, shortcut, type, checked, items }`. An item with `items` opens a submenu. `divider: true` draws a line above the item. `heading` shows a heading above the item and names the group of items from there to the next heading or line. `shortcut` is the text of the keys at the end of the item: the page listens for them. `type` is `checkbox` or `radio`, for an item that shows a mark when it is `checked`. A checkbox leaves the menu open.\n\n`<cf-menubar>`"}},confection:{guidance:'## When to use\n\n- An application has many commands for one document or record, and people need them all the time, such as "File", "Edit", and "View" in an editor.\n- The commands fall into 3 to 7 groups that people know from other programs.\n\n## When not to use\n\n- The entries go to other pages: use [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs).\n- The page has one group of commands: use [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs).\n- People use a few commands most of the time: show them as buttons in a [`button-group`](?path=/docs/components-actions-button-group--docs).\n- The commands belong to one row or item: use [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) or [`context-menu`](?path=/docs/components-navigation-context-menu--docs).\n\n## Content rules\n\n1. A menu name is one word: "File", "Edit", "View". Put the menus in the order people know from other programs, with "Help" last.\n2. Each item starts with a verb or names the thing it opens: "New document", "Keyboard shortcuts". Keep the label to 1 to 4 words.\n3. Use at most 10 items in a menu and 7 in a submenu. A menu does not scroll.\n4. Use a submenu for choices of one kind, such as file formats. Name it so that the item and the choice read together: "Export as", then "PDF".\n5. Put a destructive item last, below a divider. It opens a [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs).\n6. Keep an item that cannot be used now in its place and set `disabled`, so that people can learn where it is.\n7. `label` names what the commands act on: "Document".\n8. Headings, shortcuts and items that a person checks follow the rules of [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs).\n\n## Accessibility\n\n- 1.4.1 Use of color: a warning item has a label that names the destructive result.\n- 1.4.10 Reflow: in a narrow window the names wrap, a menu is as wide as the bar, and a submenu opens inside its menu.\n- 1.4.13 Content on hover or focus: the first menu opens on activation only. Escape closes an open menu or submenu.\n- 2.1.1 Keyboard: every command works from the keyboard. Left and Right move along the bar, Down and Up open a menu and move in it, Right opens a submenu and Left closes it. Home, End, and letters move to an item.\n- 2.4.3 Focus order: Tab stops once at the bar, and leaves it from any item. Focus returns to the menu name after a choice and on Escape.\n- 2.4.7 Focus visible: the focus ring sits inside the name or the item and meets 3:1.\n- 2.5.8 Target size (minimum): every name and item is at least 40 px tall.\n- 4.1.2 Name, role, value: the bar has `role="menubar"` and a name. Names and items have `role="menuitem"`, items that a person checks have `menuitemcheckbox` or `menuitemradio` with `aria-checked`, and those that open a menu set `aria-haspopup` and `aria-expanded`. A disabled item sets `aria-disabled`.\n- ARIA pattern: Menu and Menubar (WAI-ARIA Authoring Practices).\n\n## Related items\n\n- [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): one group of commands behind one button.\n- [`context-menu`](?path=/docs/components-navigation-context-menu--docs): the commands of one row or item.\n- [`primary-navigation`](?path=/docs/components-navigation-primary-navigation--docs): links to the main pages.\n- [`confirmation-dialog`](?path=/docs/components-overlays-confirmation-dialog--docs): confirms a destructive item.',components:{"cf-menubar":{attributes:{label:`label`},defaults:{menus:[]}}},events:[`cf-select`]}}},H={name:`Commands of a document editor`,args:{menus:[{label:`File`,items:[{label:`New document`,value:`new`},{label:`Export as`,items:[{label:`PDF`,value:`pdf`},{label:`Word`,value:`word`},{label:`Plain text`,value:`text`}]},{label:`Delete document`,value:`delete`,warning:!0,divider:!0}]},{label:`Edit`,items:[{label:`Undo`,value:`undo`,shortcut:`Ctrl+Z`},{label:`Redo`,value:`redo`,disabled:!0},{label:`Find and replace`,value:`find`,divider:!0}]},{label:`View`,items:[{label:`Zoom`,items:[{label:`100%`,value:`100`},{label:`150%`,value:`150`}]},{label:`Full screen`,value:`full`},{label:`Ruler`,value:`ruler`,type:`checkbox`,checked:!0,heading:`Show`,divider:!0}]},{label:`Help`,items:[{label:`Keyboard shortcuts`,value:`keys`},{label:`User guide`,href:`#guide`}]}],label:`Document`,innerHTML:``},parameters:{confection:{tag:`cf-menubar`}}},U={name:`Commands with icons`,args:{menus:[{label:`Record`,items:[{label:`Edit`,value:`edit`,icon:`edit`},{label:`Duplicate`,value:`copy`,icon:`copy`},{label:`Delete`,value:`delete`,icon:`trash`,warning:!0,divider:!0}]},{label:`Export`,items:[{label:`Download`,value:`download`,icon:`download`}]}],label:`Record`,innerHTML:``},parameters:{confection:{tag:`cf-menubar`}}},W={name:`One menu`,args:{menus:[{label:`Report`,items:[{label:`Print`,value:`print`},{label:`Schedule`,value:`schedule`,disabled:!0}]}],label:`Report`,innerHTML:``},parameters:{confection:{tag:`cf-menubar`}}},ci=[`Sample1`,`Sample2`,`Sample3`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Commands of a document editor",
  "args": {
    "menus": [
      {
        "label": "File",
        "items": [
          {
            "label": "New document",
            "value": "new"
          },
          {
            "label": "Export as",
            "items": [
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
        "items": [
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
        "items": [
          {
            "label": "Zoom",
            "items": [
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
        "items": [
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Commands with icons",
  "args": {
    "menus": [
      {
        "label": "Record",
        "items": [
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
        "items": [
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "One menu",
  "args": {
    "menus": [
      {
        "label": "Report",
        "items": [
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
}`,...W.parameters?.docs?.source}}}})))()}var ui=t({Sample1:()=>G,Sample2:()=>K,Sample3:()=>q,__namedExportsOrder:()=>ea,default:()=>di}),di,G,K,q,ea;function ta(){return(ta=e((()=>{n(),di={render:r,title:`Components/Navigation/Pagination`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},current:{control:`number`,name:`current`,description:`The current page, kept inside 1 and the number of pages. Kept up to date by the component.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},hrefTemplate:{control:`text`,name:`hrefTemplate`,description:`The address of a page, with {page} where the page number goes. With it the controls are links.`,table:{category:`Settings`,type:{summary:`string`}}},label:{control:`text`,name:`label`,description:'The accessible name of the navigation. Without it, the text `pagination` of the language of the page: "Pagination" in English.',table:{category:`Settings`,type:{summary:`string`}}},noun:{control:`text`,name:`noun`,description:'The word for the items in the summary text, such as results. Without it, the text `results` of the language of the page: "results" in English.',table:{category:`Settings`,type:{summary:`string`}}},page:{control:`number`,name:`page`,description:`The current page, starting at 1.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},pageSize:{control:`number`,name:`pageSize`,description:`The number of items on a page.`,table:{category:`Settings`,type:{summary:`number`}}},pageSizeOptions:{control:`object`,name:`pageSizeOptions`,description:`The page sizes offered, as a list or as numbers separated by commas, such as "10, 20, 50".`,table:{category:`Settings`,type:{summary:`string | number[]`}}},pages:{control:`number`,name:`pages`,description:`The number of pages, kept up to date by the component.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},totalItems:{control:`number`,name:`totalItems`,description:`The number of items in the whole list. With a page size it sets the number of pages and the summary text.`,table:{category:`Settings`,type:{summary:`number`}}},totalPages:{control:`number`,name:`totalPages`,description:`The number of pages. Used when the number of items is not set.`,table:{category:`Settings`,type:{summary:`number`}}},"cf-pagination event cf-page-change":{name:`cf-page-change`,description:"When the user selects a page in button mode. `detail.page` is the new page, starting at 1.",control:!1,table:{category:`Events`,type:{summary:`{ page: number; }`}}},"cf-pagination event cf-page-size-change":{name:`cf-page-size-change`,description:"When the user picks a page size. `detail.pageSize` is the new size and `detail.page` is the page that keeps the first visible item in view.",control:!1,table:{category:`Events`,type:{summary:`{ pageSize: number; page: number; }`}}}},parameters:{docs:{description:{component:"Controls that move between pages of a long list. With `href-template` the controls are links. Without it they are buttons, and the component fires `cf-page-change`.\n\n`<cf-pagination>`"}},confection:{guidance:`## When to use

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

## Related items

- [\`table\`](?path=/docs/components-data-display-table--docs): a table that has more rows than one page.
- [\`button\`](?path=/docs/components-actions-button--docs): "Load more" for a feed.
- [\`link\`](?path=/docs/components-actions-link--docs): the page links are links.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): a menu of actions.
- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs), [\`tabs\`](?path=/docs/components-navigation-tabs--docs): navigation between pages and views of a site.`,components:{"cf-pagination":{attributes:{current:`current`,hrefTemplate:`href-template`,label:`label`,noun:`noun`,page:`page`,pageSize:`page-size`,pageSizeOptions:`page-size-options`,pages:`pages`,totalItems:`total-items`,totalPages:`total-pages`},defaults:{current:1,page:1,pages:1}}},events:[`cf-page-change`,`cf-page-size-change`]}}},G={name:`Page numbers in the middle of ten pages`,args:{current:1,page:5,pages:1,totalPages:10,innerHTML:``},parameters:{confection:{tag:`cf-pagination`}}},K={name:`Items with a page size choice`,args:{current:1,page:3,pages:1,totalItems:248,pageSize:25,pageSizeOptions:[10,25,50],noun:`records`,innerHTML:``},parameters:{confection:{tag:`cf-pagination`}}},q={name:`Links to pages`,args:{current:1,page:2,pages:1,totalPages:6,hrefTemplate:`#page-{page}`,label:`Search result pages`,innerHTML:``},parameters:{confection:{tag:`cf-pagination`}}},ea=[`Sample1`,`Sample2`,`Sample3`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}}})))()}var na=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>ia,default:()=>ra}),ra,J,Y,X,ia;function aa(){return(aa=e((()=>{n(),ra={render:r,title:`Components/Navigation/Previous and next pager`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:'The accessible name of the pager. Without it, the text `previousAndNext` of the language of the page: "Previous and next pages" in English.',table:{category:`Settings`,type:{summary:`string`}}},next:{control:`text`,name:`next`,description:`The title of the next page. With no title the next link is not drawn.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},nextHref:{control:`text`,name:`nextHref`,description:`The address of the link to the next page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},previous:{control:`text`,name:`previous`,description:`The title of the previous page. With no title the previous link is not drawn.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},previousHref:{control:`text`,name:`previousHref`,description:`The address of the link to the previous page.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}}},parameters:{docs:{description:{component:`A previous and next pager moves along a sequence of pages. The titles of the target pages are attributes. A side with no title is not drawn.

\`<cf-previous-and-next-pager>\``}},confection:{guidance:`## When to use

- A guide or document is split across pages that are read in order, such as the chapters of the landing zone guide.
- A user finishes a page and the most likely next action is to read the next page.

## When not to use

- The pages are results of a search or rows of a list with a known total: use [\`pagination\`](?path=/docs/components-navigation-pagination--docs).
- The user completes a form step by step: use [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs) with Back and Continue buttons.
- The pages are peers that can be read in any order: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs) or [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- The only link is to the parent page: use [\`back-link\`](?path=/docs/components-navigation-back-link--docs).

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

## Related items

- [\`pagination\`](?path=/docs/components-navigation-pagination--docs): numbered pages of results.
- [\`back-link\`](?path=/docs/components-navigation-back-link--docs): the link to the parent page.
- [\`stepper\`](?path=/docs/components-navigation-stepper--docs): shows the position in a flow of steps.
- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): the complete list of pages in the guide.`,components:{"cf-previous-and-next-pager":{attributes:{label:`label`,next:`next`,nextHref:`next-href`,previous:`previous`,previousHref:`previous-href`},defaults:{next:``,nextHref:`#`,previous:``,previousHref:`#`}}},events:[]}}},J={name:`Previous and next pages`,args:{next:`Configuration`,nextHref:`#configuration`,previous:`Getting started`,previousHref:`#getting-started`,innerHTML:``},parameters:{confection:{tag:`cf-previous-and-next-pager`}}},Y={name:`First page with only a next link`,args:{next:`Installation`,nextHref:`#installation`,previous:``,previousHref:`#`,label:`Guide pages`,innerHTML:``},parameters:{confection:{tag:`cf-previous-and-next-pager`}}},X={name:`Last page with only a previous link`,args:{next:``,nextHref:`#`,previous:`Troubleshooting`,previousHref:`#troubleshooting`,innerHTML:``},parameters:{confection:{tag:`cf-previous-and-next-pager`}}},ia=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}}})))()}var oa=t({Sample1:()=>Z,Sample2:()=>Q,Sample3:()=>$,__namedExportsOrder:()=>ca,default:()=>sa}),sa,Z,Q,$,ca;function la(){return(la=e((()=>{n(),sa={render:r,title:`Components/Navigation/Primary navigation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},items:{control:`object`,name:`items`,description:"The entries to show, as a list. An entry with `children` is a group that opens a panel of links.",table:{category:`Settings`,type:{summary:`PrimaryNavigationItem[]`,detail:`export type PrimaryNavigationItem = PrimaryNavigationLink | PrimaryNavigationGroup;`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the navigation. Without it, the text `primary` of the language of the page: "Primary" in English.',table:{category:`Settings`,type:{summary:`string`}}},moreLabel:{control:`text`,name:`moreLabel`,description:'The label of the group that holds the entries that do not fit. Without it, the text `more` of the language of the page: "More" in English.',table:{category:`Settings`,type:{summary:`string`}}},overflow:{control:`select`,options:[`wrap`,`more`],name:`overflow`,description:`What the row does with entries that do not fit: wrap puts them on a new line, more moves them into a group at the end of the row.`,table:{category:`Settings`,type:{summary:`'wrap' | 'more'`},defaultValue:{summary:`"wrap"`}}},variant:{control:`select`,options:[`default`,`on-brand`],name:`variant`,description:`The look of the navigation: default or on-brand.`,table:{category:`Settings`,type:{summary:`'default' | 'on-brand'`},defaultValue:{summary:`"default"`}}}},parameters:{docs:{description:{component:'The main sections of an application. It is a horizontal row at the wide range and a vertical list below it. It responds to the width of the nearest container, so inside an app header it follows the header. An entry with `children` is a group: a button that opens a panel of links, below the button in the row and in place in the list. It follows the Disclosure Navigation pattern of the WAI-ARIA Authoring Practices. With `overflow="more"` the entries that do not fit in the row move into a group of their own at its end.\n\n`<cf-primary-navigation>`'}},confection:{guidance:`## When to use

- Link the 3 to 6 main sections of an application from the navigation slot of [\`app-header\`](?path=/docs/components-navigation-app-header--docs).
- Show the current section so that users know where they are.
- Group the pages of a section under one button when users often go straight to one of them.

## When not to use

- The pages inside one section: use [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs).
- Moving between steps of a task: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs).
- Switching views of the same content on one page: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- Actions: use [\`button\`](?path=/docs/components-actions-button--docs), or [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs) for a set of actions.

## Content rules

1. Name each link with the section noun, such as "Budgets". Do not start with a verb.
2. Use sentence case, at most 3 words, and no final period.
3. Use 3 to 6 links. Order them from most to least used.
4. Give a group 2 to 7 links. Its button only opens the panel, so when the section has a page of its own, make that page the first link.
5. Set \`overflow\` to \`more\` when the labels can be too long for the row, such as in a translation. The entries that do not fit move into a "More" group. Put the most used entries first, because the last ones move first.
6. The nav's accessible name states its purpose, such as "Primary".

## Accessibility

- 1.4.3 Contrast (minimum): text meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and on [\`color.background.brand\`](?path=/story/tokens-colors--all).
- 1.4.1 Use of color: the current link has an indicator border and bold text.
- 1.4.11 Non-text contrast: the on-brand indicator and focus ring meet 3:1 on the navy bar.
- 1.4.13 Content on hover or focus: a panel opens on a click, Enter or Space, never on hover.
- 2.1.1 Keyboard: Tab moves through the buttons, the links and the links of the open panel. Escape closes the panel and returns focus to its button.
- 2.4.3 Focus order: when the entry that has focus leaves the row, focus moves to the "More" button.
- 2.4.7 Focus visible: the focus ring is inside the link so that it is never clipped.
- 2.4.8 Location: \`aria-current="page"\` marks the current link.
- 2.5.8 Target size (minimum): links are 44 px tall in the list and 48 px in the row.
- 4.1.2 Name, role, value: the \`nav\` landmark has an accessible name, and the links are native \`a\` elements.
- ARIA pattern: the \`nav\` landmark and \`aria-current\`. A group follows Disclosure Navigation: a button with \`aria-expanded\` and a plain list of links, with no menu roles.

## Related items

- [\`app-header\`](?path=/docs/components-navigation-app-header--docs): holds the navigation in its navigation slot.
- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs): a menu of actions, not of pages.
- [\`side-navigation\`](?path=/docs/components-navigation-side-navigation--docs): the navigation for the pages inside one section.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): switches views on one page.
- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs): shows the path to the current page.`,components:{"cf-primary-navigation":{attributes:{label:`label`,moreLabel:`more-label`,overflow:`overflow`,variant:`variant`},defaults:{items:[],overflow:`wrap`,variant:`default`}}},events:[]}}},Z={name:`Default navigation`,args:{items:[{href:`#home`,label:`Home`,current:!0},{href:`#projects`,label:`Projects`},{href:`#reports`,label:`Reports`},{href:`#team`,label:`Team`},{href:`#help`,label:`Help`}],overflow:`wrap`,variant:`default`,innerHTML:``},parameters:{confection:{tag:`cf-primary-navigation`}}},Q={name:`Navigation on a brand color, with a More button for the entries that do not fit`,args:{innerHTML:`<div style="max-inline-size: 54rem; background: var(--cf-color-background-brand)">
  <cf-primary-navigation
    variant="on-brand"
    overflow="more"
    label="Main"
    data-inner="navigation"
  ></cf-primary-navigation>
</div>`,innerSettings:{navigation:{items:[{href:`#home`,label:`Home`},{href:`#records`,label:`Records and requests`,current:!0},{href:`#reports`,label:`Reports and statistics`},{href:`#funding`,label:`Grants and funding`},{label:`Community programs`,children:[{href:`#events`,label:`Events`},{href:`#volunteers`,label:`Volunteers`}]},{href:`#help`,label:`Help and support`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},$={name:`Groups that open a panel`,args:{items:[{href:`#home`,label:`Home`},{label:`Records`,children:[{href:`#search`,label:`Search records`},{href:`#requests`,label:`Requests`,current:!0},{href:`#archive`,label:`Archive`}]},{href:`#reports`,label:`Reports`},{label:`Help`,children:[{href:`#guides`,label:`Guides`},{href:`#contact`,label:`Contact the support team`}]}],overflow:`wrap`,variant:`default`,label:`Sections`,innerHTML:``},parameters:{confection:{tag:`cf-primary-navigation`}}},ca=[`Sample1`,`Sample2`,`Sample3`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  "name": "Default navigation",
  "args": {
    "items": [
      {
        "href": "#home",
        "label": "Home",
        "current": true
      },
      {
        "href": "#projects",
        "label": "Projects"
      },
      {
        "href": "#reports",
        "label": "Reports"
      },
      {
        "href": "#team",
        "label": "Team"
      },
      {
        "href": "#help",
        "label": "Help"
      }
    ],
    "overflow": "wrap",
    "variant": "default",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-primary-navigation"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "Groups that open a panel",
  "args": {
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
      }
    ],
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
}`,...$.parameters?.docs?.source}}}})))()}var ua=t({Sample1:()=>eo,Sample2:()=>to,Sample3:()=>no,__namedExportsOrder:()=>ro,default:()=>da}),da,eo,to,no,ro;function io(){return(io=e((()=>{n(),da={render:r,title:`Components/Navigation/Side navigation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},collapsed:{control:`boolean`,name:`collapsed`,description:`Draws a rail of icons in place of the list of fixed width.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`SideNavigationItem[]`,detail:`export interface SideNavigationItem {
  readonly label: string;
  readonly href?: string;
  readonly current?: boolean;
  readonly icon?: IconName;
  readonly children?: readonly SideNavigationItem[];
}`},defaultValue:{summary:`[]`}}},label:{control:`text`,name:`label`,description:'The accessible name of the navigation. Without it, the text `section` of the language of the page: "Section" in English.',table:{category:`Settings`,type:{summary:`string`}}},open:{control:`boolean`,name:`open`,description:`Whether the list is open in the narrow range.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},toggleLabel:{control:`text`,name:`toggleLabel`,description:'The text of the button that opens the list in the narrow range. Without it, the text `inThisSection` of the language of the page: "In this section" in English.',table:{category:`Settings`,type:{summary:`string`}}},"cf-side-navigation event cf-toggle":{name:`cf-toggle`,description:"When a group or the narrow list opens or closes. The detail holds `open` and, for a group, `label`.",control:!1,table:{category:`Events`,type:{summary:`{ open: boolean; label?: string | undefined; }`}}}},parameters:{docs:{description:{component:'The links for the pages of one section of an application. At the wide range it is a list of fixed width, or a rail of icons when `collapsed` is set. Below the wide range it is one button, "In this section", that opens the list. It responds to the width of the nearest container, so place it in a layout where that container spans the page.\n\n`<cf-side-navigation>`'}},confection:{guidance:`## When to use

- A section of an application has more than 5 pages that users move between often.
- The pages have a shallow grouping of 1 level, such as "Requests" with "Pending approval" and "Approved".
- Use the collapsed rail in tools where users work in wide data views and know the sections by icon.

## When not to use

- The main sections of the application: use [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs).
- A section with 5 pages or fewer: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs) or links in the page.
- A hierarchy deeper than 2 levels: reorganize the content, or use [\`tree-view\`](?path=/docs/components-data-display-tree-view--docs).
- Steps of a task: use [\`stepper\`](?path=/docs/components-navigation-stepper--docs).

## Content rules

1. Name each link with the page noun, such as "Pending approval". Use sentence case, at most 3 words, and no final period.
2. Order links from most to least used. Put "Overview" first when the section has one.
3. Give every top-level item an icon when the navigation can be collapsed. Do not use an icon for a child link.
4. The button text is "In this section". The nav's accessible name names the section, such as "Projects section".

## Accessibility

- 1.4.3 Contrast (minimum): link text meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and on [\`color.state.selected\`](?path=/story/tokens-colors--all).
- 1.4.1 Use of color: the current link has a start bar and bold text.
- 2.4.7 Focus visible: the focus ring is inside the link so that it is never clipped.
- 2.4.8 Location: \`aria-current="page"\` marks the current link.
- 2.5.8 Target size (minimum): links and chevron buttons are 40 px or taller.
- 4.1.2 Name, role, value: the group button exposes \`aria-expanded\`. A rail link keeps its label as the accessible name and as the \`title\`.
- 1.4.10 Reflow: the narrow form fits 320 CSS pixels.
- ARIA pattern: Disclosure Navigation (WAI-ARIA Authoring Practices). Links are native \`a\` elements, and the rail does not hide the label from assistive technology.

## Related items

- [\`primary-navigation\`](?path=/docs/components-navigation-primary-navigation--docs): the main sections, above the section navigation.
- [\`app-header\`](?path=/docs/components-navigation-app-header--docs): sits above the page that holds the side navigation.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): switches views on one page.
- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs): shows the path to the current page.
- [\`tree-view\`](?path=/docs/components-data-display-tree-view--docs): for a hierarchy deeper than 2 levels.`,components:{"cf-side-navigation":{attributes:{collapsed:`collapsed`,label:`label`,open:`open`,toggleLabel:`toggle-label`},defaults:{collapsed:!1,items:[],open:!1}}},events:[`cf-toggle`]}}},eo={name:`Side navigation with a group`,args:{collapsed:!1,items:[{label:`Overview`,href:`#overview`,icon:`home`,current:!0},{label:`Projects`,icon:`folder`,children:[{label:`Active`,href:`#active`},{label:`Archived`,href:`#archived`}]},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Team`,href:`#team`,icon:`users`},{label:`Settings`,href:`#settings`,icon:`settings`}],open:!1,label:`Workspace`,innerHTML:``},parameters:{confection:{tag:`cf-side-navigation`}}},to={name:`Collapsed to icons`,args:{collapsed:!0,items:[{label:`Overview`,href:`#overview`,icon:`home`,current:!0},{label:`Projects`,icon:`folder`,children:[{label:`Active`,href:`#active`},{label:`Archived`,href:`#archived`}]},{label:`Reports`,href:`#reports`,icon:`chart`},{label:`Team`,href:`#team`,icon:`users`},{label:`Settings`,href:`#settings`,icon:`settings`}],open:!1,label:`Workspace`,innerHTML:``},parameters:{confection:{tag:`cf-side-navigation`}}},no={name:`Open with a current item inside the group`,args:{collapsed:!1,items:[{label:`Introduction`,href:`#introduction`},{label:`Setup`,children:[{label:`Install`,href:`#install`,current:!0},{label:`Configure`,href:`#configure`}]},{label:`FAQ`,href:`#faq`}],open:!0,toggleLabel:`In this guide`,innerHTML:``},parameters:{confection:{tag:`cf-side-navigation`}}},ro=[`Sample1`,`Sample2`,`Sample3`],eo.parameters={...eo.parameters,docs:{...eo.parameters?.docs,source:{originalSource:`{
  "name": "Side navigation with a group",
  "args": {
    "collapsed": false,
    "items": [
      {
        "label": "Overview",
        "href": "#overview",
        "icon": "home",
        "current": true
      },
      {
        "label": "Projects",
        "icon": "folder",
        "children": [
          {
            "label": "Active",
            "href": "#active"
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
    "label": "Workspace",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-side-navigation"
    }
  }
}`,...eo.parameters?.docs?.source}}},to.parameters={...to.parameters,docs:{...to.parameters?.docs,source:{originalSource:`{
  "name": "Collapsed to icons",
  "args": {
    "collapsed": true,
    "items": [
      {
        "label": "Overview",
        "href": "#overview",
        "icon": "home",
        "current": true
      },
      {
        "label": "Projects",
        "icon": "folder",
        "children": [
          {
            "label": "Active",
            "href": "#active"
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
    "label": "Workspace",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-side-navigation"
    }
  }
}`,...to.parameters?.docs?.source}}},no.parameters={...no.parameters,docs:{...no.parameters?.docs,source:{originalSource:`{
  "name": "Open with a current item inside the group",
  "args": {
    "collapsed": false,
    "items": [
      {
        "label": "Introduction",
        "href": "#introduction"
      },
      {
        "label": "Setup",
        "children": [
          {
            "label": "Install",
            "href": "#install",
            "current": true
          },
          {
            "label": "Configure",
            "href": "#configure"
          }
        ]
      },
      {
        "label": "FAQ",
        "href": "#faq"
      }
    ],
    "open": true,
    "toggleLabel": "In this guide",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-side-navigation"
    }
  }
}`,...no.parameters?.docs?.source}}}})))()}var ao=t({Sample1:()=>so,Sample2:()=>co,Sample3:()=>lo,__namedExportsOrder:()=>uo,default:()=>oo}),oo,so,co,lo,uo;function es(){return(es=e((()=>{n(),oo={render:r,title:`Components/Navigation/Site identifier`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},account:{control:`text`,name:`account`,description:`The name of the account.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The name that a screen reader says for the block. Left out, it is "Site identifier" in the language of the page.`,table:{category:`Settings`,type:{summary:`string`}}},links:{control:`object`,name:`links`,description:`The links to show, as a list.`,table:{category:`Settings`,type:{summary:`IdentifierLink[]`,detail:`export interface IdentifierLink {
  label: string;
  href: string;
}`},defaultValue:{summary:`[]`}}},product:{control:`text`,name:`product`,description:`The name of the parent or product.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},statement:{control:`text`,name:`statement`,description:`The statement that the site is official.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-site-identifier slot logo":{name:`logo`,description:"An `img` with the logo, supplied by the consumer and used as supplied.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"The site identifier closes a public page with the name of the account, the standard links, and the statement that the site is official. The account name, the product name, and the statement are attributes. The links are the `links` property, an array of `{ label, href }`. The logo is an `img` that the consumer puts in the `logo` slot and uses as supplied.\n\n`<cf-site-identifier>`"}},confection:{guidance:`## When to use

- Close every public Example Company web page with the owner name, the product name when there is one, the standard links, and the official-site statement.
- Place it above the legal line in a [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs).

## When not to use

- Links to site sections and help topics: use the link columns of [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs).
- The top of a page: use [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs).
- Showing a logo alone: the logo is a part the consumer supplies. This item does not draw a logo.

## Content rules

1. The account is "Example Company". The product, when there is one, is the product name, such as "Example Company Services".
2. The 6 links, in this order: About Example Company, Privacy policy, Refund policy, Terms and conditions, Contact us, Accessibility statement. Each link text is its destination name with no verb.
3. The logo alt text is "Example Company".

## Accessibility

- 1.3.1 Info and relationships: the block is a [\`section\`](?path=/docs/components-content-section--docs) with an accessible name, and the links are a list.
- 1.4.3 Contrast (minimum): [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all) in both modes.
- 1.4.1 Use of color: links are underlined.
- 2.4.7 Focus visible: the focus ring is the base focus ring.
- 2.5.8 Target size (minimum): each link is at least 24 CSS pixels tall, and 44 at narrow.
- ARIA pattern: none.

## Related items

- [\`page-footer-block\`](?path=/docs/components-page-page-footer-block--docs): contains this item above its legal line.
- [\`divider\`](?path=/docs/components-content-divider--docs): its brand look marks the top of a page. The identifier does not use it.
- [\`page-header-block\`](?path=/docs/components-page-page-header-block--docs): the top of the page.`,components:{"cf-site-identifier":{attributes:{account:`account`,label:`label`,product:`product`,statement:`statement`},defaults:{account:``,links:[],product:``,statement:``}}},events:[]}}},so={name:`Account, product, and logo`,args:{account:`Example service`,links:[{label:`Privacy`,href:`#privacy`},{label:`Refund policy`,href:`#refunds`},{label:`Terms and conditions`,href:`#terms`},{label:`Contact us`,href:`#contact`},{label:`Accessibility statement`,href:`#accessibility`}],product:`Example hosting`,statement:``,innerHTML:`<svg
  slot="logo"
  width="64"
  height="64"
  viewBox="0 0 64 64"
  role="img"
  aria-label="Example service logo"
>
  <circle cx="32" cy="32" r="28" style="fill: var(--cf-color-text-on-brand)" />
  <circle
    cx="32"
    cy="32"
    r="13"
    style="fill: none; stroke: var(--cf-color-background-brand); stroke-width: 6"
  />
  <circle
    cx="32"
    cy="32"
    r="4"
    style="fill: var(--cf-color-background-brand)"
  />
</svg>`},parameters:{confection:{tag:`cf-site-identifier`}}},co={name:`No product`,args:{account:`Example service`,links:[{label:`Privacy`,href:`#privacy`},{label:`Refund policy`,href:`#refunds`},{label:`Terms and conditions`,href:`#terms`}],product:``,statement:``,innerHTML:`<svg
  slot="logo"
  width="64"
  height="64"
  viewBox="0 0 64 64"
  role="img"
  aria-label="Example service logo"
>
  <rect
    x="8"
    y="8"
    width="48"
    height="48"
    rx="6"
    style="fill: var(--cf-color-text-on-brand)"
  />
  <circle
    cx="32"
    cy="32"
    r="13"
    style="fill: none; stroke: var(--cf-color-background-brand); stroke-width: 6"
  />
  <circle
    cx="32"
    cy="32"
    r="4"
    style="fill: var(--cf-color-background-brand)"
  />
</svg>`},parameters:{confection:{tag:`cf-site-identifier`}}},lo={name:`With a statement and no logo`,args:{account:`Example service`,links:[{label:`Privacy`,href:`#privacy`},{label:`Refund policy`,href:`#refunds`},{label:`Terms and conditions`,href:`#terms`},{label:`Contact us`,href:`#contact`},{label:`Accessibility statement`,href:`#accessibility`}],product:`Example hosting`,statement:`An official example website`,innerHTML:``},parameters:{confection:{tag:`cf-site-identifier`}}},uo=[`Sample1`,`Sample2`,`Sample3`],so.parameters={...so.parameters,docs:{...so.parameters?.docs,source:{originalSource:`{
  "name": "Account, product, and logo",
  "args": {
    "account": "Example service",
    "links": [
      {
        "label": "Privacy",
        "href": "#privacy"
      },
      {
        "label": "Refund policy",
        "href": "#refunds"
      },
      {
        "label": "Terms and conditions",
        "href": "#terms"
      },
      {
        "label": "Contact us",
        "href": "#contact"
      },
      {
        "label": "Accessibility statement",
        "href": "#accessibility"
      }
    ],
    "product": "Example hosting",
    "statement": "",
    "innerHTML": "<svg\\n  slot=\\"logo\\"\\n  width=\\"64\\"\\n  height=\\"64\\"\\n  viewBox=\\"0 0 64 64\\"\\n  role=\\"img\\"\\n  aria-label=\\"Example service logo\\"\\n>\\n  <circle cx=\\"32\\" cy=\\"32\\" r=\\"28\\" style=\\"fill: var(--cf-color-text-on-brand)\\" />\\n  <circle\\n    cx=\\"32\\"\\n    cy=\\"32\\"\\n    r=\\"13\\"\\n    style=\\"fill: none; stroke: var(--cf-color-background-brand); stroke-width: 6\\"\\n  />\\n  <circle\\n    cx=\\"32\\"\\n    cy=\\"32\\"\\n    r=\\"4\\"\\n    style=\\"fill: var(--cf-color-background-brand)\\"\\n  />\\n</svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-site-identifier"
    }
  }
}`,...so.parameters?.docs?.source}}},co.parameters={...co.parameters,docs:{...co.parameters?.docs,source:{originalSource:`{
  "name": "No product",
  "args": {
    "account": "Example service",
    "links": [
      {
        "label": "Privacy",
        "href": "#privacy"
      },
      {
        "label": "Refund policy",
        "href": "#refunds"
      },
      {
        "label": "Terms and conditions",
        "href": "#terms"
      }
    ],
    "product": "",
    "statement": "",
    "innerHTML": "<svg\\n  slot=\\"logo\\"\\n  width=\\"64\\"\\n  height=\\"64\\"\\n  viewBox=\\"0 0 64 64\\"\\n  role=\\"img\\"\\n  aria-label=\\"Example service logo\\"\\n>\\n  <rect\\n    x=\\"8\\"\\n    y=\\"8\\"\\n    width=\\"48\\"\\n    height=\\"48\\"\\n    rx=\\"6\\"\\n    style=\\"fill: var(--cf-color-text-on-brand)\\"\\n  />\\n  <circle\\n    cx=\\"32\\"\\n    cy=\\"32\\"\\n    r=\\"13\\"\\n    style=\\"fill: none; stroke: var(--cf-color-background-brand); stroke-width: 6\\"\\n  />\\n  <circle\\n    cx=\\"32\\"\\n    cy=\\"32\\"\\n    r=\\"4\\"\\n    style=\\"fill: var(--cf-color-background-brand)\\"\\n  />\\n</svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-site-identifier"
    }
  }
}`,...co.parameters?.docs?.source}}},lo.parameters={...lo.parameters,docs:{...lo.parameters?.docs,source:{originalSource:`{
  "name": "With a statement and no logo",
  "args": {
    "account": "Example service",
    "links": [
      {
        "label": "Privacy",
        "href": "#privacy"
      },
      {
        "label": "Refund policy",
        "href": "#refunds"
      },
      {
        "label": "Terms and conditions",
        "href": "#terms"
      },
      {
        "label": "Contact us",
        "href": "#contact"
      },
      {
        "label": "Accessibility statement",
        "href": "#accessibility"
      }
    ],
    "product": "Example hosting",
    "statement": "An official example website",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-site-identifier"
    }
  }
}`,...lo.parameters?.docs?.source}}}})))()}var ts=t({Sample1:()=>rs,Sample2:()=>is,Sample3:()=>as,__namedExportsOrder:()=>os,default:()=>ns}),ns,rs,is,as,os;function ss(){return(ss=e((()=>{n(),ns={render:r,title:`Components/Navigation/Stepper`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},current:{control:`number`,name:`current`,description:`The position of the current step, counted from 1.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`1`}}},errorStep:{control:`number`,name:`errorStep`,description:`The position of the step that has errors, counted from 1. 0 means no step has errors.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},label:{control:`text`,name:`label`,description:'The accessible name of the stepper. Without it, the text `progress` of the language of the page: "Progress" in English.',table:{category:`Settings`,type:{summary:`string`}}},noLinks:{control:`boolean`,name:`noLinks`,description:`Leaves out the links of the completed steps.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},steps:{control:`object`,name:`steps`,description:`Set this array of { label, href } instead of the child tags.`,table:{category:`Settings`,type:{summary:`StepperStep[]`,detail:`export interface StepperStep {
  readonly label: string;
  readonly href: string;
}`},defaultValue:{summary:`[]`}}},vertical:{control:`boolean`,name:`vertical`,description:`Draws the steps one under the other.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-stepper slot ":{name:`default`,description:"The steps, as `cf-stepper-step` tags, in order.",control:!1,table:{category:`Slots`}},"cf-stepper-step href":{control:!1,name:`href`,description:`The address the link opens.`,table:{category:`Settings of cf-stepper-step`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-stepper-step slot ":{name:`default`,description:`The name of the step.`,control:!1,table:{category:`Slots of cf-stepper-step`}}},parameters:{docs:{description:{component:"A stepper shows the steps of a process and where the user is. Each step is a `cf-stepper-step` between the tags. The `current` attribute is the position of the current step: the steps before it are completed and the steps after it have not started. A completed step with an `href` is a link back to it, unless `no-links` is set.\n\n`<cf-stepper>` `<cf-stepper-step>`"}},confection:{guidance:`## When to use

- A form or process has 3 to 7 steps in a fixed order, such as "Request a service project" in 4 steps.
- The user needs to see how far along they are and what is left, on every step.
- A flow such as [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs) or [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs) needs the same step markers on every page.

## When not to use

- The steps can be done in any order, or the user returns to them over days: use [\`task-list\`](?path=/docs/components-data-display-task-list--docs).
- A process has 2 steps, or a single long step: show the text "Step 1 of 2" in an [\`eyebrow-label\`](?path=/docs/components-text-styles-eyebrow-label--docs).
- The user switches between views of the same content: use [\`tabs\`](?path=/docs/components-navigation-tabs--docs).
- Only a share of work done matters, not the names of the steps: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs).
- The page is a record of what already happened, such as a request history: use [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs).

## Content rules

1. A label is a noun phrase of 1 to 3 words that names what the user does in the step: "Project details", "Budget", "Review".
2. Use sentence case and no final period.
3. The labels match the headings of the pages they name.
4. The status uses the fixed words: "Completed", "Current step", "Not started", "Has errors".
5. The number in a marker is the position of the step. Numbers start at 1.
6. Name the whole flow with an \`aria-label\` on the list: "Request a service project progress".

## Accessibility

- 1.3.1 Info and relationships: the stepper is an ordered list with an accessible name. The current step has \`aria-current="step"\`.
- 1.4.1 Use of color: each state has its own marker shape and its own status word.
- 1.4.3 Contrast (minimum): label and status text meet 4.5:1 in every state in both modes.
- 1.4.11 Non-text contrast: markers and connectors meet 3:1 against the surface.
- 2.4.7 Focus visible: the focus ring on a link meets 3:1.
- 2.5.8 Target size (minimum): a link is at least 24 px tall.
- 4.1.2 Name, role, value: the marker content is decorative. The label and status carry the name and the state.
- ARIA pattern: None.

## Related items

- [\`approval-flow\`](?path=/docs/components-page-approval-flow--docs): the same markers on a record of a request.
- [\`multi-step-form\`](?path=/docs/components-page-multi-step-form--docs): the layout that shows a stepper at the top of each step.
- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): a share of work done, with no step names.
- [\`task-list\`](?path=/docs/components-data-display-task-list--docs): steps in any order.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): peer views, not a sequence.`,components:{"cf-stepper":{attributes:{current:`current`,errorStep:`error-step`,label:`label`,noLinks:`no-links`,vertical:`vertical`},defaults:{current:1,errorStep:0,noLinks:!1,steps:[],vertical:!1}},"cf-stepper-step":{attributes:{href:`href`},defaults:{href:``}}},events:[]}}},rs={name:`Steps as a setting, second step current`,args:{current:2,errorStep:0,noLinks:!1,steps:[{label:`Details`,href:`#details`},{label:`Documents`,href:`#documents`},{label:`Review`,href:`#review`},{label:`Payment`,href:`#payment`}],vertical:!1,innerHTML:``},parameters:{confection:{tag:`cf-stepper`}}},is={name:`Vertical steps as items, one with an error`,args:{current:3,errorStep:2,noLinks:!1,steps:[],vertical:!0,label:`Application progress`,innerHTML:`<cf-stepper-step href="#account">Account</cf-stepper-step>
<cf-stepper-step href="#profile">Profile</cf-stepper-step>
<cf-stepper-step href="#confirm">Confirm</cf-stepper-step>`},parameters:{confection:{tag:`cf-stepper`}}},as={name:`Steps without links`,args:{current:3,errorStep:0,noLinks:!0,steps:[{label:`Details`,href:`#details`},{label:`Documents`,href:`#documents`},{label:`Review`,href:`#review`},{label:`Payment`,href:`#payment`}],vertical:!1,innerHTML:``},parameters:{confection:{tag:`cf-stepper`}}},os=[`Sample1`,`Sample2`,`Sample3`],rs.parameters={...rs.parameters,docs:{...rs.parameters?.docs,source:{originalSource:`{
  "name": "Steps as a setting, second step current",
  "args": {
    "current": 2,
    "errorStep": 0,
    "noLinks": false,
    "steps": [
      {
        "label": "Details",
        "href": "#details"
      },
      {
        "label": "Documents",
        "href": "#documents"
      },
      {
        "label": "Review",
        "href": "#review"
      },
      {
        "label": "Payment",
        "href": "#payment"
      }
    ],
    "vertical": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stepper"
    }
  }
}`,...rs.parameters?.docs?.source}}},is.parameters={...is.parameters,docs:{...is.parameters?.docs,source:{originalSource:`{
  "name": "Vertical steps as items, one with an error",
  "args": {
    "current": 3,
    "errorStep": 2,
    "noLinks": false,
    "steps": [],
    "vertical": true,
    "label": "Application progress",
    "innerHTML": "<cf-stepper-step href=\\"#account\\">Account</cf-stepper-step>\\n<cf-stepper-step href=\\"#profile\\">Profile</cf-stepper-step>\\n<cf-stepper-step href=\\"#confirm\\">Confirm</cf-stepper-step>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-stepper"
    }
  }
}`,...is.parameters?.docs?.source}}},as.parameters={...as.parameters,docs:{...as.parameters?.docs,source:{originalSource:`{
  "name": "Steps without links",
  "args": {
    "current": 3,
    "errorStep": 0,
    "noLinks": true,
    "steps": [
      {
        "label": "Details",
        "href": "#details"
      },
      {
        "label": "Documents",
        "href": "#documents"
      },
      {
        "label": "Review",
        "href": "#review"
      },
      {
        "label": "Payment",
        "href": "#payment"
      }
    ],
    "vertical": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-stepper"
    }
  }
}`,...as.parameters?.docs?.source}}}})))()}var cs=t({Sample1:()=>us,Sample2:()=>ds,Sample3:()=>ec,__namedExportsOrder:()=>tc,default:()=>ls}),ls,us,ds,ec,tc;function nc(){return(nc=e((()=>{n(),ls={render:r,title:`Components/Navigation/Tabs`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`The accessible name of the list of tabs.`,table:{category:`Settings`,type:{summary:`string`}}},orientation:{control:`select`,options:[`horizontal`,`vertical`],name:`orientation`,description:`Where the tabs stand: horizontal, in a row above the panel, or vertical, in a column beside it. In a narrow space the column stands above the panel.`,table:{category:`Settings`,type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:`"horizontal"`}}},selected:{control:`number`,name:`selected`,description:`The position of the selected tab, counted from 0.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},variant:{control:`select`,options:[`default`,`contained`],name:`variant`,description:`The look of the tabs and their panels: default or contained.`,table:{category:`Settings`,type:{summary:`'default' | 'contained'`},defaultValue:{summary:`"default"`}}},"cf-tabs slot ":{name:`default`,description:"The `cf-tabs-panel` elements.",control:!1,table:{category:`Slots`}},"cf-tabs event cf-tab-change":{name:`cf-tab-change`,description:"When the user selects a tab. `detail.index` is the zero-based index of the new tab.",control:!1,table:{category:`Events`,type:{summary:`{ index: number; }`}}},"cf-tabs-panel badge":{control:!1,name:`badge`,description:`A count after the label of the tab.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`string`}}},"cf-tabs-panel disabled":{control:!1,name:`disabled`,description:`Turns the tab off: it cannot be used and the keyboard skips it.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},"cf-tabs-panel iconStart":{control:!1,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconStart`,description:`An icon before the label of the tab.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "heading" | "key" | "document" | "external" | "history" | "sort" | "accessibility" | "activity" | "chart" | "columns" | "emergency" | "gauge" | "help" | "language" | "save" | "settings" | "share" | "target" | "repeat" | "bold" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "more-horizontal" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "bell" | "lock" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "undo" | "redo" | "refresh" | "sync" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "mute" | "headphones" | "book" | "tag" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "shuffle" | "italic" | "underline" | "strikethrough" | "list" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "hourglass"`}}},"cf-tabs-panel label":{control:!1,name:`label`,description:`The text of the tab that shows the panel.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`string`}}},"cf-tabs-panel variant":{control:!1,options:[`default`,`contained`],name:`variant`,description:`The look of the panel: default or contained.`,table:{category:`Settings of cf-tabs-panel`,type:{summary:`'default' | 'contained'`},defaultValue:{summary:`"default"`}}},"cf-tabs-panel slot ":{name:`default`,description:`The panel content.`,control:!1,table:{category:`Slots of cf-tabs-panel`}}},parameters:{docs:{description:{component:"A set of tabs that switch between panels of related content. Put one `cf-tabs-panel` for each tab inside it.\n\n`<cf-tabs>` `<cf-tabs-panel>`"}},confection:{guidance:`## When to use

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

## Related items

- [\`breadcrumb\`](?path=/docs/components-navigation-breadcrumb--docs): shows where the page sits in the site.
- [\`link\`](?path=/docs/components-actions-link--docs): navigation between separate pages.
- [\`button-group\`](?path=/docs/components-actions-button-group--docs) with \`selection\`: a choice that changes how one body of content is shown.
- [\`accordion\`](?path=/docs/components-data-display-accordion--docs): panels the user opens one by one.
- [\`card\`](?path=/docs/components-cards-card--docs): the contained variant sits on a card header.`,components:{"cf-tabs":{attributes:{label:`label`,orientation:`orientation`,selected:`selected`,variant:`variant`},defaults:{orientation:`horizontal`,selected:0,variant:`default`}},"cf-tabs-panel":{attributes:{badge:`badge`,disabled:`disabled`,iconStart:`icon-start`,label:`label`,variant:`variant`},defaults:{disabled:!1,variant:`default`}}},events:[`cf-tab-change`]}}},us={name:`Default tabs`,args:{orientation:`horizontal`,selected:0,variant:`default`,label:`Project sections`,innerHTML:`<cf-tabs-panel label="Overview">A summary of the project.</cf-tabs-panel>
<cf-tabs-panel label="Activity">Recent changes by the team.</cf-tabs-panel>
<cf-tabs-panel label="Files">Documents and exports.</cf-tabs-panel>`},parameters:{confection:{tag:`cf-tabs`}}},ds={name:`Contained tabs with a count and a tab that is not available`,args:{orientation:`horizontal`,selected:0,variant:`contained`,innerHTML:`<cf-tabs-panel label="Inbox" badge="12">Twelve new messages.</cf-tabs-panel>
<cf-tabs-panel label="Sent">Messages you sent.</cf-tabs-panel>
<cf-tabs-panel label="Archive" disabled>Nothing here.</cf-tabs-panel>`},parameters:{confection:{tag:`cf-tabs`}}},ec={name:`Vertical tabs with icons, second tab selected`,args:{orientation:`vertical`,selected:1,variant:`default`,label:`Settings`,innerHTML:`<cf-tabs-panel label="General" icon-start="settings">Name and language.</cf-tabs-panel>
<cf-tabs-panel label="Notifications" icon-start="bell" badge="3">Email and alerts.</cf-tabs-panel>
<cf-tabs-panel label="Security" icon-start="lock">Password and sign in.</cf-tabs-panel>
<cf-tabs-panel label="Billing" icon-start="credit-card">Plan and invoices.</cf-tabs-panel>`},parameters:{confection:{tag:`cf-tabs`}}},tc=[`Sample1`,`Sample2`,`Sample3`],us.parameters={...us.parameters,docs:{...us.parameters?.docs,source:{originalSource:`{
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
}`,...us.parameters?.docs?.source}}},ds.parameters={...ds.parameters,docs:{...ds.parameters?.docs,source:{originalSource:`{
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
}`,...ds.parameters?.docs?.source}}},ec.parameters={...ec.parameters,docs:{...ec.parameters?.docs,source:{originalSource:`{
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
}`,...ec.parameters?.docs?.source}}}})))()}var rc=t({Sample1:()=>ac,Sample2:()=>oc,Sample3:()=>sc,__namedExportsOrder:()=>cc,default:()=>ic}),ic,ac,oc,sc,cc;function lc(){return(lc=e((()=>{n(),ic={render:r,title:`Components/Navigation/Theme toggle`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},compact:{control:`boolean`,name:`compact`,description:`Hides the legend and draws the options closer together.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:'The text of the legend. Without it, the text `theme` of the language of the page: "Theme" in English.',table:{category:`Settings`,type:{summary:`string`}}},storageKey:{control:`text`,name:`storageKey`,description:`The key under which the choice is kept in the browser.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"cf-theme"`}}},value:{control:`text`,name:`value`,description:`The chosen theme: light, dark, or system.`,table:{category:`Settings`,type:{summary:`'' | ThemeChoice`,detail:`export type ThemeChoice = 'light' | 'dark' | 'system';`},defaultValue:{summary:`""`}}},"cf-theme-toggle event cf-theme-change":{name:`cf-theme-change`,description:"The theme changed. `detail.value` is `light`, `dark`, or `system`. `detail.resolved` is `light` or `dark`, the theme in effect.",control:!1,table:{category:`Events`,type:{summary:`{ value: ThemeChoice; resolved: "dark" | "light"; }`}}}},parameters:{docs:{description:{component:'A group of 3 choices that sets the page theme: light, dark, or the setting of the device. It sets `data-theme` on the `html` element (for "System" it removes it, or sets `system` when the config of the library has dark as its default) and saves the choice in `localStorage`.\n\n`<cf-theme-toggle>`'}},confection:{guidance:`## When to use

- An application supports the light and dark themes of the design system and lets each person choose, such as in the settings screen or the app header.
- A person with a dark device setting needs to override it for one application.

## When not to use

- An on and off setting that is not a theme: use [\`switch\`](?path=/docs/components-inputs-switch--docs).
- The application supports only one theme: show nothing.
- The choice is a list of more than 3 values: use [\`select\`](?path=/docs/components-inputs-select--docs) or [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs).
- The page is a document that is printed or sent: documents follow the light theme.

## Content rules

1. The legend is "Theme". The options are "Light", "Dark", and "System".
2. Do not name the options with icons alone.
3. The text is sentence case and has no final period.
4. A settings screen adds a hint: "System follows the setting of your device."

## Accessibility

- 1.4.1 Use of color: the selected option has a check icon and a filled background.
- 1.4.3 Contrast (minimum): option text meets 4.5:1 in every state in both themes.
- 1.4.11 Non-text contrast: the group border and the selected fill meet 3:1.
- 2.1.1 Keyboard: the arrow keys and Space work.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): every option is at least 40 px tall.
- 3.2.2 On input: choosing an option changes the theme and nothing else.
- 4.1.2 Name, role, value: the group is a \`fieldset\` with a legend. Each option is a native radio.
- ARIA pattern: Radio Group (native).

## Related items

- [\`radio-group\`](?path=/docs/components-inputs-radio-group--docs), [\`switch\`](?path=/docs/components-inputs-switch--docs): the controls it is built from in behavior.
- [\`app-header\`](?path=/docs/components-navigation-app-header--docs): the compact form sits in the header.
- [\`settings-screen\`](?path=/docs/components-screen-settings-screen--docs): the default form sits in the appearance section.`,components:{"cf-theme-toggle":{attributes:{compact:`compact`,label:`label`,storageKey:`storage-key`,value:`value`},defaults:{compact:!1,storageKey:`cf-theme`,value:``}}},events:[`cf-theme-change`]}}},ac={name:`Light theme selected`,args:{compact:!1,storageKey:`sample-theme-light`,value:`light`,innerHTML:``},parameters:{confection:{tag:`cf-theme-toggle`}}},oc={name:`System theme with a custom label`,args:{compact:!1,storageKey:`sample-theme-system`,value:`system`,label:`Color theme`,innerHTML:``},parameters:{confection:{tag:`cf-theme-toggle`}}},sc={name:`Compact with dark selected`,args:{compact:!0,storageKey:`sample-theme-dark`,value:`dark`,innerHTML:``},parameters:{confection:{tag:`cf-theme-toggle`}}},cc=[`Sample1`,`Sample2`,`Sample3`],ac.parameters={...ac.parameters,docs:{...ac.parameters?.docs,source:{originalSource:`{
  "name": "Light theme selected",
  "args": {
    "compact": false,
    "storageKey": "sample-theme-light",
    "value": "light",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-theme-toggle"
    }
  }
}`,...ac.parameters?.docs?.source}}},oc.parameters={...oc.parameters,docs:{...oc.parameters?.docs,source:{originalSource:`{
  "name": "System theme with a custom label",
  "args": {
    "compact": false,
    "storageKey": "sample-theme-system",
    "value": "system",
    "label": "Color theme",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-theme-toggle"
    }
  }
}`,...oc.parameters?.docs?.source}}},sc.parameters={...sc.parameters,docs:{...sc.parameters?.docs,source:{originalSource:`{
  "name": "Compact with dark selected",
  "args": {
    "compact": true,
    "storageKey": "sample-theme-dark",
    "value": "dark",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-theme-toggle"
    }
  }
}`,...sc.parameters?.docs?.source}}}})))()}var uc=t({Sample1:()=>el,Sample2:()=>tl,Sample3:()=>nl,__namedExportsOrder:()=>rl,default:()=>dc}),dc,el,tl,nl,rl;function il(){return(il=e((()=>{n(),dc={render:r,title:`Components/Navigation/User menu`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},account:{control:`text`,name:`account`,description:`The account of the signed-in person, shown under the name in the menu.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},align:{control:`select`,options:[`start`,`end`],name:`align`,description:`The edge of the trigger that the menu lines up with: start or end.`,table:{category:`Settings`,type:{summary:`MenuAlign`,detail:`export type MenuAlign = 'start' | 'end';`},defaultValue:{summary:`"end"`}}},avatarOnly:{control:`boolean`,name:`avatarOnly`,description:`Hides the name beside the avatar. The name stays as the accessible name.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},disabled:{control:`boolean`,name:`disabled`,description:`Turns the menu off: it cannot be used and the keyboard skips it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},iconOnly:{control:`boolean`,name:`iconOnly`,description:`Shows an icon in place of the label. The label stays as the accessible name.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},items:{control:`object`,name:`items`,description:`The entries to show, as a list.`,table:{category:`Settings`,type:{summary:`DropdownMenuItem[]`,detail:`export interface DropdownMenuItem extends DropdownMenuEntry {
  items?: DropdownMenuEntry[];
}`},defaultValue:{summary:`[{"label":"settings","value":"settings"},{"label":"signOut","value":"sign-out","divider":true}]`}}},label:{control:`text`,name:`label`,description:'The text of the button that opens the menu. Without it, the text `actions` of the language of the page: "Actions" in English.',table:{category:`Settings`,type:{summary:`string`}}},name:{control:`text`,name:`name`,description:`The name of the signed-in person. The initials and the identity block come from it.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},open:{control:`boolean`,name:`open`,description:`Whether the menu is open.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the button that opens the menu: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},variant:{control:`select`,options:[`primary`,`secondary`,`tertiary`],name:`variant`,description:`The look of the button that opens the menu: primary, secondary, or tertiary.`,table:{category:`Settings`,type:{summary:`MenuButtonVariant`,detail:`export type MenuButtonVariant = 'primary' | 'secondary' | 'tertiary';`},defaultValue:{summary:`"tertiary"`}}},"cf-user-menu event cf-select":{name:`cf-select`,description:"When the user chooses an item. `detail.value` is the item's `value`, or its `label` when it has no value. `detail.checked` says whether an item with a `type` is now checked.",control:!1,table:{category:`Events`,type:{summary:`MenuChoice`}}}},parameters:{docs:{description:{component:"The account button of the app header. It opens a menu with the name and account of the signed-in person and their account actions. It extends [`cf-dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) and follows the Menu Button pattern of the WAI-ARIA Authoring Practices.\n\n`<cf-user-menu>`"}},confection:{guidance:`## When to use

- An application with sign-in shows who is signed in and offers "Settings" and "Sign out" in the app header.
- The person belongs to an account and the page needs to say which one.

## When not to use

- The site is public and has no sign-in: show a "Sign in" link.
- The menu holds actions on page content: use [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs).
- The menu holds site navigation: use [\`menu-button\`](?path=/docs/components-navigation-menu-button--docs).
- The page needs a profile page with many details: link to a profile page from an item.

## Content rules

1. The name is the full name of the person: "Dana Ortiz".
2. The account is the full name of the account: "Harbor Supply Company".
3. Items are "Settings" and "Sign out". An application adds at most 3 more, each a verb or a page name.
4. The accessible name of the trigger is the name followed by ", account menu".

## Accessibility

- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes. Initials on the avatar meet 4.5:1.
- 1.4.1 Use of color: the avatar carries initials, and the name is text.
- 2.1.1 Keyboard: every item works from the keyboard.
- 2.4.3 Focus order: focus moves into the menu on open and back to the trigger on Escape and on choosing an item.
- 2.5.3 Label in name: the accessible name contains the visible name.
- 2.5.8 Target size (minimum): the trigger and every item are at least 40 px tall.
- 4.1.2 Name, role, value: the trigger sets \`aria-haspopup="menu"\`, \`aria-expanded\`, and \`aria-controls\`. The menu is named by the trigger.
- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).

## Related items

- [\`dropdown-menu\`](?path=/docs/components-navigation-dropdown-menu--docs), [\`menu-button\`](?path=/docs/components-navigation-menu-button--docs): the menus it builds on.
- [\`app-header\`](?path=/docs/components-navigation-app-header--docs): the header that holds it, at the end edge.`,components:{"cf-user-menu":{attributes:{account:`account`,align:`align`,avatarOnly:`avatar-only`,disabled:`disabled`,iconOnly:`icon-only`,label:`label`,name:`name`,open:`open`,size:`size`,variant:`variant`},defaults:{account:``,align:`end`,avatarOnly:!1,disabled:!1,iconOnly:!1,items:[{label:`settings`,value:`settings`},{label:`signOut`,value:`sign-out`,divider:!0}],name:``,open:!1,size:`md`,variant:`tertiary`}}},events:[`cf-select`]}}},el={name:`Menu open with name and account`,args:{account:`Records team`,align:`end`,avatarOnly:!1,disabled:!1,iconOnly:!1,items:[{label:`Profile`,value:`profile`,icon:`person`},{label:`Settings`,value:`settings`,icon:`settings`},{label:`Help`,value:`help`,icon:`help`},{label:`Sign out`,value:`sign-out`,icon:`log-out`,divider:!0}],name:`Jordan Rivera`,open:!0,size:`md`,variant:`tertiary`,innerHTML:``},parameters:{confection:{tag:`cf-user-menu`}}},tl={name:`Avatar only, open`,args:{account:`storefront-prod`,align:`end`,avatarOnly:!0,disabled:!1,iconOnly:!1,items:[{label:`settings`,value:`settings`},{label:`signOut`,value:`sign-out`,divider:!0}],name:`Sam Patel`,open:!0,size:`md`,variant:`tertiary`,innerHTML:``},parameters:{confection:{tag:`cf-user-menu`}}},nl={name:`Closed with the default actions`,args:{account:`Operations`,align:`end`,avatarOnly:!1,disabled:!1,iconOnly:!1,items:[{label:`settings`,value:`settings`},{label:`signOut`,value:`sign-out`,divider:!0}],name:`Alex Morgan`,open:!1,size:`md`,variant:`tertiary`,innerHTML:``},parameters:{confection:{tag:`cf-user-menu`}}},rl=[`Sample1`,`Sample2`,`Sample3`],el.parameters={...el.parameters,docs:{...el.parameters?.docs,source:{originalSource:`{
  "name": "Menu open with name and account",
  "args": {
    "account": "Records team",
    "align": "end",
    "avatarOnly": false,
    "disabled": false,
    "iconOnly": false,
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
        "label": "Help",
        "value": "help",
        "icon": "help"
      },
      {
        "label": "Sign out",
        "value": "sign-out",
        "icon": "log-out",
        "divider": true
      }
    ],
    "name": "Jordan Rivera",
    "open": true,
    "size": "md",
    "variant": "tertiary",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-user-menu"
    }
  }
}`,...el.parameters?.docs?.source}}},tl.parameters={...tl.parameters,docs:{...tl.parameters?.docs,source:{originalSource:`{
  "name": "Avatar only, open",
  "args": {
    "account": "storefront-prod",
    "align": "end",
    "avatarOnly": true,
    "disabled": false,
    "iconOnly": false,
    "items": [
      {
        "label": "settings",
        "value": "settings"
      },
      {
        "label": "signOut",
        "value": "sign-out",
        "divider": true
      }
    ],
    "name": "Sam Patel",
    "open": true,
    "size": "md",
    "variant": "tertiary",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-user-menu"
    }
  }
}`,...tl.parameters?.docs?.source}}},nl.parameters={...nl.parameters,docs:{...nl.parameters?.docs,source:{originalSource:`{
  "name": "Closed with the default actions",
  "args": {
    "account": "Operations",
    "align": "end",
    "avatarOnly": false,
    "disabled": false,
    "iconOnly": false,
    "items": [
      {
        "label": "settings",
        "value": "settings"
      },
      {
        "label": "signOut",
        "value": "sign-out",
        "divider": true
      }
    ],
    "name": "Alex Morgan",
    "open": false,
    "size": "md",
    "variant": "tertiary",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-user-menu"
    }
  }
}`,...nl.parameters?.docs?.source}}}})))()}export{ee as app_footer_stories_exports,ie as app_header_stories_exports,ce as back_link_stories_exports,et as bottom_navigation_stories_exports,it as breadcrumb_stories_exports,ct as command_palette_stories_exports,en as context_menu_stories_exports,an as dropdown_menu_stories_exports,ln as exit_this_page_stories_exports,tr as global_search_stories_exports,ar as in_page_navigation_stories_exports,re as init_app_footer_stories,se as init_app_header_stories,de as init_back_link_stories,rt as init_bottom_navigation_stories,st as init_breadcrumb_stories,dt as init_command_palette_stories,rn as init_context_menu_stories,cn as init_dropdown_menu_stories,er as init_exit_this_page_stories,ir as init_global_search_stories,cr as init_in_page_navigation_stories,ei as init_language_selector_stories,ai as init_menu_button_stories,li as init_menubar_stories,ta as init_pagination_stories,aa as init_previous_and_next_pager_stories,la as init_primary_navigation_stories,io as init_side_navigation_stories,es as init_site_identifier_stories,ss as init_stepper_stories,nc as init_tabs_stories,lc as init_theme_toggle_stories,il as init_user_menu_stories,lr as language_selector_stories_exports,ti as menu_button_stories_exports,oi as menubar_stories_exports,ui as pagination_stories_exports,na as previous_and_next_pager_stories_exports,oa as primary_navigation_stories_exports,ua as side_navigation_stories_exports,ao as site_identifier_stories_exports,ts as stepper_stories_exports,cs as tabs_stories_exports,rc as theme_toggle_stories_exports,uc as user_menu_stories_exports};