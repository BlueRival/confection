import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-slides-slide-footer`,title:`Components/Slides/Slide footer`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A slide footer is the line at the bottom of a slide that holds the logo slot, the deck name, and the slide number.

\`.cf-slide-footer\``},story:{inline:!1,height:`560px`}},confection:{title:`Slide footer`,guidance:`## When to use

- Close every slide of a deck after the title slide.
- Identify the deck on a slide that is shared as a single image.

## When not to use

- The title slide, which has no footer.
- The source of a figure: write one line in [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs) above the footer.
- The footer of a web page: use a [\`band\`](?path=/docs/components-layout-primitives-band--docs) in a [\`footer\`](?path=/docs/examples-navigation-footer--docs) element.

## Content rules

1. The deck name is at most 40 characters and is the same on every slide.
2. The footer shows the logo slot, the deck name, and the number, in this order.
3. The closing slide has no footer logo, because its logo slot sits above.
4. The footer text is 14 pt and holds nothing the audience needs to read.

## Accessibility

- 1.3.2 Meaningful sequence: the footer is last in the reading order of the slide.
- 1.4.3 Contrast (minimum): [\`color.text.secondary\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all), and [\`color.text.on-brand\`](?path=/story/tokens-colors--all) meets 4.5:1 on [\`color.background.brand\`](?path=/story/tokens-colors--all), in both modes.
- 1.1.1 Non-text content: the logo has the alternative text supplied with the file.
- ARIA pattern: none.

## Related items

- [\`slide-frame\`](?path=/docs/components-slides-slide-frame--docs): the slide that the footer closes.`,components:{},events:[]}}},o={name:`Footer with name and number`,args:{innerHTML:`<footer class="cf-slide-footer">
  <p class="cf-slide-footer__name">Cloud security posture, October 2026</p>
  <p class="cf-slide-footer__number">12</p>
</footer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s={name:`Footer with a long name`,args:{innerHTML:`<footer class="cf-slide-footer">
  <p class="cf-slide-footer__name">
    Greenfield cloud platform: 2026 progress report for the steering committee
  </p>
  <p class="cf-slide-footer__number">4</p>
</footer>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c={name:`Footer on a brand strip`,args:{innerHTML:`<div class="cf-band cf-band--brand cf-band--tight">
  <div class="cf-container">
    <footer class="cf-slide-footer cf-slide-footer--on-brand">
      <p class="cf-slide-footer__name">Cloud security posture, October 2026</p>
      <p class="cf-slide-footer__number">12</p>
    </footer>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Footer with name and number",
  "args": {
    "innerHTML": "<footer class=\\"cf-slide-footer\\">\\n  <p class=\\"cf-slide-footer__name\\">Cloud security posture, October 2026</p>\\n  <p class=\\"cf-slide-footer__number\\">12</p>\\n</footer>"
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
  "name": "Footer with a long name",
  "args": {
    "innerHTML": "<footer class=\\"cf-slide-footer\\">\\n  <p class=\\"cf-slide-footer__name\\">\\n    Greenfield cloud platform: 2026 progress report for the steering committee\\n  </p>\\n  <p class=\\"cf-slide-footer__number\\">4</p>\\n</footer>"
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
  "name": "Footer on a brand strip",
  "args": {
    "innerHTML": "<div class=\\"cf-band cf-band--brand cf-band--tight\\">\\n  <div class=\\"cf-container\\">\\n    <footer class=\\"cf-slide-footer cf-slide-footer--on-brand\\">\\n      <p class=\\"cf-slide-footer__name\\">Cloud security posture, October 2026</p>\\n      <p class=\\"cf-slide-footer__number\\">12</p>\\n    </footer>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-slides-slide-frame`,title:`Components/Slides/Slide frame`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{layout:`fullscreen`,docs:{description:{component:`A slide frame is the 16:9 canvas of one slide, with a brand band, a header, a body, a source line, and a footer.

\`.cf-slide-frame\``},story:{inline:!1,height:`560px`}},confection:{title:`Slide frame`,guidance:`## When to use

- Draw every slide layout. Each slide layout adds its own classes to the frame and arranges only its body.
- Show a slide on screen, in an HTML slide deck, or in a print export.

## When not to use

- A web page or a report page: use the page layouts and [\`document-title-block\`](?path=/docs/examples-documents-document-title-block--docs).
- A footer alone: use [\`slide-footer\`](?path=/docs/components-slides-slide-footer--docs).

## Content rules

1. The title states the point of the slide in sentence case, with no final period and at most 10 words.
2. The eyebrow is 1 to 4 words. The lead is one sentence of 20 words or fewer.
3. The band is on every frame, at the top edge, and nowhere else on the slide.
4. A slide has one title. A slide with an eyebrow has a title of 1 line.
5. Body text is 18 px or larger. The source line and the footer are smaller and hold nothing the audience needs.

## Accessibility

- 1.3.1 Info and relationships: the frame is a [\`section\`](?path=/docs/components-content-section--docs) that is labelled by its title. The title is an \`h2\` in a deck page that has its own \`h1\`.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on its surface in both modes, including the Brand variant.
- 1.4.4 Resize text: the body text stays readable at 200 percent because the frame grows taller below 800 px.
- 1.1.1 Non-text content: the brand band is decoration and carries \`aria-hidden="true"\`.
- ARIA pattern: none.

## Related items

- [\`slide-footer\`](?path=/docs/components-slides-slide-footer--docs): the footer row of the frame.
- [\`eyebrow-label\`](?path=/docs/components-text-styles-eyebrow-label--docs), [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs): the line above the title, and the source line.
- [\`divider\`](?path=/docs/components-content-divider--docs): its brand look is the band at the top edge.`,components:{},events:[]}}},p={name:`Light frame with figures`,args:{innerHTML:`<section
  class="cf-slide-frame"
  aria-labelledby="slide-production-workloads-grew-from-6-to-47-i"
>
  <header class="cf-slide-frame__header">
    <p class="cf-eyebrow-label">Adoption</p>
    <h2
      class="cf-slide-frame__title"
      id="slide-production-workloads-grew-from-6-to-47-i"
    >
      Production workloads grew from 6 to 47 in 2026
    </h2>
    <p class="cf-slide-frame__lead">
      Seven of 19 business units now run production systems in the landing zone.
    </p>
  </header>
  <div class="cf-slide-frame__body ">
    <div class="cf-grid cf-grid--cols-3">
      <div class="cf-stat-block">
        <p class="cf-stat-block__label">Workloads in production</p>
        <p class="cf-stat-block__value">47</p>
      </div>
      <div class="cf-stat-block">
        <p class="cf-stat-block__label">Business units onboarded</p>
        <p class="cf-stat-block__value">7 of 19</p>
      </div>
      <div class="cf-stat-block">
        <p class="cf-stat-block__label">Spend against budget</p>
        <p class="cf-stat-block__value">88 percent</p>
      </div>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">
      <strong>Source:</strong> Cloud billing export, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">7</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m={name:`Brand frame with centered header`,args:{innerHTML:`<section
  class="cf-slide-frame cf-slide-frame--brand"
  aria-labelledby="slide-the-greenfield-landing-zone"
>
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <p class="cf-eyebrow-label">Section 2 of 4</p>
    <h2 class="cf-slide-frame__title" id="slide-the-greenfield-landing-zone">
      The greenfield landing zone
    </h2>
    <p class="cf-slide-frame__lead">
      How the organization, folders, shared network, and VPN fit together.
    </p>
  </header>
  <footer class="cf-slide-footer cf-slide-footer--on-brand">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">9</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},h={name:`Centered title with no footer`,args:{innerHTML:`<section
  class="cf-slide-frame"
  aria-labelledby="slide-cloud-adoption-at-the-agency"
>
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <p class="cf-eyebrow-label">Executive briefing</p>
    <h2 class="cf-slide-frame__title" id="slide-cloud-adoption-at-the-agency">
      Cloud adoption at the agency
    </h2>
    <p class="cf-slide-frame__lead">
      The greenfield landing zone and the decisions needed for 2027.
    </p>
  </header>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Light frame with figures",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame\\"\\n  aria-labelledby=\\"slide-production-workloads-grew-from-6-to-47-i\\"\\n>\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-eyebrow-label\\">Adoption</p>\\n    <h2\\n      class=\\"cf-slide-frame__title\\"\\n      id=\\"slide-production-workloads-grew-from-6-to-47-i\\"\\n    >\\n      Production workloads grew from 6 to 47 in 2026\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      Seven of 19 business units now run production systems in the landing zone.\\n    </p>\\n  </header>\\n  <div class=\\"cf-slide-frame__body \\">\\n    <div class=\\"cf-grid cf-grid--cols-3\\">\\n      <div class=\\"cf-stat-block\\">\\n        <p class=\\"cf-stat-block__label\\">Workloads in production</p>\\n        <p class=\\"cf-stat-block__value\\">47</p>\\n      </div>\\n      <div class=\\"cf-stat-block\\">\\n        <p class=\\"cf-stat-block__label\\">Business units onboarded</p>\\n        <p class=\\"cf-stat-block__value\\">7 of 19</p>\\n      </div>\\n      <div class=\\"cf-stat-block\\">\\n        <p class=\\"cf-stat-block__label\\">Spend against budget</p>\\n        <p class=\\"cf-stat-block__value\\">88 percent</p>\\n      </div>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Cloud billing export, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">7</p>\\n  </footer>\\n</section>"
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
  "name": "Brand frame with centered header",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-slide-frame--brand\\"\\n  aria-labelledby=\\"slide-the-greenfield-landing-zone\\"\\n>\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <p class=\\"cf-eyebrow-label\\">Section 2 of 4</p>\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-the-greenfield-landing-zone\\">\\n      The greenfield landing zone\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      How the organization, folders, shared network, and VPN fit together.\\n    </p>\\n  </header>\\n  <footer class=\\"cf-slide-footer cf-slide-footer--on-brand\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">9</p>\\n  </footer>\\n</section>"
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
  "name": "Centered title with no footer",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame\\"\\n  aria-labelledby=\\"slide-cloud-adoption-at-the-agency\\"\\n>\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <p class=\\"cf-eyebrow-label\\">Executive briefing</p>\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"slide-cloud-adoption-at-the-agency\\">\\n      Cloud adoption at the agency\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      The greenfield landing zone and the decisions needed for 2027.\\n    </p>\\n  </header>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}export{u as init_slide_footer_stories,_ as init_slide_frame_stories,i as slide_footer_stories_exports,d as slide_frame_stories_exports};