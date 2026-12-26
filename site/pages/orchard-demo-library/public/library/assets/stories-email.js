import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_U3SVJJFR as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,title:`Components/Email/Email footer with legal text`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An email footer is the last block of an email: the reason the recipient got it, the account name and address, links, and the legal text.

\`.cf-email-footer-with-legal-text\``}},confection:{guidance:'## When to use\n\n- The end of every email built from `single-column-email`, `announcement-email`, `alert-email`, and `digest-email`.\n\n## When not to use\n\n- The footer of a web page: use `page-footer-block` or `app-footer`.\n- The footer of a printed page: use `running-header-and-footer`.\n- A line that lets the recipient stop the messages: use `unsubscribe-line`, which follows the footer.\n\n## Content rules\n\n1. The reason says why the recipient got the email: "You received this email because you are a project owner in the Example Company Greenfield service organization."\n2. The account is the full name of the account. The address is the street address, city, state, and ZIP code.\n3. Link text names its destination: "View in browser", "Privacy policy". Never "click here".\n4. The legal text states who may read the message, and what to do after a mistaken delivery. It is at most 3 sentences.\n5. A reply mailbox of the sending team appears in the `reason` or the `legal` text.\n\n## Accessibility\n\n- 1.4.3 Contrast (minimum): 4.5:1 in light and dark. The secondary text and the links meet it on the subtle surface.\n- 1.4.1 Use of color: links are underlined.\n- 2.4.4 Link purpose: each link text states its destination.\n- 1.3.1 Info and relationships: the layout tables have `role="presentation"`. The footer is paragraphs.\n- 2.5.8 Target size (minimum): links in a stacked list are at least 44 px tall in the narrow range.\n- ARIA pattern: none.\n\n## Related items\n\n- `single-column-email`, `announcement-email`, `alert-email`, `digest-email`: the layouts that use the footer.\n- `unsubscribe-line`: the line after the footer in an email that is not a service message.\n- `email-header-band`: the top of the email.\n- `link`: the style of the links.',components:{},events:[]}}},o={name:`Reason, address, links, and legal text`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><table role="presentation" width="100%" cellpadding="32" cellspacing="0" border="0"><tr><td><p class="cf-body-text">The message ends here. The footer follows.</p></td></tr></table></td></tr><tr><td class="cf-email-footer-with-legal-text"><p class="cf-email-footer-with-legal-text__reason">You received this email because you are a project owner in the cloud platform organization.</p><p class="cf-email-footer-with-legal-text__account">Example service</p><p class="cf-email-footer-with-legal-text__address">100 Example Street, Exampleville, EX 00000</p><p class="cf-email-footer-with-legal-text__links"><a class="cf-email-footer-with-legal-text__link" href="#footer-link">View in browser</a><span class="cf-email-footer-with-legal-text__separator" aria-hidden="true">|</span><a class="cf-email-footer-with-legal-text__link" href="#footer-link">Privacy policy</a><span class="cf-email-footer-with-legal-text__separator" aria-hidden="true">|</span><a class="cf-email-footer-with-legal-text__link" href="#footer-link">Contact the team</a></p><p class="cf-email-footer-with-legal-text__legal">This message is for the named recipients and may contain confidential information. If you received it by mistake, tell the sender and delete it.</p></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s={name:`Without links`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><table role="presentation" width="100%" cellpadding="32" cellspacing="0" border="0"><tr><td><p class="cf-body-text">The message ends here. The footer follows.</p></td></tr></table></td></tr><tr><td class="cf-email-footer-with-legal-text"><p class="cf-email-footer-with-legal-text__reason">You received this alert because you are listed as a contact for the search service.</p><p class="cf-email-footer-with-legal-text__account">Example service</p><p class="cf-email-footer-with-legal-text__address">100 Example Street, Exampleville, EX 00000</p><p class="cf-email-footer-with-legal-text__legal">This message is for the named recipients and may contain confidential information. If you received it by mistake, tell the sender and delete it.</p></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c={name:`Footer at the end of an alert`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-brand-band"></div></td></tr><tr><td class="cf-email-header-band"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="cf-email-header-band__account">Example service</td></tr></table></td></tr><tr><td><table role="presentation" width="100%" cellpadding="32" cellspacing="0" border="0"><tr><td><div class="cf-stack"><p class="cf-eyebrow-label">Alert</p><h1 class="cf-heading cf-heading--headline-sm">Records search was unavailable from 14:05 to 14:40 UTC</h1><p class="cf-body-text">A configuration change blocked sign-in. The service is working again. No data was lost.</p></div></td></tr></table></td></tr><tr><td class="cf-email-footer-with-legal-text"><p class="cf-email-footer-with-legal-text__reason">You received this alert because you are listed as a contact. Manage your contacts at the link below.</p><p class="cf-email-footer-with-legal-text__account">Example service</p><p class="cf-email-footer-with-legal-text__address">100 Example Street, Exampleville, EX 00000</p><p class="cf-email-footer-with-legal-text__links"><a class="cf-email-footer-with-legal-text__link" href="#footer-link">Manage contacts</a><span class="cf-email-footer-with-legal-text__separator" aria-hidden="true">|</span><a class="cf-email-footer-with-legal-text__link" href="#footer-link">View in browser</a></p><p class="cf-email-footer-with-legal-text__legal">This message is for the named recipients and may contain confidential information. If you received it by mistake, tell the sender and delete it.</p></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Reason, address, links, and legal text",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"32\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><p class=\\"cf-body-text\\">The message ends here. The footer follows.</p></td></tr></table></td></tr><tr><td class=\\"cf-email-footer-with-legal-text\\"><p class=\\"cf-email-footer-with-legal-text__reason\\">You received this email because you are a project owner in the cloud platform organization.</p><p class=\\"cf-email-footer-with-legal-text__account\\">Example service</p><p class=\\"cf-email-footer-with-legal-text__address\\">100 Example Street, Exampleville, EX 00000</p><p class=\\"cf-email-footer-with-legal-text__links\\"><a class=\\"cf-email-footer-with-legal-text__link\\" href=\\"#footer-link\\">View in browser</a><span class=\\"cf-email-footer-with-legal-text__separator\\" aria-hidden=\\"true\\">|</span><a class=\\"cf-email-footer-with-legal-text__link\\" href=\\"#footer-link\\">Privacy policy</a><span class=\\"cf-email-footer-with-legal-text__separator\\" aria-hidden=\\"true\\">|</span><a class=\\"cf-email-footer-with-legal-text__link\\" href=\\"#footer-link\\">Contact the team</a></p><p class=\\"cf-email-footer-with-legal-text__legal\\">This message is for the named recipients and may contain confidential information. If you received it by mistake, tell the sender and delete it.</p></td></tr></table></div></td></tr></table></div></div>"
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
  "name": "Without links",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"32\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><p class=\\"cf-body-text\\">The message ends here. The footer follows.</p></td></tr></table></td></tr><tr><td class=\\"cf-email-footer-with-legal-text\\"><p class=\\"cf-email-footer-with-legal-text__reason\\">You received this alert because you are listed as a contact for the search service.</p><p class=\\"cf-email-footer-with-legal-text__account\\">Example service</p><p class=\\"cf-email-footer-with-legal-text__address\\">100 Example Street, Exampleville, EX 00000</p><p class=\\"cf-email-footer-with-legal-text__legal\\">This message is for the named recipients and may contain confidential information. If you received it by mistake, tell the sender and delete it.</p></td></tr></table></div></td></tr></table></div></div>"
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
  "name": "Footer at the end of an alert",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-brand-band\\"></div></td></tr><tr><td class=\\"cf-email-header-band\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td class=\\"cf-email-header-band__account\\">Example service</td></tr></table></td></tr><tr><td><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"32\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-stack\\"><p class=\\"cf-eyebrow-label\\">Alert</p><h1 class=\\"cf-heading cf-heading--headline-sm\\">Records search was unavailable from 14:05 to 14:40 UTC</h1><p class=\\"cf-body-text\\">A configuration change blocked sign-in. The service is working again. No data was lost.</p></div></td></tr></table></td></tr><tr><td class=\\"cf-email-footer-with-legal-text\\"><p class=\\"cf-email-footer-with-legal-text__reason\\">You received this alert because you are listed as a contact. Manage your contacts at the link below.</p><p class=\\"cf-email-footer-with-legal-text__account\\">Example service</p><p class=\\"cf-email-footer-with-legal-text__address\\">100 Example Street, Exampleville, EX 00000</p><p class=\\"cf-email-footer-with-legal-text__links\\"><a class=\\"cf-email-footer-with-legal-text__link\\" href=\\"#footer-link\\">Manage contacts</a><span class=\\"cf-email-footer-with-legal-text__separator\\" aria-hidden=\\"true\\">|</span><a class=\\"cf-email-footer-with-legal-text__link\\" href=\\"#footer-link\\">View in browser</a></p><p class=\\"cf-email-footer-with-legal-text__legal\\">This message is for the named recipients and may contain confidential information. If you received it by mistake, tell the sender and delete it.</p></td></tr></table></div></td></tr></table></div></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,title:`Components/Email/Email header band`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An email header band is the cell in the brand color at the top of an email that holds the logo and the account name.

\`.cf-email-header-band\``}},confection:{guidance:'## When to use\n\n- The top of every email built from `single-column-email`, `announcement-email`, `alert-email`, and `digest-email`.\n\n## When not to use\n\n- The top of a web page: use `site-identifier` or `app-header`.\n- The top of a printed document: use `document-title-block`.\n- The 4 color stripe above the band: use the brand band row of the email layout.\n\n## Content rules\n\n1. The account name is the full official name: "Harbor Supply Company", "Example Company".\n2. The logo `alt` text states the account name, or "Example Company" for a message from Example Company itself.\n3. The band holds no link, no date, and no other text.\n\n## Accessibility\n\n- 1.1.1 Non-text content: the logo has alt text. With images off, the account name and the blue cell still identify the sender.\n- 1.4.3 Contrast (minimum): white text on brand blue meets 4.5:1.\n- 1.3.1 Info and relationships: the layout tables have `role="presentation"`.\n- ARIA pattern: none.\n\n## Related items\n\n- `single-column-email`, `announcement-email`, `alert-email`, `digest-email`: the layouts that use the band.\n- `email-preheader`: the hidden text before the band.\n- `email-footer-with-legal-text`: the end of the email.\n- `site-identifier`: the web form of an account identity block.\n- `brand-band`: the web form of the 4 color stripe.',components:{},events:[]}}},p={name:`Account name only`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-brand-band"></div></td></tr><tr><td class="cf-email-header-band"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="cf-email-header-band__account">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m={name:`Account name with a logo`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-brand-band"></div></td></tr><tr><td class="cf-email-header-band"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="cf-email-header-band__logo" width="180"><svg class="cf-email-header-band__logo-image" width="180" height="62" viewBox="0 0 180 62" role="img" aria-label="Example service logo"><rect x="2" y="11" width="40" height="40" rx="8" style="fill: var(--cf-color-text-on-brand)"></rect><path d="M12 31 L20 39 L33 23" fill="none" stroke="var(--cf-color-background-brand)" stroke-width="5"></path><text x="52" y="38" style="fill: var(--cf-color-text-on-brand)" font-family="sans-serif" font-size="18" font-weight="700">Example</text></svg></td><td class="cf-email-header-band__account cf-email-header-band__account--end">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},h={name:`Long account name`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-brand-band"></div></td></tr><tr><td class="cf-email-header-band"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="cf-email-header-band__account">Example service for records, billing, and operations in the cloud platform organization</td></tr></table></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Account name only",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-brand-band\\"></div></td></tr><tr><td class=\\"cf-email-header-band\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td class=\\"cf-email-header-band__account\\">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>"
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
  "name": "Account name with a logo",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-brand-band\\"></div></td></tr><tr><td class=\\"cf-email-header-band\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td class=\\"cf-email-header-band__logo\\" width=\\"180\\"><svg class=\\"cf-email-header-band__logo-image\\" width=\\"180\\" height=\\"62\\" viewBox=\\"0 0 180 62\\" role=\\"img\\" aria-label=\\"Example service logo\\"><rect x=\\"2\\" y=\\"11\\" width=\\"40\\" height=\\"40\\" rx=\\"8\\" style=\\"fill: var(--cf-color-text-on-brand)\\"></rect><path d=\\"M12 31 L20 39 L33 23\\" fill=\\"none\\" stroke=\\"var(--cf-color-background-brand)\\" stroke-width=\\"5\\"></path><text x=\\"52\\" y=\\"38\\" style=\\"fill: var(--cf-color-text-on-brand)\\" font-family=\\"sans-serif\\" font-size=\\"18\\" font-weight=\\"700\\">Example</text></svg></td><td class=\\"cf-email-header-band__account cf-email-header-band__account--end\\">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>"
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
  "name": "Long account name",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-brand-band\\"></div></td></tr><tr><td class=\\"cf-email-header-band\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td class=\\"cf-email-header-band__account\\">Example service for records, billing, and operations in the cloud platform organization</td></tr></table></td></tr></table></div></td></tr></table></div></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,title:`Components/Email/Email preheader`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An email preheader is hidden text at the start of an email that an inbox shows beside the subject.

\`.cf-email-preheader\``}},confection:{guidance:`## When to use

- The first element in the body of every email built from the email layouts.
- To add one fact the subject lacks, so the recipient decides whether to open the message.

## When not to use

- Text the reader must see in the opened message: use the lead of the layout.
- A repeat of the subject: write a new fact instead.

## Content rules

1. The text is 40 to 90 characters of ASCII. Put the fact that matters in the first 40 characters.
2. The text adds one fact that the subject lacks and does not repeat the subject.
3. Write a complete sentence. End it with a period.
4. Write the subject, the preheader, and the title together. The title restates the subject. The preheader adds one fact.
5. Never put a link, a name of a person, or restricted data in the preheader.

## Accessibility

- 1.3.1 Info and relationships: the text is hidden from the opened message and is read only by the inbox. A screen reader in the inbox reads it after the subject.
- 1.4.3 Contrast (minimum): not applicable to hidden text. The revealed review view meets 4.5:1.
- 3.1.1 Language of page: the \`lang\` on the \`html\` element covers the text.
- ARIA pattern: none. Do not add \`aria-hidden\`, because the inbox needs the text.

## Related items

- \`single-column-email\`, \`announcement-email\`, \`alert-email\`, \`digest-email\`: the layouts that begin with it.
- \`email-header-band\`: the first visible element after it.`,components:{},events:[]}}},b={name:`Revealed for review`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-brand-band"></div></td></tr><tr><td><div class="cf-email-preheader cf-email-preheader--revealed">Spend was $1,284,600, up 8.0 percent. Decision needed by November 20.</div></td></tr><tr><td class="cf-email-header-band"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="cf-email-header-band__account">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},x={name:`Hidden, as in the opened email`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-brand-band"></div></td></tr><tr><td><div class="cf-email-preheader">Spend was $1,284,600, up 8.0 percent. Decision needed by November 20.</div></td></tr><tr><td class="cf-email-header-band"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="cf-email-header-band__account">Example service</td></tr></table></td></tr><tr><td><table role="presentation" width="100%" cellpadding="32" cellspacing="0" border="0"><tr><td><p class="cf-body-text">The cost report is ready.</p></td></tr></table></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`Short revealed text`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-brand-band"></div></td></tr><tr><td><div class="cf-email-preheader cf-email-preheader--revealed">Your weekly summary is ready to read.</div></td></tr><tr><td class="cf-email-header-band"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="cf-email-header-band__logo" width="180"><svg class="cf-email-header-band__logo-image" width="180" height="62" viewBox="0 0 180 62" role="img" aria-label="Example service logo"><rect x="2" y="11" width="40" height="40" rx="8" style="fill: var(--cf-color-text-on-brand)"></rect><path d="M12 31 L20 39 L33 23" fill="none" stroke="var(--cf-color-background-brand)" stroke-width="5"></path><text x="52" y="38" style="fill: var(--cf-color-text-on-brand)" font-family="sans-serif" font-size="18" font-weight="700">Example</text></svg></td><td class="cf-email-header-band__account cf-email-header-band__account--end">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Revealed for review",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-brand-band\\"></div></td></tr><tr><td><div class=\\"cf-email-preheader cf-email-preheader--revealed\\">Spend was $1,284,600, up 8.0 percent. Decision needed by November 20.</div></td></tr><tr><td class=\\"cf-email-header-band\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td class=\\"cf-email-header-band__account\\">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>"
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
  "name": "Hidden, as in the opened email",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-brand-band\\"></div></td></tr><tr><td><div class=\\"cf-email-preheader\\">Spend was $1,284,600, up 8.0 percent. Decision needed by November 20.</div></td></tr><tr><td class=\\"cf-email-header-band\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td class=\\"cf-email-header-band__account\\">Example service</td></tr></table></td></tr><tr><td><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"32\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><p class=\\"cf-body-text\\">The cost report is ready.</p></td></tr></table></td></tr></table></div></td></tr></table></div></div>"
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
  "name": "Short revealed text",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-brand-band\\"></div></td></tr><tr><td><div class=\\"cf-email-preheader cf-email-preheader--revealed\\">Your weekly summary is ready to read.</div></td></tr><tr><td class=\\"cf-email-header-band\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td class=\\"cf-email-header-band__logo\\" width=\\"180\\"><svg class=\\"cf-email-header-band__logo-image\\" width=\\"180\\" height=\\"62\\" viewBox=\\"0 0 180 62\\" role=\\"img\\" aria-label=\\"Example service logo\\"><rect x=\\"2\\" y=\\"11\\" width=\\"40\\" height=\\"40\\" rx=\\"8\\" style=\\"fill: var(--cf-color-text-on-brand)\\"></rect><path d=\\"M12 31 L20 39 L33 23\\" fill=\\"none\\" stroke=\\"var(--cf-color-background-brand)\\" stroke-width=\\"5\\"></path><text x=\\"52\\" y=\\"38\\" style=\\"fill: var(--cf-color-text-on-brand)\\" font-family=\\"sans-serif\\" font-size=\\"18\\" font-weight=\\"700\\">Example</text></svg></td><td class=\\"cf-email-header-band__account cf-email-header-band__account--end\\">Example service</td></tr></table></td></tr></table></div></td></tr></table></div></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,title:`Components/Email/Unsubscribe line`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An unsubscribe line is the last line of an email that lets the recipient stop receiving the messages.

\`.cf-unsubscribe-line\``}},confection:{guidance:`## When to use

- A message the recipient chose to receive, such as a newsletter, a digest, or a program announcement.
- Any message that is not a service message and goes to a list.

## When not to use

- A service message that the recipient must receive, such as a security alert or a billing notice: use a reason line in the footer and a link to manage contacts.
- A message in a web page: use \`page-footer-block\`.

## Content rules

1. The sentence names the list: "You are on the Example Company support team updates list."
2. The link text is "Unsubscribe". The second link, when present, is "Manage preferences".
3. The unsubscribe link ends the subscription in one step. It needs no sign-in and asks no questions.
4. The line is in the plain-text part with the full URL of each link.
5. Send a message to someone who unsubscribed only when they asked for it again.

## Accessibility

- 2.4.4 Link purpose: each link text states what it does.
- 1.4.1 Use of color: links are underlined and semibold.
- 1.4.3 Contrast (minimum): 4.5:1 in light and dark.
- 2.5.8 Target size (minimum): links are at least 44 px tall in the narrow range.
- ARIA pattern: none.

## Related items

- \`email-footer-with-legal-text\`: the block above the line.
- \`announcement-email\`, \`digest-email\`, \`single-column-email\`: the layouts that use the line.
- \`alert-email\`: a service message that carries a reason line and no unsubscribe line.`,components:{},events:[]}}},D={name:`Unsubscribe and preferences`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><table role="presentation" width="100%" cellpadding="32" cellspacing="0" border="0"><tr><td><p class="cf-body-text">The message and its footer end here. The unsubscribe line follows.</p></td></tr></table></td></tr><tr><td class="cf-unsubscribe-line"><p class="cf-unsubscribe-line__text">You are on the Example service updates list. <a class="cf-unsubscribe-line__link" href="#unsubscribe">Unsubscribe</a><span class="cf-unsubscribe-line__separator" aria-hidden="true">|</span><a class="cf-unsubscribe-line__link" href="#preferences">Manage preferences</a></p></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`Without a preferences link`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><table role="presentation" width="100%" cellpadding="32" cellspacing="0" border="0"><tr><td><p class="cf-body-text">The message and its footer end here. The unsubscribe line follows.</p></td></tr></table></td></tr><tr><td class="cf-unsubscribe-line"><p class="cf-unsubscribe-line__text">You are on the Example service updates list. <a class="cf-unsubscribe-line__link" href="#unsubscribe">Unsubscribe</a></p></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},k={name:`After a footer in an update`,args:{innerHTML:`<div class="cf-card cf-card--subtle"><div class="cf-card__content"><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-card"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td><div class="cf-brand-band"></div></td></tr><tr><td class="cf-email-header-band"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="cf-email-header-band__account">Example service</td></tr></table></td></tr><tr><td><table role="presentation" width="100%" cellpadding="32" cellspacing="0" border="0"><tr><td><div class="cf-stack"><h1 class="cf-heading cf-heading--headline-sm">Platform updates, November 2026</h1><p class="cf-body-text">3 items this month. One needs action by November 20.</p></div></td></tr></table></td></tr><tr><td class="cf-email-footer-with-legal-text"><p class="cf-email-footer-with-legal-text__reason">You received this email because you subscribed to platform updates.</p><p class="cf-email-footer-with-legal-text__account">Example service</p><p class="cf-email-footer-with-legal-text__address">100 Example Street, Exampleville, EX 00000</p><p class="cf-email-footer-with-legal-text__links"><a class="cf-email-footer-with-legal-text__link" href="#footer-link">View in browser</a><span class="cf-email-footer-with-legal-text__separator" aria-hidden="true">|</span><a class="cf-email-footer-with-legal-text__link" href="#footer-link">Privacy policy</a></p></td></tr><tr><td class="cf-unsubscribe-line"><p class="cf-unsubscribe-line__text">You are on the Example service updates list. <a class="cf-unsubscribe-line__link" href="#unsubscribe">Unsubscribe</a><span class="cf-unsubscribe-line__separator" aria-hidden="true">|</span><a class="cf-unsubscribe-line__link" href="#preferences">Manage preferences</a></p></td></tr></table></div></td></tr></table></div></div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Unsubscribe and preferences",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"32\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><p class=\\"cf-body-text\\">The message and its footer end here. The unsubscribe line follows.</p></td></tr></table></td></tr><tr><td class=\\"cf-unsubscribe-line\\"><p class=\\"cf-unsubscribe-line__text\\">You are on the Example service updates list. <a class=\\"cf-unsubscribe-line__link\\" href=\\"#unsubscribe\\">Unsubscribe</a><span class=\\"cf-unsubscribe-line__separator\\" aria-hidden=\\"true\\">|</span><a class=\\"cf-unsubscribe-line__link\\" href=\\"#preferences\\">Manage preferences</a></p></td></tr></table></div></td></tr></table></div></div>"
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
  "name": "Without a preferences link",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"32\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><p class=\\"cf-body-text\\">The message and its footer end here. The unsubscribe line follows.</p></td></tr></table></td></tr><tr><td class=\\"cf-unsubscribe-line\\"><p class=\\"cf-unsubscribe-line__text\\">You are on the Example service updates list. <a class=\\"cf-unsubscribe-line__link\\" href=\\"#unsubscribe\\">Unsubscribe</a></p></td></tr></table></div></td></tr></table></div></div>"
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
  "name": "After a footer in an update",
  "args": {
    "innerHTML": "<div class=\\"cf-card cf-card--subtle\\"><div class=\\"cf-card__content\\"><table role=\\"presentation\\" width=\\"600\\" align=\\"center\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-card\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-brand-band\\"></div></td></tr><tr><td class=\\"cf-email-header-band\\"><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"0\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td class=\\"cf-email-header-band__account\\">Example service</td></tr></table></td></tr><tr><td><table role=\\"presentation\\" width=\\"100%\\" cellpadding=\\"32\\" cellspacing=\\"0\\" border=\\"0\\"><tr><td><div class=\\"cf-stack\\"><h1 class=\\"cf-heading cf-heading--headline-sm\\">Platform updates, November 2026</h1><p class=\\"cf-body-text\\">3 items this month. One needs action by November 20.</p></div></td></tr></table></td></tr><tr><td class=\\"cf-email-footer-with-legal-text\\"><p class=\\"cf-email-footer-with-legal-text__reason\\">You received this email because you subscribed to platform updates.</p><p class=\\"cf-email-footer-with-legal-text__account\\">Example service</p><p class=\\"cf-email-footer-with-legal-text__address\\">100 Example Street, Exampleville, EX 00000</p><p class=\\"cf-email-footer-with-legal-text__links\\"><a class=\\"cf-email-footer-with-legal-text__link\\" href=\\"#footer-link\\">View in browser</a><span class=\\"cf-email-footer-with-legal-text__separator\\" aria-hidden=\\"true\\">|</span><a class=\\"cf-email-footer-with-legal-text__link\\" href=\\"#footer-link\\">Privacy policy</a></p></td></tr><tr><td class=\\"cf-unsubscribe-line\\"><p class=\\"cf-unsubscribe-line__text\\">You are on the Example service updates list. <a class=\\"cf-unsubscribe-line__link\\" href=\\"#unsubscribe\\">Unsubscribe</a><span class=\\"cf-unsubscribe-line__separator\\" aria-hidden=\\"true\\">|</span><a class=\\"cf-unsubscribe-line__link\\" href=\\"#preferences\\">Manage preferences</a></p></td></tr></table></div></td></tr></table></div></div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}export{i as email_footer_with_legal_text_stories_exports,d as email_header_band_stories_exports,v as email_preheader_stories_exports,u as init_email_footer_with_legal_text_stories,_ as init_email_header_band_stories,w as init_email_preheader_stories,j as init_unsubscribe_line_stories,T as unsubscribe_line_stories_exports};