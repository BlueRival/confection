import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var ee=t({Sample1:()=>ne,Sample2:()=>re,Sample3:()=>ie,__namedExportsOrder:()=>ae,default:()=>te}),te,ne,re,ie,ae;function oe(){return(oe=e((()=>{n(),te={render:r,title:`Examples/Actions/Print control`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A control that opens the print window of the browser. It is a [`button`](?path=/docs/components-actions-button--docs) with the icon `printer` and one line of script, `window.print()`. The page needs a print stylesheet; the browser prints what that stylesheet leaves."}},confection:{guidance:``,components:{},events:[]}}},ne={name:`A button with an icon and a text`,args:{innerHTML:`<cf-button
  variant="secondary"
  icon-start="printer"
  label="Print this page"
  onclick="window.print()"
></cf-button>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},re={name:`Only the icon, small`,args:{innerHTML:`<cf-button
  show="icon"
  variant="tertiary"
  size="sm"
  icon-start="printer"
  label="Print your confirmation"
  onclick="window.print()"
></cf-button>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ie={name:`Under a confirmation, beside another action`,args:{innerHTML:`<cf-card heading="Your renewal is confirmed">
  <cf-key-value-list>
    <cf-key-value-list-row label="Reference number">REC-2026-004417</cf-key-value-list-row>
    <cf-key-value-list-row label="Valid until">October 31, 2027</cf-key-value-list-row>
  </cf-key-value-list>
  <div slot="footer" class="cf-cluster">
    <cf-button variant="primary" label="Done" href="#done"></cf-button>
    <cf-button
      variant="secondary"
      icon-start="printer"
      label="Print"
      onclick="window.print()"
    ></cf-button>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ae=[`Sample1`,`Sample2`,`Sample3`],ne.parameters={...ne.parameters,docs:{...ne.parameters?.docs,source:{originalSource:`{
  "name": "A button with an icon and a text",
  "args": {
    "innerHTML": "<cf-button\\n  variant=\\"secondary\\"\\n  icon-start=\\"printer\\"\\n  label=\\"Print this page\\"\\n  onclick=\\"window.print()\\"\\n></cf-button>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ne.parameters?.docs?.source}}},re.parameters={...re.parameters,docs:{...re.parameters?.docs,source:{originalSource:`{
  "name": "Only the icon, small",
  "args": {
    "innerHTML": "<cf-button\\n  show=\\"icon\\"\\n  variant=\\"tertiary\\"\\n  size=\\"sm\\"\\n  icon-start=\\"printer\\"\\n  label=\\"Print your confirmation\\"\\n  onclick=\\"window.print()\\"\\n></cf-button>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...re.parameters?.docs?.source}}},ie.parameters={...ie.parameters,docs:{...ie.parameters?.docs,source:{originalSource:`{
  "name": "Under a confirmation, beside another action",
  "args": {
    "innerHTML": "<cf-card heading=\\"Your renewal is confirmed\\">\\n  <cf-key-value-list>\\n    <cf-key-value-list-row label=\\"Reference number\\">REC-2026-004417</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Valid until\\">October 31, 2027</cf-key-value-list-row>\\n  </cf-key-value-list>\\n  <div slot=\\"footer\\" class=\\"cf-cluster\\">\\n    <cf-button variant=\\"primary\\" label=\\"Done\\" href=\\"#done\\"></cf-button>\\n    <cf-button\\n      variant=\\"secondary\\"\\n      icon-start=\\"printer\\"\\n      label=\\"Print\\"\\n      onclick=\\"window.print()\\"\\n    ></cf-button>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ie.parameters?.docs?.source}}}})))()}var se=t({Sample1:()=>i,Sample2:()=>a,__namedExportsOrder:()=>le,default:()=>ce}),ce,i,a,le;function ue(){return(ue=e((()=>{n(),ce={render:r,title:`Examples/Actions/Theme choice`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A control that sets the theme of the page: light, dark, or that of the device. It is a [`button-group`](?path=/docs/components-actions-button-group--docs) that keeps one choice, with a text above it. Two functions of the library do the work. `setTheme` sets the theme and keeps the choice in the browser, and `readTheme` gives the kept choice. The script of the page: `import { readTheme, setTheme } from 'design-system'; const group = document.querySelector('#theme'); group.value = readTheme(); group.addEventListener('change', () => setTheme(group.value));`. Call `setTheme(readTheme())` when a page loads, so the kept choice applies on every page."}},confection:{guidance:``,components:{},events:[]}}},i={name:`With a text above`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
  <span class="cf-label-text">Theme</span>
  <cf-button-group id="theme" label="Theme" selection="single" value="system">
    <cf-button value="light" icon-start="sun">Light</cf-button>
    <cf-button value="dark" icon-start="moon">Dark</cf-button>
    <cf-button value="system" icon-start="monitor">System</cf-button>
  </cf-button-group>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},a={name:`Only the icons, small, for a header`,args:{innerHTML:`<cf-button-group label="Theme" selection="single" value="light">
  <cf-button value="light" show="icon" size="sm" icon-start="sun" label="Light"></cf-button>
  <cf-button value="dark" show="icon" size="sm" icon-start="moon" label="Dark"></cf-button>
  <cf-button
    value="system"
    show="icon"
    size="sm"
    icon-start="monitor"
    label="Device"
  ></cf-button>
</cf-button-group>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},le=[`Sample1`,`Sample2`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "With a text above",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--tight\\">\\n  <span class=\\"cf-label-text\\">Theme</span>\\n  <cf-button-group id=\\"theme\\" label=\\"Theme\\" selection=\\"single\\" value=\\"system\\">\\n    <cf-button value=\\"light\\" icon-start=\\"sun\\">Light</cf-button>\\n    <cf-button value=\\"dark\\" icon-start=\\"moon\\">Dark</cf-button>\\n    <cf-button value=\\"system\\" icon-start=\\"monitor\\">System</cf-button>\\n  </cf-button-group>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "Only the icons, small, for a header",
  "args": {
    "innerHTML": "<cf-button-group label=\\"Theme\\" selection=\\"single\\" value=\\"light\\">\\n  <cf-button value=\\"light\\" show=\\"icon\\" size=\\"sm\\" icon-start=\\"sun\\" label=\\"Light\\"></cf-button>\\n  <cf-button value=\\"dark\\" show=\\"icon\\" size=\\"sm\\" icon-start=\\"moon\\" label=\\"Dark\\"></cf-button>\\n  <cf-button\\n    value=\\"system\\"\\n    show=\\"icon\\"\\n    size=\\"sm\\"\\n    icon-start=\\"monitor\\"\\n    label=\\"Device\\"\\n  ></cf-button>\\n</cf-button-group>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...a.parameters?.docs?.source}}}})))()}var de=t({Sample1:()=>o,Sample2:()=>s,__namedExportsOrder:()=>pe,default:()=>fe}),fe,o,s,pe;function me(){return(me=e((()=>{n(),fe={render:r,title:`Examples/Actions/Value to copy`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A value that a reader needs somewhere else, with a button that copies it. The [`button`](?path=/docs/components-actions-button--docs) copies the text of the element that its setting `copy-from` points to, so the value is written once."}},confection:{guidance:``,components:{},events:[]}}},o={name:`Identifiers of a project`,args:{innerHTML:`<cf-key-value-list>
  <cf-key-value-list-row label="Project ID">
    <span class="cf-cluster cf-cluster--tight">
      <span class="cf-monospace-text" id="copy-project-id">
        records-storefront-prod
      </span>
      <cf-button
        show="icon"
        variant="tertiary"
        size="sm"
        label="Copy project ID"
        copy-from="#copy-project-id"
      ></cf-button>
    </span>
  </cf-key-value-list-row>
  <cf-key-value-list-row label="Billing account ID">
    <span class="cf-cluster cf-cluster--tight">
      <span class="cf-monospace-text" id="copy-billing-id">
        01F867-99257B-001217
      </span>
      <cf-button
        show="icon"
        variant="tertiary"
        size="sm"
        label="Copy billing account ID"
        copy-from="#copy-billing-id"
      ></cf-button>
    </span>
  </cf-key-value-list-row>
</cf-key-value-list>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},s={name:`One value with a labeled button`,args:{innerHTML:`<div class="cf-cluster">
  <span class="cf-monospace-text" id="copy-endpoint">
    https://api.example.test/v2/projects
  </span>
  <cf-button
    variant="secondary"
    label="Copy endpoint"
    copy-from="#copy-endpoint"
  ></cf-button>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},pe=[`Sample1`,`Sample2`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Identifiers of a project",
  "args": {
    "innerHTML": "<cf-key-value-list>\\n  <cf-key-value-list-row label=\\"Project ID\\">\\n    <span class=\\"cf-cluster cf-cluster--tight\\">\\n      <span class=\\"cf-monospace-text\\" id=\\"copy-project-id\\">\\n        records-storefront-prod\\n      </span>\\n      <cf-button\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        label=\\"Copy project ID\\"\\n        copy-from=\\"#copy-project-id\\"\\n      ></cf-button>\\n    </span>\\n  </cf-key-value-list-row>\\n  <cf-key-value-list-row label=\\"Billing account ID\\">\\n    <span class=\\"cf-cluster cf-cluster--tight\\">\\n      <span class=\\"cf-monospace-text\\" id=\\"copy-billing-id\\">\\n        01F867-99257B-001217\\n      </span>\\n      <cf-button\\n        show=\\"icon\\"\\n        variant=\\"tertiary\\"\\n        size=\\"sm\\"\\n        label=\\"Copy billing account ID\\"\\n        copy-from=\\"#copy-billing-id\\"\\n      ></cf-button>\\n    </span>\\n  </cf-key-value-list-row>\\n</cf-key-value-list>"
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
  "name": "One value with a labeled button",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\">\\n  <span class=\\"cf-monospace-text\\" id=\\"copy-endpoint\\">\\n    https://api.example.test/v2/projects\\n  </span>\\n  <cf-button\\n    variant=\\"secondary\\"\\n    label=\\"Copy endpoint\\"\\n    copy-from=\\"#copy-endpoint\\"\\n  ></cf-button>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...s.parameters?.docs?.source}}}})))()}var he=t({Sample1:()=>c,Sample2:()=>l,__namedExportsOrder:()=>_e,default:()=>ge}),ge,c,l,_e;function et(){return(et=e((()=>{n(),ge={render:r,title:`Examples/Cards/Contact card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"How to reach a team: its mailbox, its phone number and the hours when someone answers. It is a [`card`](?path=/docs/components-cards-card--docs) with a [`key-value-list`](?path=/docs/components-content-key-value-list--docs), and the address and the number are links, so a tap writes a message or calls."}},confection:{guidance:``,components:{},events:[]}}},c={name:`Every way to reach the team`,args:{innerHTML:`<cf-card eyebrow="Support" heading="Platform help desk">
  <cf-key-value-list>
    <cf-key-value-list-row label="Email">
      <cf-link href="mailto:help-desk@example.test">help-desk@example.test</cf-link>
    </cf-key-value-list-row>
    <cf-key-value-list-row label="Phone">
      <cf-link href="tel:+15550100">555-0100</cf-link>
    </cf-key-value-list-row>
    <cf-key-value-list-row label="Hours">Monday to Friday, 8:00 a.m. to 5:00 p.m. UTC</cf-key-value-list-row>
  </cf-key-value-list>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},l={name:`With the initials of the team`,args:{innerHTML:`<cf-card variant="accent">
  <div class="cf-stack">
    <div class="cf-cluster">
      <cf-avatar name="Security response"></cf-avatar>
      <h3 class="cf-subheading">Security response team</h3>
    </div>
    <cf-key-value-list>
      <cf-key-value-list-row label="Phone">
        <cf-link href="tel:+15550142">555-0142</cf-link>
      </cf-key-value-list-row>
      <cf-key-value-list-row label="Hours">Every day, at any hour</cf-key-value-list-row>
    </cf-key-value-list>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},_e=[`Sample1`,`Sample2`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Every way to reach the team",
  "args": {
    "innerHTML": "<cf-card eyebrow=\\"Support\\" heading=\\"Platform help desk\\">\\n  <cf-key-value-list>\\n    <cf-key-value-list-row label=\\"Email\\">\\n      <cf-link href=\\"mailto:help-desk@example.test\\">help-desk@example.test</cf-link>\\n    </cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Phone\\">\\n      <cf-link href=\\"tel:+15550100\\">555-0100</cf-link>\\n    </cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Hours\\">Monday to Friday, 8:00 a.m. to 5:00 p.m. UTC</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  "name": "With the initials of the team",
  "args": {
    "innerHTML": "<cf-card variant=\\"accent\\">\\n  <div class=\\"cf-stack\\">\\n    <div class=\\"cf-cluster\\">\\n      <cf-avatar name=\\"Security response\\"></cf-avatar>\\n      <h3 class=\\"cf-subheading\\">Security response team</h3>\\n    </div>\\n    <cf-key-value-list>\\n      <cf-key-value-list-row label=\\"Phone\\">\\n        <cf-link href=\\"tel:+15550142\\">555-0142</cf-link>\\n      </cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Hours\\">Every day, at any hour</cf-key-value-list-row>\\n    </cf-key-value-list>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...l.parameters?.docs?.source}}}})))()}var tt=t({Sample1:()=>u,Sample2:()=>d,Sample3:()=>f,__namedExportsOrder:()=>rt,default:()=>nt}),nt,u,d,f,rt;function it(){return(it=e((()=>{n(),nt={render:r,title:`Examples/Cards/Incident notice`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A notice of one incident for the people it affects: what is wrong, what to do now, which services it touches, and when the next update comes. It is a [`card`](?path=/docs/components-cards-card--docs) whose heading is the incident, with a [`status`](?path=/docs/components-status-status--docs) pill for the stage. A [`grid`](?path=/docs/components-layout-primitives-grid--docs) with a side column holds a [`callout`](?path=/docs/components-callouts-callout--docs) with what to do and a [`timeline`](?path=/docs/components-data-display-timeline--docs) of the updates, newest first, beside a [`key-value-list`](?path=/docs/components-content-key-value-list--docs) of the services with a [`status`](?path=/docs/components-status-status--docs) pill each. Give every update its time, and say when the next one comes."}},confection:{guidance:``,components:{},events:[]}}},u={name:`The cause is found`,args:{innerHTML:`<cf-card
  eyebrow="Incident on October 30, 2026"
  heading="Payment confirmations are slow"
  heading-level="2"
>
  <div class="cf-stack">
    <div class="cf-cluster">
      <cf-status form="pill" tone="warning" label="Identified"></cf-status>
      <span class="cf-body-text">
        Payment confirmations take up to 90 seconds. Filings are not affected.
      </span>
    </div>
    <div class="cf-grid cf-grid--side-end cf-grid--loose">
      <div class="cf-stack">
        <cf-callout variant="neutral" heading="What to do now">
          <p>
            You can still file. Wait for the confirmation before you pay again.
          </p>
        </cf-callout>
        <h3 class="cf-heading cf-heading--title-sm">Updates, newest first</h3>
        <cf-timeline heading-level="4" label="Updates, newest first">
          <cf-timeline-event
            heading="Identified"
            status="warning"
            time="10:20 a.m. UTC"
            datetime="2026-10-30T10:20:00Z"
          >
            A full disk on the payment queue is the cause. Engineers are adding
            capacity.
          </cf-timeline-event>
          <cf-timeline-event
            heading="Investigating"
            status="error"
            time="9:45 a.m. UTC"
            datetime="2026-10-30T09:45:00Z"
          >
            Payment confirmations are slow. Engineers are looking for the cause.
          </cf-timeline-event>
        </cf-timeline>
      </div>
      <div class="cf-stack">
        <h3 class="cf-heading cf-heading--title-sm">Affected services</h3>
        <cf-key-value-list>
          <cf-key-value-list-row label="Payment confirmations">
            <cf-status form="pill" state="degraded"></cf-status>
          </cf-key-value-list-row>
          <cf-key-value-list-row label="Online filing">
            <cf-status form="pill" state="operational"></cf-status>
          </cf-key-value-list-row>
        </cf-key-value-list>
        <p class="cf-body-text">
          <strong>
            Next update by <time datetime="2026-10-30T11:00:00Z">11:00 a.m.
            UTC</time>
          </strong>
        </p>
      </div>
    </div>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},d={name:`The first notice`,args:{innerHTML:`<cf-card heading="The booking phone line is down" heading-level="2">
  <div class="cf-stack">
    <div class="cf-cluster">
      <cf-status form="pill" tone="error" label="Investigating"></cf-status>
      <span class="cf-body-text">
        Callers cannot reach the booking line. The on-call team is looking for
        the cause.
      </span>
    </div>
    <cf-key-value-list>
      <cf-key-value-list-row label="Booking phone line">
        <cf-status form="pill" state="outage"></cf-status>
      </cf-key-value-list-row>
    </cf-key-value-list>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},f={name:`Resolved`,args:{innerHTML:`<cf-card
  eyebrow="Incident on October 30, 2026"
  heading="Payment confirmations are back to normal"
  heading-level="2"
>
  <div class="cf-stack">
    <div class="cf-cluster">
      <cf-status form="pill" tone="success" label="Resolved"></cf-status>
      <span class="cf-body-text">
        The incident lasted 1 hour and 55 minutes.
      </span>
    </div>
    <cf-timeline heading-level="4" label="Updates, newest first">
      <cf-timeline-event
        heading="Resolved"
        status="success"
        time="11:40 a.m. UTC"
        datetime="2026-10-30T11:40:00Z"
      >
        Capacity was added and confirmations take under 2 seconds again.
      </cf-timeline-event>
    </cf-timeline>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rt=[`Sample1`,`Sample2`,`Sample3`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  "name": "The cause is found",
  "args": {
    "innerHTML": "<cf-card\\n  eyebrow=\\"Incident on October 30, 2026\\"\\n  heading=\\"Payment confirmations are slow\\"\\n  heading-level=\\"2\\"\\n>\\n  <div class=\\"cf-stack\\">\\n    <div class=\\"cf-cluster\\">\\n      <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Identified\\"></cf-status>\\n      <span class=\\"cf-body-text\\">\\n        Payment confirmations take up to 90 seconds. Filings are not affected.\\n      </span>\\n    </div>\\n    <div class=\\"cf-grid cf-grid--side-end cf-grid--loose\\">\\n      <div class=\\"cf-stack\\">\\n        <cf-callout variant=\\"neutral\\" heading=\\"What to do now\\">\\n          <p>\\n            You can still file. Wait for the confirmation before you pay again.\\n          </p>\\n        </cf-callout>\\n        <h3 class=\\"cf-heading cf-heading--title-sm\\">Updates, newest first</h3>\\n        <cf-timeline heading-level=\\"4\\" label=\\"Updates, newest first\\">\\n          <cf-timeline-event\\n            heading=\\"Identified\\"\\n            status=\\"warning\\"\\n            time=\\"10:20 a.m. UTC\\"\\n            datetime=\\"2026-10-30T10:20:00Z\\"\\n          >\\n            A full disk on the payment queue is the cause. Engineers are adding\\n            capacity.\\n          </cf-timeline-event>\\n          <cf-timeline-event\\n            heading=\\"Investigating\\"\\n            status=\\"error\\"\\n            time=\\"9:45 a.m. UTC\\"\\n            datetime=\\"2026-10-30T09:45:00Z\\"\\n          >\\n            Payment confirmations are slow. Engineers are looking for the cause.\\n          </cf-timeline-event>\\n        </cf-timeline>\\n      </div>\\n      <div class=\\"cf-stack\\">\\n        <h3 class=\\"cf-heading cf-heading--title-sm\\">Affected services</h3>\\n        <cf-key-value-list>\\n          <cf-key-value-list-row label=\\"Payment confirmations\\">\\n            <cf-status form=\\"pill\\" state=\\"degraded\\"></cf-status>\\n          </cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Online filing\\">\\n            <cf-status form=\\"pill\\" state=\\"operational\\"></cf-status>\\n          </cf-key-value-list-row>\\n        </cf-key-value-list>\\n        <p class=\\"cf-body-text\\">\\n          <strong>\\n            Next update by <time datetime=\\"2026-10-30T11:00:00Z\\">11:00 a.m.\\n            UTC</time>\\n          </strong>\\n        </p>\\n      </div>\\n    </div>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  "name": "The first notice",
  "args": {
    "innerHTML": "<cf-card heading=\\"The booking phone line is down\\" heading-level=\\"2\\">\\n  <div class=\\"cf-stack\\">\\n    <div class=\\"cf-cluster\\">\\n      <cf-status form=\\"pill\\" tone=\\"error\\" label=\\"Investigating\\"></cf-status>\\n      <span class=\\"cf-body-text\\">\\n        Callers cannot reach the booking line. The on-call team is looking for\\n        the cause.\\n      </span>\\n    </div>\\n    <cf-key-value-list>\\n      <cf-key-value-list-row label=\\"Booking phone line\\">\\n        <cf-status form=\\"pill\\" state=\\"outage\\"></cf-status>\\n      </cf-key-value-list-row>\\n    </cf-key-value-list>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  "name": "Resolved",
  "args": {
    "innerHTML": "<cf-card\\n  eyebrow=\\"Incident on October 30, 2026\\"\\n  heading=\\"Payment confirmations are back to normal\\"\\n  heading-level=\\"2\\"\\n>\\n  <div class=\\"cf-stack\\">\\n    <div class=\\"cf-cluster\\">\\n      <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"Resolved\\"></cf-status>\\n      <span class=\\"cf-body-text\\">\\n        The incident lasted 1 hour and 55 minutes.\\n      </span>\\n    </div>\\n    <cf-timeline heading-level=\\"4\\" label=\\"Updates, newest first\\">\\n      <cf-timeline-event\\n        heading=\\"Resolved\\"\\n        status=\\"success\\"\\n        time=\\"11:40 a.m. UTC\\"\\n        datetime=\\"2026-10-30T11:40:00Z\\"\\n      >\\n        Capacity was added and confirmations take under 2 seconds again.\\n      </cf-timeline-event>\\n    </cf-timeline>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}var at=t({Sample1:()=>p,Sample2:()=>m,__namedExportsOrder:()=>st,default:()=>ot}),ot,p,m,st;function ct(){return(ct=e((()=>{n(),ot={render:r,title:`Examples/Cards/Status card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The health of one service: its state in a word, what that means for the people who use it, and when it was checked. It is a [`card`](?path=/docs/components-cards-card--docs) with a [`status`](?path=/docs/components-status-status--docs), a sentence, and the time of the check as a line of text with a `time` element. A [`status`](?path=/docs/components-status-status--docs) beside the time warns when the check is old."}},confection:{guidance:``,components:{},events:[]}}},p={name:`Operational`,args:{innerHTML:`<cf-card eyebrow="Records team" heading="Online filing">
  <cf-status form="pill" state="operational" detail="All checks pass"></cf-status>
  <p>Filings and payments work as usual.</p>
  <p slot="footer" class="cf-caption-text">
    Checked <time datetime="2026-10-31T09:40:00Z">9:40 a.m. UTC, October 31,
    2026</time>
  </p>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m={name:`Outage, with a check that is old`,args:{innerHTML:`<cf-card eyebrow="Contact center" heading="Appointment phone line">
  <cf-status form="pill" state="outage" detail="Service unavailable"></cf-status>
  <p>
    Callers cannot reach the booking line. The on-call team started a failover.
  </p>
  <p slot="footer" class="cf-caption-text cf-cluster cf-cluster--tight">
    <span>
      Checked <time datetime="2026-10-31T06:42:00Z">6:42 a.m. UTC, October 31,
      2026</time>
    </span>
    <cf-status tone="warning" label="Older than 3 hours"></cf-status>
  </p>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},st=[`Sample1`,`Sample2`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Operational",
  "args": {
    "innerHTML": "<cf-card eyebrow=\\"Records team\\" heading=\\"Online filing\\">\\n  <cf-status form=\\"pill\\" state=\\"operational\\" detail=\\"All checks pass\\"></cf-status>\\n  <p>Filings and payments work as usual.</p>\\n  <p slot=\\"footer\\" class=\\"cf-caption-text\\">\\n    Checked <time datetime=\\"2026-10-31T09:40:00Z\\">9:40 a.m. UTC, October 31,\\n    2026</time>\\n  </p>\\n</cf-card>"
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
  "name": "Outage, with a check that is old",
  "args": {
    "innerHTML": "<cf-card eyebrow=\\"Contact center\\" heading=\\"Appointment phone line\\">\\n  <cf-status form=\\"pill\\" state=\\"outage\\" detail=\\"Service unavailable\\"></cf-status>\\n  <p>\\n    Callers cannot reach the booking line. The on-call team started a failover.\\n  </p>\\n  <p slot=\\"footer\\" class=\\"cf-caption-text cf-cluster cf-cluster--tight\\">\\n    <span>\\n      Checked <time datetime=\\"2026-10-31T06:42:00Z\\">6:42 a.m. UTC, October 31,\\n      2026</time>\\n    </span>\\n    <cf-status tone=\\"warning\\" label=\\"Older than 3 hours\\"></cf-status>\\n  </p>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}var lt=t({Sample1:()=>h,Sample2:()=>g,__namedExportsOrder:()=>dt,default:()=>ut}),ut,h,g,dt;function ft(){return(ft=e((()=>{n(),ut={render:r,title:`Examples/Cards/Summary card`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:'The few facts about one record that a person compares with the records beside it. It is a [`card`](?path=/docs/components-cards-card--docs) with a [`key-value-list`](?path=/docs/components-content-key-value-list--docs). With an address the whole card opens the record, and with `skeleton="cascade"` the card and its list hold their place while the facts load.'}},confection:{guidance:``,components:{},events:[]}}},h={name:`The whole card opens the record`,args:{innerHTML:`<cf-card
  eyebrow="Project"
  heading="records-storefront-prod"
  href="#project"
  cue="View the project"
>
  <cf-key-value-list skeleton-rows="3">
    <cf-key-value-list-row label="Owner">Records team</cf-key-value-list-row>
    <cf-key-value-list-row label="Monthly spend">$12,480</cf-key-value-list-row>
    <cf-key-value-list-row label="Renewal date">March 1, 2027</cf-key-value-list-row>
  </cf-key-value-list>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},g={name:`While the facts load`,args:{innerHTML:`<cf-card eyebrow="Project" heading="records-storefront-prod" skeleton="cascade">
  <cf-key-value-list skeleton-rows="3">
    <cf-key-value-list-row label="Owner">Records team</cf-key-value-list-row>
    <cf-key-value-list-row label="Monthly spend">$12,480</cf-key-value-list-row>
    <cf-key-value-list-row label="Renewal date">March 1, 2027</cf-key-value-list-row>
  </cf-key-value-list>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dt=[`Sample1`,`Sample2`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "The whole card opens the record",
  "args": {
    "innerHTML": "<cf-card\\n  eyebrow=\\"Project\\"\\n  heading=\\"records-storefront-prod\\"\\n  href=\\"#project\\"\\n  cue=\\"View the project\\"\\n>\\n  <cf-key-value-list skeleton-rows=\\"3\\">\\n    <cf-key-value-list-row label=\\"Owner\\">Records team</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Monthly spend\\">$12,480</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Renewal date\\">March 1, 2027</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  "name": "While the facts load",
  "args": {
    "innerHTML": "<cf-card eyebrow=\\"Project\\" heading=\\"records-storefront-prod\\" skeleton=\\"cascade\\">\\n  <cf-key-value-list skeleton-rows=\\"3\\">\\n    <cf-key-value-list-row label=\\"Owner\\">Records team</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Monthly spend\\">$12,480</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Renewal date\\">March 1, 2027</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...g.parameters?.docs?.source}}}})))()}var pt=t({Sample1:()=>_,Sample2:()=>v,Sample3:()=>y,__namedExportsOrder:()=>ht,default:()=>mt}),mt,_,v,y,ht;function gt(){return(gt=e((()=>{n(),mt={render:r,title:`Examples/Charts/Burn-down and burn-up`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The work of a sprint or a project against its plan. Both are a [`line-chart`](?path=/docs/components-data-visualization-line-chart--docs): the measured series is a line in color, and the series with `plan: true` is the dashed ideal line. Dates that have not come yet hold `null`, so the measured line stops at today."}},confection:{guidance:``,components:{},events:[]}}},_={name:`Burn-down: the work that is left`,args:{label:`Story points remaining, sprint 41`,series:[{key:`left`,label:`Story points remaining`},{key:`ideal`,label:`Ideal`,plan:!0}],data:[{date:`2026-10-05`,values:{left:54,ideal:54}},{date:`2026-10-06`,values:{left:50,ideal:49.1}},{date:`2026-10-07`,values:{left:47,ideal:44.2}},{date:`2026-10-08`,values:{left:41,ideal:39.3}},{date:`2026-10-09`,values:{left:38,ideal:34.4}},{date:`2026-10-10`,values:{left:38,ideal:29.5}},{date:`2026-10-11`,values:{left:38,ideal:24.5}},{date:`2026-10-12`,values:{left:33,ideal:19.6}},{date:`2026-10-13`,values:{left:29,ideal:14.7}},{date:`2026-10-14`,values:{left:null,ideal:9.8}},{date:`2026-10-15`,values:{left:null,ideal:4.9}},{date:`2026-10-16`,values:{left:null,ideal:0}}],min:0,summary:`On October 13, 29 of 54 story points remain. The ideal line is at 15.`,innerHTML:``},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},v={name:`Burn-up: the work that is done, against a scope that grew`,args:{label:`Roadmap items completed, portal project`,series:[{key:`done`,label:`Completed`},{key:`scope`,label:`Scope`,slot:2},{key:`ideal`,label:`Ideal`,plan:!0}],data:[{date:`2026-10-05`,values:{done:0,scope:40,ideal:0}},{date:`2026-10-06`,values:{done:3,scope:40,ideal:2.9}},{date:`2026-10-07`,values:{done:5,scope:40,ideal:5.8}},{date:`2026-10-08`,values:{done:8,scope:40,ideal:8.6}},{date:`2026-10-09`,values:{done:11,scope:40,ideal:11.5}},{date:`2026-10-10`,values:{done:11,scope:40,ideal:14.4}},{date:`2026-10-11`,values:{done:11,scope:40,ideal:17.2}},{date:`2026-10-12`,values:{done:15,scope:40,ideal:20.1}},{date:`2026-10-13`,values:{done:18,scope:40,ideal:23}},{date:`2026-10-14`,values:{done:20,scope:46,ideal:25.9}},{date:`2026-10-15`,values:{done:24,scope:46,ideal:28.8}},{date:`2026-10-16`,values:{done:27,scope:46,ideal:31.6}},{date:`2026-10-17`,values:{done:null,scope:46,ideal:34.5}},{date:`2026-10-18`,values:{done:null,scope:46,ideal:37.4}},{date:`2026-10-19`,values:{done:null,scope:46,ideal:40.2}},{date:`2026-10-20`,values:{done:null,scope:46,ideal:43.1}},{date:`2026-10-21`,values:{done:null,scope:46,ideal:46}}],min:0,annotations:[{date:`2026-10-14`,series:`scope`,text:`Scope grew by 6 items`}],summary:`On October 16, 27 of 46 items are done. Scope grew by 6 items on October 14.`,innerHTML:``},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},y={name:`Burn-down, small`,args:{label:`Story points remaining, sprint 41`,size:`sm`,series:[{key:`left`,label:`Remaining`},{key:`ideal`,label:`Ideal`,plan:!0}],data:[{date:`2026-10-05`,values:{left:54,ideal:54}},{date:`2026-10-06`,values:{left:50,ideal:49.1}},{date:`2026-10-07`,values:{left:47,ideal:44.2}},{date:`2026-10-08`,values:{left:41,ideal:39.3}},{date:`2026-10-09`,values:{left:38,ideal:34.4}},{date:`2026-10-10`,values:{left:38,ideal:29.5}},{date:`2026-10-11`,values:{left:38,ideal:24.5}},{date:`2026-10-12`,values:{left:33,ideal:19.6}},{date:`2026-10-13`,values:{left:29,ideal:14.7}},{date:`2026-10-14`,values:{left:null,ideal:9.8}},{date:`2026-10-15`,values:{left:null,ideal:4.9}},{date:`2026-10-16`,values:{left:null,ideal:0}}],min:0,summary:`On October 13, 29 of 54 story points remain.`,innerHTML:``},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ht=[`Sample1`,`Sample2`,`Sample3`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  "name": "Burn-down: the work that is left",
  "args": {
    "label": "Story points remaining, sprint 41",
    "series": [
      {
        "key": "left",
        "label": "Story points remaining"
      },
      {
        "key": "ideal",
        "label": "Ideal",
        "plan": true
      }
    ],
    "data": [
      {
        "date": "2026-10-05",
        "values": {
          "left": 54,
          "ideal": 54
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "left": 50,
          "ideal": 49.1
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "left": 47,
          "ideal": 44.2
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "left": 41,
          "ideal": 39.3
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "left": 38,
          "ideal": 34.4
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "left": 38,
          "ideal": 29.5
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "left": 38,
          "ideal": 24.5
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "left": 33,
          "ideal": 19.6
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "left": 29,
          "ideal": 14.7
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "left": null,
          "ideal": 9.8
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "left": null,
          "ideal": 4.9
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "left": null,
          "ideal": 0
        }
      }
    ],
    "min": 0,
    "summary": "On October 13, 29 of 54 story points remain. The ideal line is at 15.",
    "innerHTML": ""
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  "name": "Burn-up: the work that is done, against a scope that grew",
  "args": {
    "label": "Roadmap items completed, portal project",
    "series": [
      {
        "key": "done",
        "label": "Completed"
      },
      {
        "key": "scope",
        "label": "Scope",
        "slot": 2
      },
      {
        "key": "ideal",
        "label": "Ideal",
        "plan": true
      }
    ],
    "data": [
      {
        "date": "2026-10-05",
        "values": {
          "done": 0,
          "scope": 40,
          "ideal": 0
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "done": 3,
          "scope": 40,
          "ideal": 2.9
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "done": 5,
          "scope": 40,
          "ideal": 5.8
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "done": 8,
          "scope": 40,
          "ideal": 8.6
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "done": 11,
          "scope": 40,
          "ideal": 11.5
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "done": 11,
          "scope": 40,
          "ideal": 14.4
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "done": 11,
          "scope": 40,
          "ideal": 17.2
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "done": 15,
          "scope": 40,
          "ideal": 20.1
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "done": 18,
          "scope": 40,
          "ideal": 23
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "done": 20,
          "scope": 46,
          "ideal": 25.9
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "done": 24,
          "scope": 46,
          "ideal": 28.8
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "done": 27,
          "scope": 46,
          "ideal": 31.6
        }
      },
      {
        "date": "2026-10-17",
        "values": {
          "done": null,
          "scope": 46,
          "ideal": 34.5
        }
      },
      {
        "date": "2026-10-18",
        "values": {
          "done": null,
          "scope": 46,
          "ideal": 37.4
        }
      },
      {
        "date": "2026-10-19",
        "values": {
          "done": null,
          "scope": 46,
          "ideal": 40.2
        }
      },
      {
        "date": "2026-10-20",
        "values": {
          "done": null,
          "scope": 46,
          "ideal": 43.1
        }
      },
      {
        "date": "2026-10-21",
        "values": {
          "done": null,
          "scope": 46,
          "ideal": 46
        }
      }
    ],
    "min": 0,
    "annotations": [
      {
        "date": "2026-10-14",
        "series": "scope",
        "text": "Scope grew by 6 items"
      }
    ],
    "summary": "On October 16, 27 of 46 items are done. Scope grew by 6 items on October 14.",
    "innerHTML": ""
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  "name": "Burn-down, small",
  "args": {
    "label": "Story points remaining, sprint 41",
    "size": "sm",
    "series": [
      {
        "key": "left",
        "label": "Remaining"
      },
      {
        "key": "ideal",
        "label": "Ideal",
        "plan": true
      }
    ],
    "data": [
      {
        "date": "2026-10-05",
        "values": {
          "left": 54,
          "ideal": 54
        }
      },
      {
        "date": "2026-10-06",
        "values": {
          "left": 50,
          "ideal": 49.1
        }
      },
      {
        "date": "2026-10-07",
        "values": {
          "left": 47,
          "ideal": 44.2
        }
      },
      {
        "date": "2026-10-08",
        "values": {
          "left": 41,
          "ideal": 39.3
        }
      },
      {
        "date": "2026-10-09",
        "values": {
          "left": 38,
          "ideal": 34.4
        }
      },
      {
        "date": "2026-10-10",
        "values": {
          "left": 38,
          "ideal": 29.5
        }
      },
      {
        "date": "2026-10-11",
        "values": {
          "left": 38,
          "ideal": 24.5
        }
      },
      {
        "date": "2026-10-12",
        "values": {
          "left": 33,
          "ideal": 19.6
        }
      },
      {
        "date": "2026-10-13",
        "values": {
          "left": 29,
          "ideal": 14.7
        }
      },
      {
        "date": "2026-10-14",
        "values": {
          "left": null,
          "ideal": 9.8
        }
      },
      {
        "date": "2026-10-15",
        "values": {
          "left": null,
          "ideal": 4.9
        }
      },
      {
        "date": "2026-10-16",
        "values": {
          "left": null,
          "ideal": 0
        }
      }
    ],
    "min": 0,
    "summary": "On October 13, 29 of 54 story points remain.",
    "innerHTML": ""
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...y.parameters?.docs?.source}}}})))()}var _t=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>tn,default:()=>en}),en,b,x,S,tn;function nn(){return(nn=e((()=>{n(),en={render:r,title:`Examples/Charts/Throughput`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"How much work a team finishes each week, with a rolling average that smooths the weeks out. It is a [`combo-chart`](?path=/docs/components-data-visualization-combo-chart--docs) with two series: the weekly count as bars, and the average as a line. A few lines of code compute the average before the chart gets its data."}},confection:{guidance:``,components:{},events:[]}}},b={name:`Fourteen weeks, 4-week average`,args:{label:`Tickets closed each week, July to October 2026`,categoryLabel:`Week of`,series:[{key:`closed`,label:`Tickets closed`,type:`bar`},{key:`average`,label:`4-week average`,type:`line`}],data:[{label:`Jul 27`,values:{closed:9,average:null}},{label:`Aug 3`,values:{closed:12,average:null}},{label:`Aug 10`,values:{closed:7,average:null}},{label:`Aug 17`,values:{closed:11,average:9.8}},{label:`Aug 24`,values:{closed:14,average:11}},{label:`Aug 31`,values:{closed:10,average:10.5}},{label:`Sep 7`,values:{closed:8,average:10.8}},{label:`Sep 14`,values:{closed:13,average:11.3}},{label:`Sep 21`,values:{closed:15,average:11.5}},{label:`Sep 28`,values:{closed:12,average:12}},{label:`Oct 5`,values:{closed:9,average:12.3}},{label:`Oct 12`,values:{closed:16,average:13}},{label:`Oct 19`,values:{closed:14,average:12.8}},{label:`Oct 26`,values:{closed:17,average:14}}],annotations:[{label:`Sep 7`,series:`closed`,text:`Labor Day week`}],summary:`The team closed 17 tickets in the week of October 26, its highest week.`,innerHTML:``},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},x={name:`Eight weeks, 2-week average, small`,args:{label:`Tickets closed each week, September and October 2026`,size:`sm`,categoryLabel:`Week of`,series:[{key:`closed`,label:`Tickets closed`,type:`bar`},{key:`average`,label:`2-week average`,type:`line`}],data:[{label:`Sep 7`,values:{closed:8,average:9}},{label:`Sep 14`,values:{closed:13,average:10.5}},{label:`Sep 21`,values:{closed:15,average:14}},{label:`Sep 28`,values:{closed:12,average:13.5}},{label:`Oct 5`,values:{closed:9,average:10.5}},{label:`Oct 12`,values:{closed:16,average:12.5}},{label:`Oct 19`,values:{closed:14,average:15}},{label:`Oct 26`,values:{closed:17,average:15.5}}],summary:`The 2-week average rose from 10.5 to 15.5 tickets.`,innerHTML:``},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`Six weeks, 3-week average, large`,args:{label:`Tickets closed each week, from September 21, 2026`,size:`lg`,categoryLabel:`Week of`,series:[{key:`closed`,label:`Tickets closed`,type:`bar`},{key:`average`,label:`3-week average`,type:`line`}],data:[{label:`Sep 21`,values:{closed:15,average:12}},{label:`Sep 28`,values:{closed:12,average:13.3}},{label:`Oct 5`,values:{closed:9,average:12}},{label:`Oct 12`,values:{closed:16,average:12.3}},{label:`Oct 19`,values:{closed:14,average:13}},{label:`Oct 26`,values:{closed:17,average:15.7}}],summary:`The team closed between 9 and 17 tickets a week.`,innerHTML:``},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},tn=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Fourteen weeks, 4-week average",
  "args": {
    "label": "Tickets closed each week, July to October 2026",
    "categoryLabel": "Week of",
    "series": [
      {
        "key": "closed",
        "label": "Tickets closed",
        "type": "bar"
      },
      {
        "key": "average",
        "label": "4-week average",
        "type": "line"
      }
    ],
    "data": [
      {
        "label": "Jul 27",
        "values": {
          "closed": 9,
          "average": null
        }
      },
      {
        "label": "Aug 3",
        "values": {
          "closed": 12,
          "average": null
        }
      },
      {
        "label": "Aug 10",
        "values": {
          "closed": 7,
          "average": null
        }
      },
      {
        "label": "Aug 17",
        "values": {
          "closed": 11,
          "average": 9.8
        }
      },
      {
        "label": "Aug 24",
        "values": {
          "closed": 14,
          "average": 11
        }
      },
      {
        "label": "Aug 31",
        "values": {
          "closed": 10,
          "average": 10.5
        }
      },
      {
        "label": "Sep 7",
        "values": {
          "closed": 8,
          "average": 10.8
        }
      },
      {
        "label": "Sep 14",
        "values": {
          "closed": 13,
          "average": 11.3
        }
      },
      {
        "label": "Sep 21",
        "values": {
          "closed": 15,
          "average": 11.5
        }
      },
      {
        "label": "Sep 28",
        "values": {
          "closed": 12,
          "average": 12
        }
      },
      {
        "label": "Oct 5",
        "values": {
          "closed": 9,
          "average": 12.3
        }
      },
      {
        "label": "Oct 12",
        "values": {
          "closed": 16,
          "average": 13
        }
      },
      {
        "label": "Oct 19",
        "values": {
          "closed": 14,
          "average": 12.8
        }
      },
      {
        "label": "Oct 26",
        "values": {
          "closed": 17,
          "average": 14
        }
      }
    ],
    "annotations": [
      {
        "label": "Sep 7",
        "series": "closed",
        "text": "Labor Day week"
      }
    ],
    "summary": "The team closed 17 tickets in the week of October 26, its highest week.",
    "innerHTML": ""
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
  "name": "Eight weeks, 2-week average, small",
  "args": {
    "label": "Tickets closed each week, September and October 2026",
    "size": "sm",
    "categoryLabel": "Week of",
    "series": [
      {
        "key": "closed",
        "label": "Tickets closed",
        "type": "bar"
      },
      {
        "key": "average",
        "label": "2-week average",
        "type": "line"
      }
    ],
    "data": [
      {
        "label": "Sep 7",
        "values": {
          "closed": 8,
          "average": 9
        }
      },
      {
        "label": "Sep 14",
        "values": {
          "closed": 13,
          "average": 10.5
        }
      },
      {
        "label": "Sep 21",
        "values": {
          "closed": 15,
          "average": 14
        }
      },
      {
        "label": "Sep 28",
        "values": {
          "closed": 12,
          "average": 13.5
        }
      },
      {
        "label": "Oct 5",
        "values": {
          "closed": 9,
          "average": 10.5
        }
      },
      {
        "label": "Oct 12",
        "values": {
          "closed": 16,
          "average": 12.5
        }
      },
      {
        "label": "Oct 19",
        "values": {
          "closed": 14,
          "average": 15
        }
      },
      {
        "label": "Oct 26",
        "values": {
          "closed": 17,
          "average": 15.5
        }
      }
    ],
    "summary": "The 2-week average rose from 10.5 to 15.5 tickets.",
    "innerHTML": ""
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
  "name": "Six weeks, 3-week average, large",
  "args": {
    "label": "Tickets closed each week, from September 21, 2026",
    "size": "lg",
    "categoryLabel": "Week of",
    "series": [
      {
        "key": "closed",
        "label": "Tickets closed",
        "type": "bar"
      },
      {
        "key": "average",
        "label": "3-week average",
        "type": "line"
      }
    ],
    "data": [
      {
        "label": "Sep 21",
        "values": {
          "closed": 15,
          "average": 12
        }
      },
      {
        "label": "Sep 28",
        "values": {
          "closed": 12,
          "average": 13.3
        }
      },
      {
        "label": "Oct 5",
        "values": {
          "closed": 9,
          "average": 12
        }
      },
      {
        "label": "Oct 12",
        "values": {
          "closed": 16,
          "average": 12.3
        }
      },
      {
        "label": "Oct 19",
        "values": {
          "closed": 14,
          "average": 13
        }
      },
      {
        "label": "Oct 26",
        "values": {
          "closed": 17,
          "average": 15.7
        }
      }
    ],
    "summary": "The team closed between 9 and 17 tickets a week.",
    "innerHTML": ""
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var rn=t({Sample1:()=>C,__namedExportsOrder:()=>on,default:()=>an}),an,C,on;function sn(){return(sn=e((()=>{n(),an={render:r,title:`Examples/Diagrams/Ownership chart`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"Which company owns which, and how much of it. It is a [`diagram-canvas`](?path=/docs/components-canvases-diagram-canvas--docs) that runs down, with the share as the label of each [`connector`](?path=/docs/components-diagram-connector--docs). A dashed line is a part and a solid line the whole. The companies are made up."}},confection:{guidance:``,components:{},events:[]}}},C={name:`A holding and three companies`,args:{innerHTML:`<cf-diagram-canvas
  direction="down"
  label="The holding owns all of Brightcart and Coinwell, and part of Northhaul"
>
  <cf-diagram-node
    id="own-top"
    label="Orchard Holding"
    icon="briefcase"
    emphasis="strong"
  ></cf-diagram-node>
  <cf-diagram-node id="own-shop" label="Brightcart" color="2">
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
  <cf-diagram-node id="own-pay" label="Coinwell" color="5">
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
        fill="var(--cf-color-dataviz-categorical-4)"
        fill-opacity="0.85"
      />
    </svg>
  </cf-diagram-node>
  <cf-diagram-node id="own-ship" label="Northhaul" color="1" badge="New">
    <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1l11 21H1z" fill="var(--cf-color-dataviz-categorical-1)" />
      <path d="M12 9l5 10H7z" fill="white" />
    </svg>
  </cf-diagram-node>
  <cf-connector from="own-top" to="own-shop" label="100%"></cf-connector>
  <cf-connector from="own-top" to="own-pay" label="100%"></cf-connector>
  <cf-connector from="own-top" to="own-ship" label="35%" line="dashed"></cf-connector>
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},on=[`Sample1`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  "name": "A holding and three companies",
  "args": {
    "innerHTML": "<cf-diagram-canvas\\n  direction=\\"down\\"\\n  label=\\"The holding owns all of Brightcart and Coinwell, and part of Northhaul\\"\\n>\\n  <cf-diagram-node\\n    id=\\"own-top\\"\\n    label=\\"Orchard Holding\\"\\n    icon=\\"briefcase\\"\\n    emphasis=\\"strong\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node id=\\"own-shop\\" label=\\"Brightcart\\" color=\\"2\\">\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <rect\\n        width=\\"24\\"\\n        height=\\"24\\"\\n        rx=\\"6\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-2)\\"\\n      />\\n      <path d=\\"M6 8h12l-1.5 8h-9z\\" fill=\\"white\\" />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node id=\\"own-pay\\" label=\\"Coinwell\\" color=\\"5\\">\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <circle\\n        cx=\\"9\\"\\n        cy=\\"12\\"\\n        r=\\"7\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-5)\\"\\n      />\\n      <circle\\n        cx=\\"16\\"\\n        cy=\\"12\\"\\n        r=\\"6\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-4)\\"\\n        fill-opacity=\\"0.85\\"\\n      />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node id=\\"own-ship\\" label=\\"Northhaul\\" color=\\"1\\" badge=\\"New\\">\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <path d=\\"M12 1l11 21H1z\\" fill=\\"var(--cf-color-dataviz-categorical-1)\\" />\\n      <path d=\\"M12 9l5 10H7z\\" fill=\\"white\\" />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-connector from=\\"own-top\\" to=\\"own-shop\\" label=\\"100%\\"></cf-connector>\\n  <cf-connector from=\\"own-top\\" to=\\"own-pay\\" label=\\"100%\\"></cf-connector>\\n  <cf-connector from=\\"own-top\\" to=\\"own-ship\\" label=\\"35%\\" line=\\"dashed\\"></cf-connector>\\n</cf-diagram-canvas>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...C.parameters?.docs?.source}}}})))()}var cn=t({Sample1:()=>w,__namedExportsOrder:()=>un,default:()=>ln}),ln,w,un;function dn(){return(dn=e((()=>{n(),ln={render:r,title:`Examples/Diagrams/Supply chain`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:'Who delivers what to whom, and where it is stuck. It is a [`diagram-canvas`](?path=/docs/components-canvases-diagram-canvas--docs) with one [`diagram-node`](?path=/docs/components-diagram-diagram-node--docs) for each company. The connector with `state="broken"` shows a delivery that does not arrive. The companies are made up.'}},confection:{guidance:``,components:{},events:[]}}},w={name:`Two suppliers, a factory and two ways to sell`,args:{innerHTML:`<cf-diagram-canvas label="Two suppliers deliver to the factory, which delivers to two shops">
  <cf-diagram-node
    id="chain-wood"
    label="Mapleworks"
    detail="Wood, 60% of the cost"
    color="8"
  >
    <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="10"
        height="10"
        fill="var(--cf-color-dataviz-categorical-8)"
      />
      <rect
        x="13"
        y="1"
        width="10"
        height="10"
        rx="5"
        fill="var(--cf-color-dataviz-categorical-8)"
      />
      <rect
        x="1"
        y="13"
        width="10"
        height="10"
        rx="5"
        fill="var(--cf-color-dataviz-categorical-8)"
      />
      <rect
        x="13"
        y="13"
        width="10"
        height="10"
        fill="var(--cf-color-dataviz-categorical-8)"
      />
    </svg>
  </cf-diagram-node>
  <cf-diagram-node
    id="chain-cloth"
    label="Fibra"
    detail="Cloth, 25% of the cost"
    color="7"
  >
    <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M2 6c5-5 15 5 20 0M2 12c5-5 15 5 20 0M2 18c5-5 15 5 20 0"
        fill="none"
        stroke="var(--cf-color-dataviz-categorical-7)"
        stroke-width="3"
        stroke-linecap="round"
      />
    </svg>
  </cf-diagram-node>
  <cf-diagram-node
    id="chain-factory"
    label="Our factory"
    icon="wrench"
    emphasis="strong"
    detail="Chairs"
  ></cf-diagram-node>
  <cf-diagram-node
    id="chain-shop"
    label="Brightcart"
    detail="Sells online"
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
  <cf-diagram-node
    id="chain-store"
    label="Own stores"
    icon="bag"
    detail="12 stores"
  ></cf-diagram-node>
  <cf-connector from="chain-wood" to="chain-factory" label="Weekly" color="8"></cf-connector>
  <cf-connector
    from="chain-cloth"
    to="chain-factory"
    label="Monthly"
    color="7"
    state="broken"
  ></cf-connector>
  <cf-connector from="chain-factory" to="chain-shop" color="2"></cf-connector>
  <cf-connector from="chain-factory" to="chain-store"></cf-connector>
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},un=[`Sample1`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  "name": "Two suppliers, a factory and two ways to sell",
  "args": {
    "innerHTML": "<cf-diagram-canvas label=\\"Two suppliers deliver to the factory, which delivers to two shops\\">\\n  <cf-diagram-node\\n    id=\\"chain-wood\\"\\n    label=\\"Mapleworks\\"\\n    detail=\\"Wood, 60% of the cost\\"\\n    color=\\"8\\"\\n  >\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <rect\\n        x=\\"1\\"\\n        y=\\"1\\"\\n        width=\\"10\\"\\n        height=\\"10\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-8)\\"\\n      />\\n      <rect\\n        x=\\"13\\"\\n        y=\\"1\\"\\n        width=\\"10\\"\\n        height=\\"10\\"\\n        rx=\\"5\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-8)\\"\\n      />\\n      <rect\\n        x=\\"1\\"\\n        y=\\"13\\"\\n        width=\\"10\\"\\n        height=\\"10\\"\\n        rx=\\"5\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-8)\\"\\n      />\\n      <rect\\n        x=\\"13\\"\\n        y=\\"13\\"\\n        width=\\"10\\"\\n        height=\\"10\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-8)\\"\\n      />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"chain-cloth\\"\\n    label=\\"Fibra\\"\\n    detail=\\"Cloth, 25% of the cost\\"\\n    color=\\"7\\"\\n  >\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <path\\n        d=\\"M2 6c5-5 15 5 20 0M2 12c5-5 15 5 20 0M2 18c5-5 15 5 20 0\\"\\n        fill=\\"none\\"\\n        stroke=\\"var(--cf-color-dataviz-categorical-7)\\"\\n        stroke-width=\\"3\\"\\n        stroke-linecap=\\"round\\"\\n      />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"chain-factory\\"\\n    label=\\"Our factory\\"\\n    icon=\\"wrench\\"\\n    emphasis=\\"strong\\"\\n    detail=\\"Chairs\\"\\n  ></cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"chain-shop\\"\\n    label=\\"Brightcart\\"\\n    detail=\\"Sells online\\"\\n    color=\\"2\\"\\n  >\\n    <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n      <rect\\n        width=\\"24\\"\\n        height=\\"24\\"\\n        rx=\\"6\\"\\n        fill=\\"var(--cf-color-dataviz-categorical-2)\\"\\n      />\\n      <path d=\\"M6 8h12l-1.5 8h-9z\\" fill=\\"white\\" />\\n    </svg>\\n  </cf-diagram-node>\\n  <cf-diagram-node\\n    id=\\"chain-store\\"\\n    label=\\"Own stores\\"\\n    icon=\\"bag\\"\\n    detail=\\"12 stores\\"\\n  ></cf-diagram-node>\\n  <cf-connector from=\\"chain-wood\\" to=\\"chain-factory\\" label=\\"Weekly\\" color=\\"8\\"></cf-connector>\\n  <cf-connector\\n    from=\\"chain-cloth\\"\\n    to=\\"chain-factory\\"\\n    label=\\"Monthly\\"\\n    color=\\"7\\"\\n    state=\\"broken\\"\\n  ></cf-connector>\\n  <cf-connector from=\\"chain-factory\\" to=\\"chain-shop\\" color=\\"2\\"></cf-connector>\\n  <cf-connector from=\\"chain-factory\\" to=\\"chain-store\\"></cf-connector>\\n</cf-diagram-canvas>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}var fn=t({Sample1:()=>T,__namedExportsOrder:()=>mn,default:()=>pn}),pn,T,mn;function hn(){return(hn=e((()=>{n(),pn={render:r,title:`Examples/Diagrams/System with partners`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A system that hands work to other companies, each with its own logo and color. It is a [`diagram-canvas`](?path=/docs/components-canvases-diagram-canvas--docs) with a [`diagram-group`](?path=/docs/components-diagram-diagram-group--docs) for our side and one for the partners. The logo of a company goes into the slot [`icon`](?path=/docs/components-media-icon--docs) of its [`diagram-node`](?path=/docs/components-diagram-diagram-node--docs), and the connector to it has the same color. The companies are made up."}},confection:{guidance:``,components:{},events:[]}}},T={name:`An online shop and three partners`,args:{innerHTML:`<cf-diagram-canvas label="Brightcart takes an order. Coinwell takes the money, Northhaul brings the parcel, and Pingpost tells the customer.">
  <cf-diagram-node id="shop-customer" label="Customer" icon="person"></cf-diagram-node>
  <cf-diagram-group label="Brightcart" detail="Our own systems" color="2">
    <cf-diagram-node
      id="shop-site"
      label="Online shop"
      detail="Website"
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
    <cf-diagram-node id="shop-orders" label="Orders" icon="server"></cf-diagram-node>
  </cf-diagram-group>
  <cf-diagram-group label="Partners" border="dashed">
    <cf-diagram-node id="shop-pay" label="Coinwell" detail="Payments" color="5">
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
          fill="var(--cf-color-dataviz-categorical-4)"
          fill-opacity="0.85"
        />
      </svg>
    </cf-diagram-node>
    <cf-diagram-node
      id="shop-ship"
      label="Northhaul"
      detail="Delivery"
      color="1"
    >
      <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 1l11 21H1z" fill="var(--cf-color-dataviz-categorical-1)" />
        <path d="M12 9l5 10H7z" fill="white" />
      </svg>
    </cf-diagram-node>
    <cf-diagram-node
      id="shop-mail"
      label="Pingpost"
      detail="Messages"
      color="3"
    >
      <svg slot="icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle
          cx="12"
          cy="12"
          r="11"
          fill="var(--cf-color-dataviz-categorical-3)"
        />
        <path d="M5 9l7 5 7-5v7H5z" fill="white" />
      </svg>
    </cf-diagram-node>
  </cf-diagram-group>
  <cf-connector from="shop-customer" to="shop-site"></cf-connector>
  <cf-connector from="shop-site" to="shop-orders"></cf-connector>
  <cf-connector from="shop-orders" to="shop-pay" label="Charge" color="5"></cf-connector>
  <cf-connector from="shop-orders" to="shop-ship" label="Parcel" color="1"></cf-connector>
  <cf-connector
    from="shop-orders"
    to="shop-mail"
    label="Order sent"
    line="dashed"
    color="3"
  ></cf-connector>
</cf-diagram-canvas>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},mn=[`Sample1`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  "name": "An online shop and three partners",
  "args": {
    "innerHTML": "<cf-diagram-canvas label=\\"Brightcart takes an order. Coinwell takes the money, Northhaul brings the parcel, and Pingpost tells the customer.\\">\\n  <cf-diagram-node id=\\"shop-customer\\" label=\\"Customer\\" icon=\\"person\\"></cf-diagram-node>\\n  <cf-diagram-group label=\\"Brightcart\\" detail=\\"Our own systems\\" color=\\"2\\">\\n    <cf-diagram-node\\n      id=\\"shop-site\\"\\n      label=\\"Online shop\\"\\n      detail=\\"Website\\"\\n      color=\\"2\\"\\n    >\\n      <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n        <rect\\n          width=\\"24\\"\\n          height=\\"24\\"\\n          rx=\\"6\\"\\n          fill=\\"var(--cf-color-dataviz-categorical-2)\\"\\n        />\\n        <path d=\\"M6 8h12l-1.5 8h-9z\\" fill=\\"white\\" />\\n      </svg>\\n    </cf-diagram-node>\\n    <cf-diagram-node id=\\"shop-orders\\" label=\\"Orders\\" icon=\\"server\\"></cf-diagram-node>\\n  </cf-diagram-group>\\n  <cf-diagram-group label=\\"Partners\\" border=\\"dashed\\">\\n    <cf-diagram-node id=\\"shop-pay\\" label=\\"Coinwell\\" detail=\\"Payments\\" color=\\"5\\">\\n      <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n        <circle\\n          cx=\\"9\\"\\n          cy=\\"12\\"\\n          r=\\"7\\"\\n          fill=\\"var(--cf-color-dataviz-categorical-5)\\"\\n        />\\n        <circle\\n          cx=\\"16\\"\\n          cy=\\"12\\"\\n          r=\\"6\\"\\n          fill=\\"var(--cf-color-dataviz-categorical-4)\\"\\n          fill-opacity=\\"0.85\\"\\n        />\\n      </svg>\\n    </cf-diagram-node>\\n    <cf-diagram-node\\n      id=\\"shop-ship\\"\\n      label=\\"Northhaul\\"\\n      detail=\\"Delivery\\"\\n      color=\\"1\\"\\n    >\\n      <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n        <path d=\\"M12 1l11 21H1z\\" fill=\\"var(--cf-color-dataviz-categorical-1)\\" />\\n        <path d=\\"M12 9l5 10H7z\\" fill=\\"white\\" />\\n      </svg>\\n    </cf-diagram-node>\\n    <cf-diagram-node\\n      id=\\"shop-mail\\"\\n      label=\\"Pingpost\\"\\n      detail=\\"Messages\\"\\n      color=\\"3\\"\\n    >\\n      <svg slot=\\"icon\\" viewBox=\\"0 0 24 24\\" aria-hidden=\\"true\\">\\n        <circle\\n          cx=\\"12\\"\\n          cy=\\"12\\"\\n          r=\\"11\\"\\n          fill=\\"var(--cf-color-dataviz-categorical-3)\\"\\n        />\\n        <path d=\\"M5 9l7 5 7-5v7H5z\\" fill=\\"white\\" />\\n      </svg>\\n    </cf-diagram-node>\\n  </cf-diagram-group>\\n  <cf-connector from=\\"shop-customer\\" to=\\"shop-site\\"></cf-connector>\\n  <cf-connector from=\\"shop-site\\" to=\\"shop-orders\\"></cf-connector>\\n  <cf-connector from=\\"shop-orders\\" to=\\"shop-pay\\" label=\\"Charge\\" color=\\"5\\"></cf-connector>\\n  <cf-connector from=\\"shop-orders\\" to=\\"shop-ship\\" label=\\"Parcel\\" color=\\"1\\"></cf-connector>\\n  <cf-connector\\n    from=\\"shop-orders\\"\\n    to=\\"shop-mail\\"\\n    label=\\"Order sent\\"\\n    line=\\"dashed\\"\\n    color=\\"3\\"\\n  ></cf-connector>\\n</cf-diagram-canvas>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...T.parameters?.docs?.source}}}})))()}var gn=t({Sample1:()=>E,__namedExportsOrder:()=>er,default:()=>_n}),_n,E,er;function tr(){return(tr=e((()=>{n(),_n={render:r,title:`Examples/Documents/Architecture sheet`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A drawing of a system for a review, with everything a reader needs beside it. It is a [`diagram-canvas`](?path=/docs/components-canvases-diagram-canvas--docs) over a numbered list and a list of open points, closed by a [`drawing-title-block`](?path=/docs/components-diagram-drawing-title-block--docs). The numbers in the list are the steps on the connectors."}},confection:{guidance:``,components:{},events:[]}}},E={name:`A booking system in review`,args:{innerHTML:`<div class="cf-stack">
  <cf-diagram-canvas label="Staff reach the booking service over a VPN, and every booking is copied to the data warehouse">
    <cf-diagram-group label="Office network" border="dashed">
      <cf-diagram-node
        id="sheet-staff"
        shape="stack"
        label="Booking staff"
        icon="users"
      ></cf-diagram-node>
    </cf-diagram-group>
    <cf-diagram-group
      label="Service network"
      detail="Run by the platform team"
      border="dashed"
    >
      <cf-diagram-node id="sheet-gateway" label="VPN gateway" icon="shield"></cf-diagram-node>
      <cf-diagram-group label="Project: booking" color="1">
        <cf-diagram-node
          id="sheet-app"
          label="Booking service"
          icon="server"
          badge="New"
        ></cf-diagram-node>
        <cf-diagram-node
          id="sheet-data"
          shape="cylinder"
          label="Bookings"
          detail="Database"
        ></cf-diagram-node>
        <cf-diagram-node
          id="sheet-copy"
          shape="cylinder"
          label="Data warehouse"
          detail="Reports"
        ></cf-diagram-node>
      </cf-diagram-group>
    </cf-diagram-group>
    <cf-connector from="sheet-staff" to="sheet-gateway" step="1" arrows="both"></cf-connector>
    <cf-connector from="sheet-gateway" to="sheet-app" step="2" arrows="both"></cf-connector>
    <cf-connector from="sheet-app" to="sheet-data" step="3" arrows="both"></cf-connector>
    <cf-connector from="sheet-app" to="sheet-copy" step="4" line="dashed"></cf-connector>
  </cf-diagram-canvas>
  <div class="cf-grid">
    <section aria-label="Flow">
      <ol>
        <li>Staff connect from the office network.</li>
        <li>The gateway sends the request to the booking service.</li>
        <li>The service reads and writes the bookings.</li>
        <li>Each new booking is copied to the data warehouse.</li>
      </ol>
    </section>
    <section aria-label="Open points">
      <ul>
        <li>Who approves access to the data warehouse?</li>
        <li>The gateway has one tunnel until the second line is ready.</li>
      </ul>
    </section>
  </div>
  <div class="cf-drawing-title-block">
    <div class="cf-drawing-title-block__header">
      <h2 class="cf-drawing-title-block__title">
        Booking system, network and data
      </h2>
    </div>
    <dl class="cf-drawing-title-block__fields">
      <div class="cf-drawing-title-block__field">
        <dt class="cf-drawing-title-block__field-label">Project</dt>
        <dd class="cf-drawing-title-block__field-value">Booking</dd>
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
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},er=[`Sample1`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  "name": "A booking system in review",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <cf-diagram-canvas label=\\"Staff reach the booking service over a VPN, and every booking is copied to the data warehouse\\">\\n    <cf-diagram-group label=\\"Office network\\" border=\\"dashed\\">\\n      <cf-diagram-node\\n        id=\\"sheet-staff\\"\\n        shape=\\"stack\\"\\n        label=\\"Booking staff\\"\\n        icon=\\"users\\"\\n      ></cf-diagram-node>\\n    </cf-diagram-group>\\n    <cf-diagram-group\\n      label=\\"Service network\\"\\n      detail=\\"Run by the platform team\\"\\n      border=\\"dashed\\"\\n    >\\n      <cf-diagram-node id=\\"sheet-gateway\\" label=\\"VPN gateway\\" icon=\\"shield\\"></cf-diagram-node>\\n      <cf-diagram-group label=\\"Project: booking\\" color=\\"1\\">\\n        <cf-diagram-node\\n          id=\\"sheet-app\\"\\n          label=\\"Booking service\\"\\n          icon=\\"server\\"\\n          badge=\\"New\\"\\n        ></cf-diagram-node>\\n        <cf-diagram-node\\n          id=\\"sheet-data\\"\\n          shape=\\"cylinder\\"\\n          label=\\"Bookings\\"\\n          detail=\\"Database\\"\\n        ></cf-diagram-node>\\n        <cf-diagram-node\\n          id=\\"sheet-copy\\"\\n          shape=\\"cylinder\\"\\n          label=\\"Data warehouse\\"\\n          detail=\\"Reports\\"\\n        ></cf-diagram-node>\\n      </cf-diagram-group>\\n    </cf-diagram-group>\\n    <cf-connector from=\\"sheet-staff\\" to=\\"sheet-gateway\\" step=\\"1\\" arrows=\\"both\\"></cf-connector>\\n    <cf-connector from=\\"sheet-gateway\\" to=\\"sheet-app\\" step=\\"2\\" arrows=\\"both\\"></cf-connector>\\n    <cf-connector from=\\"sheet-app\\" to=\\"sheet-data\\" step=\\"3\\" arrows=\\"both\\"></cf-connector>\\n    <cf-connector from=\\"sheet-app\\" to=\\"sheet-copy\\" step=\\"4\\" line=\\"dashed\\"></cf-connector>\\n  </cf-diagram-canvas>\\n  <div class=\\"cf-grid\\">\\n    <section aria-label=\\"Flow\\">\\n      <ol>\\n        <li>Staff connect from the office network.</li>\\n        <li>The gateway sends the request to the booking service.</li>\\n        <li>The service reads and writes the bookings.</li>\\n        <li>Each new booking is copied to the data warehouse.</li>\\n      </ol>\\n    </section>\\n    <section aria-label=\\"Open points\\">\\n      <ul>\\n        <li>Who approves access to the data warehouse?</li>\\n        <li>The gateway has one tunnel until the second line is ready.</li>\\n      </ul>\\n    </section>\\n  </div>\\n  <div class=\\"cf-drawing-title-block\\">\\n    <div class=\\"cf-drawing-title-block__header\\">\\n      <h2 class=\\"cf-drawing-title-block__title\\">\\n        Booking system, network and data\\n      </h2>\\n    </div>\\n    <dl class=\\"cf-drawing-title-block__fields\\">\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Project</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">Booking</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Status</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">In review</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Date</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">October 28, 2026</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Owner</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">Platform team</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Version</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">0.3.0</dd>\\n      </div>\\n      <div class=\\"cf-drawing-title-block__field\\">\\n        <dt class=\\"cf-drawing-title-block__field-label\\">Sheet</dt>\\n        <dd class=\\"cf-drawing-title-block__field-value\\">1 of 1</dd>\\n      </div>\\n    </dl>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...E.parameters?.docs?.source}}}})))()}var nr=t({Sample1:()=>D,Sample2:()=>O,__namedExportsOrder:()=>ir,default:()=>rr}),rr,D,O,ir;function ar(){return(ar=e((()=>{n(),rr={render:r,title:`Examples/Documents/Cover page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The first page of a report: whose it is, what it is, and the facts a reader files it by. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`stack`](?path=/docs/components-layout-primitives-stack--docs): the logo, an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), the [`page-title`](?path=/docs/components-text-styles-page-title--docs), a [`lead-paragraph`](?path=/docs/components-text-styles-lead-paragraph--docs), and under a [`divider`](?path=/docs/components-content-divider--docs) a [`key-value-list`](?path=/docs/components-content-key-value-list--docs) with the date, the version, the handling level and the author. The cover has no page number."}},confection:{guidance:``,components:{},events:[]}}},D={name:`A report with four facts`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Cover page">
    <div class="cf-document-page__body">
      <div class="cf-stack cf-stack--loose">
        <svg
          width="64"
          height="64"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <header class="cf-stack">
          <p class="cf-eyebrow-label">Records office</p>
          <h1 class="cf-page-title">Quarterly platform report</h1>
          <p class="cf-lead-paragraph">
            Spend, security findings and recommendations for July 1 to September
            30, 2026, with a decision on a virtual machine commitment.
          </p>
        </header>
        <hr class="cf-divider">
        <cf-key-value-list>
          <cf-key-value-list-row label="Date">October 30, 2026</cf-key-value-list-row>
          <cf-key-value-list-row label="Version">1.0</cf-key-value-list-row>
          <cf-key-value-list-row label="Classification">Internal</cf-key-value-list-row>
          <cf-key-value-list-row label="Prepared by">Records office platform team</cf-key-value-list-row>
        </cf-key-value-list>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`A draft with two facts`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Cover page">
    <div class="cf-document-page__body">
      <div class="cf-stack cf-stack--loose">
        <svg
          width="64"
          height="64"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <header class="cf-stack">
          <p class="cf-eyebrow-label">Records office</p>
          <h1 class="cf-page-title">Storefront migration plan</h1>
          <p class="cf-lead-paragraph">
            How the storefront portal moves to the landing zone in 3 phases in
            2027.
          </p>
        </header>
        <hr class="cf-divider">
        <cf-key-value-list>
          <cf-key-value-list-row label="Date">November 12, 2026</cf-key-value-list-row>
          <cf-key-value-list-row label="Version">Draft 3</cf-key-value-list-row>
        </cf-key-value-list>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ir=[`Sample1`,`Sample2`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "A report with four facts",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Cover page\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-stack cf-stack--loose\\">\\n        <svg\\n          width=\\"64\\"\\n          height=\\"64\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <header class=\\"cf-stack\\">\\n          <p class=\\"cf-eyebrow-label\\">Records office</p>\\n          <h1 class=\\"cf-page-title\\">Quarterly platform report</h1>\\n          <p class=\\"cf-lead-paragraph\\">\\n            Spend, security findings and recommendations for July 1 to September\\n            30, 2026, with a decision on a virtual machine commitment.\\n          </p>\\n        </header>\\n        <hr class=\\"cf-divider\\">\\n        <cf-key-value-list>\\n          <cf-key-value-list-row label=\\"Date\\">October 30, 2026</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Version\\">1.0</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Classification\\">Internal</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Prepared by\\">Records office platform team</cf-key-value-list-row>\\n        </cf-key-value-list>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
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
  "name": "A draft with two facts",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Cover page\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-stack cf-stack--loose\\">\\n        <svg\\n          width=\\"64\\"\\n          height=\\"64\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <header class=\\"cf-stack\\">\\n          <p class=\\"cf-eyebrow-label\\">Records office</p>\\n          <h1 class=\\"cf-page-title\\">Storefront migration plan</h1>\\n          <p class=\\"cf-lead-paragraph\\">\\n            How the storefront portal moves to the landing zone in 3 phases in\\n            2027.\\n          </p>\\n        </header>\\n        <hr class=\\"cf-divider\\">\\n        <cf-key-value-list>\\n          <cf-key-value-list-row label=\\"Date\\">November 12, 2026</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Version\\">Draft 3</cf-key-value-list-row>\\n        </cf-key-value-list>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...O.parameters?.docs?.source}}}})))()}var or=t({Sample1:()=>k,Sample2:()=>A,__namedExportsOrder:()=>cr,default:()=>sr}),sr,k,A,cr;function lr(){return(lr=e((()=>{n(),sr={render:r,title:`Examples/Documents/Decision request`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"One decision that a named person makes by a date: the question, the facts, the options in a [`table`](?path=/docs/components-data-display-table--docs), and the recommendation. It is a [`card`](?path=/docs/components-cards-card--docs) with an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), a [`heading`](?path=/docs/components-content-heading--docs) and a [`key-value-list`](?path=/docs/components-content-key-value-list--docs)."}},confection:{guidance:``,components:{},events:[]}}},k={name:`Full decision request`,args:{innerHTML:`<cf-card>
  <section class="cf-stack" aria-labelledby="decision-question-full">
    <p class="cf-eyebrow-label">Decision needed</p>
    <h2 class="cf-heading cf-heading--headline-md" id="decision-question-full">
      Do you approve a 12-month virtual machine commitment of $18,500 per month?
    </h2>
    <cf-key-value-list>
      <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
      <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
      <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
    </cf-key-value-list>
    <p class="cf-paragraph">
      The current discount price ends on November 30, 2026. The 41 workloads in
      scope cost $70,750 at on-demand prices in the third quarter.
    </p>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Options for the virtual machine commitment
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Option</th>
            <th scope="col" class="cf-table__header-cell">What happens</th>
            <th scope="col" class="cf-table__header-cell">Cost</th>
            <th scope="col" class="cf-table__header-cell">Risk</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Recommended: A. Commit for 12 months
            </th>
            <td class="cf-table__cell">
              The office buys 12 months of capacity at $18,500 per month
            </td>
            <td class="cf-table__cell">
              $222,000 over 12 months, saves about $61,000
            </td>
            <td class="cf-table__cell">
              Low. The 41 workloads have run for more than 12 months
            </td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              B. Commit for 36 months
            </th>
            <td class="cf-table__cell">
              The office buys 36 months at $15,000 per month
            </td>
            <td class="cf-table__cell">
              $540,000 over 36 months, saves about $309,000
            </td>
            <td class="cf-table__cell">Medium. 6 workloads move in 2027</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              C. Do nothing
            </th>
            <td class="cf-table__cell">The office pays on-demand prices</td>
            <td class="cf-table__cell">$0 committed</td>
            <td class="cf-table__cell">
              Low. Costs stay about $61,000 higher per year
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-paragraph">
      The platform team recommends option A, because it saves about $61,000 and
      carries the lowest risk.
    </p>
    <p class="cf-paragraph">
      If no decision is made by November 20, 2026, the office pays on-demand
      prices.
    </p>
  </section>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},A={name:`Decision request with approval line`,args:{innerHTML:`<cf-card>
  <section class="cf-stack" aria-labelledby="decision-question-approval">
    <p class="cf-eyebrow-label">Decision needed</p>
    <h2
      class="cf-heading cf-heading--headline-md"
      id="decision-question-approval"
    >
      Do you approve a 12-month virtual machine commitment of $18,500 per month?
    </h2>
    <cf-key-value-list>
      <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
      <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
      <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
    </cf-key-value-list>
    <p class="cf-paragraph">
      The current discount price ends on November 30, 2026. The 41 workloads in
      scope cost $70,750 at on-demand prices in the third quarter.
    </p>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Options for the virtual machine commitment
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Option</th>
            <th scope="col" class="cf-table__header-cell">What happens</th>
            <th scope="col" class="cf-table__header-cell">Cost</th>
            <th scope="col" class="cf-table__header-cell">Risk</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Recommended: A. Commit for 12 months
            </th>
            <td class="cf-table__cell">
              The office buys 12 months of capacity at $18,500 per month
            </td>
            <td class="cf-table__cell">
              $222,000 over 12 months, saves about $61,000
            </td>
            <td class="cf-table__cell">
              Low. The 41 workloads have run for more than 12 months
            </td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              B. Commit for 36 months
            </th>
            <td class="cf-table__cell">
              The office buys 36 months at $15,000 per month
            </td>
            <td class="cf-table__cell">
              $540,000 over 36 months, saves about $309,000
            </td>
            <td class="cf-table__cell">Medium. 6 workloads move in 2027</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              C. Do nothing
            </th>
            <td class="cf-table__cell">The office pays on-demand prices</td>
            <td class="cf-table__cell">$0 committed</td>
            <td class="cf-table__cell">
              Low. Costs stay about $61,000 higher per year
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-paragraph">
      The platform team recommends option A, because it saves about $61,000 and
      carries the lowest risk.
    </p>
    <p class="cf-paragraph">
      If no decision is made by November 20, 2026, the office pays on-demand
      prices.
    </p>
    <div class="cf-grid cf-grid--cols-4">
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Decision (Approve / Decline)</p>
      </div>
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Name</p>
      </div>
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Title</p>
      </div>
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Date</p>
      </div>
    </div>
  </section>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cr=[`Sample1`,`Sample2`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Full decision request",
  "args": {
    "innerHTML": "<cf-card>\\n  <section class=\\"cf-stack\\" aria-labelledby=\\"decision-question-full\\">\\n    <p class=\\"cf-eyebrow-label\\">Decision needed</p>\\n    <h2 class=\\"cf-heading cf-heading--headline-md\\" id=\\"decision-question-full\\">\\n      Do you approve a 12-month virtual machine commitment of $18,500 per month?\\n    </h2>\\n    <cf-key-value-list>\\n      <cf-key-value-list-row label=\\"Decision needed by\\">November 20, 2026</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Decision maker\\">Chief Technology Officer</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Requested by\\">Records office platform team</cf-key-value-list-row>\\n    </cf-key-value-list>\\n    <p class=\\"cf-paragraph\\">\\n      The current discount price ends on November 30, 2026. The 41 workloads in\\n      scope cost $70,750 at on-demand prices in the third quarter.\\n    </p>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Options for the virtual machine commitment\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Option</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">What happens</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Cost</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Risk</th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Recommended: A. Commit for 12 months\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              The office buys 12 months of capacity at $18,500 per month\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              $222,000 over 12 months, saves about $61,000\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              Low. The 41 workloads have run for more than 12 months\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              B. Commit for 36 months\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              The office buys 36 months at $15,000 per month\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              $540,000 over 36 months, saves about $309,000\\n            </td>\\n            <td class=\\"cf-table__cell\\">Medium. 6 workloads move in 2027</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              C. Do nothing\\n            </th>\\n            <td class=\\"cf-table__cell\\">The office pays on-demand prices</td>\\n            <td class=\\"cf-table__cell\\">$0 committed</td>\\n            <td class=\\"cf-table__cell\\">\\n              Low. Costs stay about $61,000 higher per year\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <p class=\\"cf-paragraph\\">\\n      The platform team recommends option A, because it saves about $61,000 and\\n      carries the lowest risk.\\n    </p>\\n    <p class=\\"cf-paragraph\\">\\n      If no decision is made by November 20, 2026, the office pays on-demand\\n      prices.\\n    </p>\\n  </section>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  "name": "Decision request with approval line",
  "args": {
    "innerHTML": "<cf-card>\\n  <section class=\\"cf-stack\\" aria-labelledby=\\"decision-question-approval\\">\\n    <p class=\\"cf-eyebrow-label\\">Decision needed</p>\\n    <h2\\n      class=\\"cf-heading cf-heading--headline-md\\"\\n      id=\\"decision-question-approval\\"\\n    >\\n      Do you approve a 12-month virtual machine commitment of $18,500 per month?\\n    </h2>\\n    <cf-key-value-list>\\n      <cf-key-value-list-row label=\\"Decision needed by\\">November 20, 2026</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Decision maker\\">Chief Technology Officer</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Requested by\\">Records office platform team</cf-key-value-list-row>\\n    </cf-key-value-list>\\n    <p class=\\"cf-paragraph\\">\\n      The current discount price ends on November 30, 2026. The 41 workloads in\\n      scope cost $70,750 at on-demand prices in the third quarter.\\n    </p>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Options for the virtual machine commitment\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Option</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">What happens</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Cost</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Risk</th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Recommended: A. Commit for 12 months\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              The office buys 12 months of capacity at $18,500 per month\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              $222,000 over 12 months, saves about $61,000\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              Low. The 41 workloads have run for more than 12 months\\n            </td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              B. Commit for 36 months\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              The office buys 36 months at $15,000 per month\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              $540,000 over 36 months, saves about $309,000\\n            </td>\\n            <td class=\\"cf-table__cell\\">Medium. 6 workloads move in 2027</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              C. Do nothing\\n            </th>\\n            <td class=\\"cf-table__cell\\">The office pays on-demand prices</td>\\n            <td class=\\"cf-table__cell\\">$0 committed</td>\\n            <td class=\\"cf-table__cell\\">\\n              Low. Costs stay about $61,000 higher per year\\n            </td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <p class=\\"cf-paragraph\\">\\n      The platform team recommends option A, because it saves about $61,000 and\\n      carries the lowest risk.\\n    </p>\\n    <p class=\\"cf-paragraph\\">\\n      If no decision is made by November 20, 2026, the office pays on-demand\\n      prices.\\n    </p>\\n    <div class=\\"cf-grid cf-grid--cols-4\\">\\n      <div class=\\"cf-stack cf-stack--tight\\">\\n        <hr class=\\"cf-divider cf-divider--strong\\" />\\n        <p class=\\"cf-caption-text\\">Decision (Approve / Decline)</p>\\n      </div>\\n      <div class=\\"cf-stack cf-stack--tight\\">\\n        <hr class=\\"cf-divider cf-divider--strong\\" />\\n        <p class=\\"cf-caption-text\\">Name</p>\\n      </div>\\n      <div class=\\"cf-stack cf-stack--tight\\">\\n        <hr class=\\"cf-divider cf-divider--strong\\" />\\n        <p class=\\"cf-caption-text\\">Title</p>\\n      </div>\\n      <div class=\\"cf-stack cf-stack--tight\\">\\n        <hr class=\\"cf-divider cf-divider--strong\\" />\\n        <p class=\\"cf-caption-text\\">Date</p>\\n      </div>\\n    </div>\\n  </section>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...A.parameters?.docs?.source}}}})))()}var ur=t({Sample1:()=>j,Sample2:()=>M,__namedExportsOrder:()=>fr,default:()=>dr}),dr,j,M,fr;function pr(){return(pr=e((()=>{n(),dr={render:r,title:`Examples/Documents/Document title block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The title of a document with the office, a subtitle and the facts of the document. It is a [`stack`](?path=/docs/components-layout-primitives-stack--docs) with a brand [`divider`](?path=/docs/components-content-divider--docs) at its top, an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), a [`heading`](?path=/docs/components-content-heading--docs) and a [`key-value-list`](?path=/docs/components-content-key-value-list--docs)."}},confection:{guidance:``,components:{},events:[]}}},j={name:`Title block with all facts`,args:{innerHTML:`<header class="cf-stack">
  <hr class="cf-divider cf-divider--brand cf-divider--thick" />
  <p class="cf-eyebrow-label">Records office</p>
  <h1 class="cf-heading cf-heading--display-sm">
    Cloud landing zone assessment
  </h1>
  <p class="cf-lead-paragraph">
    Network, logging, and identity settings for 19 department workloads.
  </p>
  <cf-key-value-list variant="inline">
    <cf-key-value-list-row label="Date">October 28, 2026</cf-key-value-list-row>
    <cf-key-value-list-row label="Version">1.2</cf-key-value-list-row>
    <cf-key-value-list-row label="Classification">Internal</cf-key-value-list-row>
    <cf-key-value-list-row label="Prepared by">Platform team</cf-key-value-list-row>
  </cf-key-value-list>
</header>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},M={name:`Title block with the title only`,args:{innerHTML:`<header class="cf-stack">
  <hr class="cf-divider cf-divider--brand cf-divider--thick" />
  <h1 class="cf-heading cf-heading--display-sm">Annual security report</h1>
</header>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},fr=[`Sample1`,`Sample2`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  "name": "Title block with all facts",
  "args": {
    "innerHTML": "<header class=\\"cf-stack\\">\\n  <hr class=\\"cf-divider cf-divider--brand cf-divider--thick\\" />\\n  <p class=\\"cf-eyebrow-label\\">Records office</p>\\n  <h1 class=\\"cf-heading cf-heading--display-sm\\">\\n    Cloud landing zone assessment\\n  </h1>\\n  <p class=\\"cf-lead-paragraph\\">\\n    Network, logging, and identity settings for 19 department workloads.\\n  </p>\\n  <cf-key-value-list variant=\\"inline\\">\\n    <cf-key-value-list-row label=\\"Date\\">October 28, 2026</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Version\\">1.2</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Classification\\">Internal</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Prepared by\\">Platform team</cf-key-value-list-row>\\n  </cf-key-value-list>\\n</header>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  "name": "Title block with the title only",
  "args": {
    "innerHTML": "<header class=\\"cf-stack\\">\\n  <hr class=\\"cf-divider cf-divider--brand cf-divider--thick\\" />\\n  <h1 class=\\"cf-heading cf-heading--display-sm\\">Annual security report</h1>\\n</header>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...M.parameters?.docs?.source}}}})))()}var mr=t({Sample1:()=>N,Sample2:()=>P,__namedExportsOrder:()=>gr,default:()=>hr}),hr,N,P,gr;function _r(){return(_r=e((()=>{n(),hr={render:r,title:`Examples/Documents/Draft marker`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:'A mark that says a document is not approved yet, with its version. It is a [`tag`](?path=/docs/components-status-tag--docs) with the word "Draft" and a line of [`caption-text`](?path=/docs/components-text-styles-caption-text--docs). Take it away when the document is approved.'}},confection:{guidance:``,components:{},events:[]}}},N={name:`Beside the title of a document`,args:{innerHTML:`<div class="cf-stack">
  <div class="cf-cluster">
    <cf-tag label="Draft" icon-name="edit"></cf-tag>
    <span class="cf-caption-text">Version 0.3, October 30, 2026</span>
  </div>
  <h2 class="cf-heading">Remote work policy</h2>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},P={name:`Above a page under review`,args:{innerHTML:`<div class="cf-cluster">
  <cf-tag label="Draft" icon-name="edit"></cf-tag>
  <span class="cf-caption-text">
    Not approved. Do not share outside the team.
  </span>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},gr=[`Sample1`,`Sample2`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  "name": "Beside the title of a document",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <div class=\\"cf-cluster\\">\\n    <cf-tag label=\\"Draft\\" icon-name=\\"edit\\"></cf-tag>\\n    <span class=\\"cf-caption-text\\">Version 0.3, October 30, 2026</span>\\n  </div>\\n  <h2 class=\\"cf-heading\\">Remote work policy</h2>\\n</div>"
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
  "name": "Above a page under review",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\">\\n  <cf-tag label=\\"Draft\\" icon-name=\\"edit\\"></cf-tag>\\n  <span class=\\"cf-caption-text\\">\\n    Not approved. Do not share outside the team.\\n  </span>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...P.parameters?.docs?.source}}}})))()}var ei=t({Sample1:()=>F,Sample2:()=>I,__namedExportsOrder:()=>ni,default:()=>ti}),ti,F,I,ni;function ri(){return(ri=e((()=>{n(),ti={render:r,title:`Examples/Documents/Executive summary`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The page of a report that a reader with one minute reads: the conclusion, the figures, the main points, and the decision that is asked. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`heading`](?path=/docs/components-content-heading--docs), [`stat-block`](?path=/docs/components-data-display-stat-block--docs) figures and an [`unordered-list`](?path=/docs/components-content-unordered-list--docs)."}},confection:{guidance:``,components:{},events:[]}}},F={name:`Summary with a decision request`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Page 3 of 26">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Quarterly platform report
        </p>
        <p class="cf-running-header-and-footer__end">Executive summary</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <section class="cf-stack" aria-labelledby="exec-summary-decision">
        <h1
          class="cf-heading cf-heading--headline-lg"
          id="exec-summary-decision"
        >
          Executive summary
        </h1>
        <p class="cf-lead-paragraph">
          Platform spend was $1,284,600 in the third quarter of 2026, which is
          8.0 percent more than the second quarter and $34,600 under the
          approved budget. The platform team asks the Chief Technology Officer
          to decide by November 20, 2026 whether to commit to 12 months of
          virtual machine capacity.
        </p>
        <section class="cf-document-page__figures" aria-label="Key figures">
          <p class="cf-document-page__figures-period">
            Third quarter of 2026, compared with earlier periods
          </p>
          <ul class="cf-document-page__figure-list" role="list">
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Total spend</p>
                <p class="cf-stat-block__value">$1.28M</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                  of </span>8.0
                  percent</span><span class="cf-stat-block__context">since Q2
                  2026</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Under budget</p>
                <p class="cf-stat-block__value">$34.6K</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>Of
                  $1.32M</span><span class="cf-stat-block__context">approved</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Open findings</p>
                <p class="cf-stat-block__value">154</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                  of </span>2</span><span class="cf-stat-block__context">since
                  September</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Critical findings</p>
                <p class="cf-stat-block__value">3</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                  of </span>2</span><span class="cf-stat-block__context">since
                  September</span>
                </p>
              </div>
            </li>
          </ul>
        </section>
        <ul class="cf-unordered-list">
          <li>
            The Water utility grew fastest, up 32.5 percent to $189,400, because
            2 billing systems moved to the platform (Section 3).
          </li>
          <li>
            Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day
            target (Section 4).
          </li>
          <li>
            Four actions close 2 Critical and 10 High findings by January 15,
            2027 (Section 5).
          </li>
        </ul>
        <cf-card>
          <section class="cf-stack" aria-labelledby="decision-question-short">
            <p class="cf-eyebrow-label">Decision needed</p>
            <h2
              class="cf-heading cf-heading--headline-md"
              id="decision-question-short"
            >
              Do you approve a 12-month virtual machine commitment of $18,500
              per month?
            </h2>
            <cf-key-value-list>
              <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
              <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
              <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
            </cf-key-value-list>
            <p class="cf-paragraph">
              The platform team recommends option A, because it saves about
              $61,000 and carries the lowest risk.
            </p>
          </section>
        </cf-card>
        <p class="cf-caption-text">
          Prepared by the Records office platform team, October 30, 2026.
          Detail: Sections 1 to 6.
        </p>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">Page 3 of 26</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},I={name:`Summary with a warning`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Page 3 of 26">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Quarterly platform report
        </p>
        <p class="cf-running-header-and-footer__end">Executive summary</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <section class="cf-stack" aria-labelledby="exec-summary-status">
        <h1 class="cf-heading cf-heading--headline-lg" id="exec-summary-status">
          Executive summary
        </h1>
        <p class="cf-lead-paragraph">
          Platform spend was $1,284,600 in the third quarter of 2026, which is
          8.0 percent more than the second quarter and $34,600 under the
          approved budget. The platform team asks the Chief Technology Officer
          to decide by November 20, 2026 whether to commit to 12 months of
          virtual machine capacity.
        </p>
        <section class="cf-document-page__figures" aria-label="Key figures">
          <p class="cf-document-page__figures-period">
            Third quarter of 2026, compared with earlier periods
          </p>
          <ul class="cf-document-page__figure-list" role="list">
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Total spend</p>
                <p class="cf-stat-block__value">$1.28M</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                  of </span>8.0
                  percent</span><span class="cf-stat-block__context">since Q2
                  2026</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Under budget</p>
                <p class="cf-stat-block__value">$34.6K</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>Of
                  $1.32M</span><span class="cf-stat-block__context">approved</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Open findings</p>
                <p class="cf-stat-block__value">154</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                  of </span>2</span><span class="cf-stat-block__context">since
                  September</span>
                </p>
              </div>
            </li>
            <li class="cf-document-page__figure">
              <div class="cf-stat-block">
                <p class="cf-stat-block__label">Critical findings</p>
                <p class="cf-stat-block__value">3</p>
                <p class="cf-stat-block__footer">
                  <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                  of </span>2</span><span class="cf-stat-block__context">since
                  September</span>
                </p>
              </div>
            </li>
          </ul>
        </section>
        <ul class="cf-unordered-list">
          <li>
            The Water utility grew fastest, up 32.5 percent to $189,400, because
            2 billing systems moved to the platform (Section 3).
          </li>
          <li>
            Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day
            target (Section 4).
          </li>
          <li>
            Four actions close 2 Critical and 10 High findings by January 15,
            2027 (Section 5).
          </li>
        </ul>
        <div class="cf-callout cf-callout--warning" role="note">
          <svg
            class="cf-callout__icon"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            ></circle>
            <path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path>
          </svg>
          <div class="cf-callout__content">
            <p class="cf-callout__title">
              The virtual machine discount ends on November 30, 2026
            </p>
            <div class="cf-callout__body">
              <p>
                A decision by November 20, 2026 keeps the price. Section 6
                states the options.
              </p>
            </div>
          </div>
        </div>
        <p class="cf-caption-text">
          Prepared by the Records office platform team, October 30, 2026.
          Detail: Sections 1 to 6.
        </p>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">Page 3 of 26</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ni=[`Sample1`,`Sample2`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Summary with a decision request",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Page 3 of 26\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Quarterly platform report\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Executive summary</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <section class=\\"cf-stack\\" aria-labelledby=\\"exec-summary-decision\\">\\n        <h1\\n          class=\\"cf-heading cf-heading--headline-lg\\"\\n          id=\\"exec-summary-decision\\"\\n        >\\n          Executive summary\\n        </h1>\\n        <p class=\\"cf-lead-paragraph\\">\\n          Platform spend was $1,284,600 in the third quarter of 2026, which is\\n          8.0 percent more than the second quarter and $34,600 under the\\n          approved budget. The platform team asks the Chief Technology Officer\\n          to decide by November 20, 2026 whether to commit to 12 months of\\n          virtual machine capacity.\\n        </p>\\n        <section class=\\"cf-document-page__figures\\" aria-label=\\"Key figures\\">\\n          <p class=\\"cf-document-page__figures-period\\">\\n            Third quarter of 2026, compared with earlier periods\\n          </p>\\n          <ul class=\\"cf-document-page__figure-list\\" role=\\"list\\">\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Total spend</p>\\n                <p class=\\"cf-stat-block__value\\">$1.28M</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                  of </span>8.0\\n                  percent</span><span class=\\"cf-stat-block__context\\">since Q2\\n                  2026</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Under budget</p>\\n                <p class=\\"cf-stat-block__value\\">$34.6K</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--none\\"><span class=\\"cf-visually-hidden-text\\"></span>Of\\n                  $1.32M</span><span class=\\"cf-stat-block__context\\">approved</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Open findings</p>\\n                <p class=\\"cf-stat-block__value\\">154</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                  of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n                  September</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Critical findings</p>\\n                <p class=\\"cf-stat-block__value\\">3</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive\\"><span class=\\"cf-visually-hidden-text\\">Decrease\\n                  of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n                  September</span>\\n                </p>\\n              </div>\\n            </li>\\n          </ul>\\n        </section>\\n        <ul class=\\"cf-unordered-list\\">\\n          <li>\\n            The Water utility grew fastest, up 32.5 percent to $189,400, because\\n            2 billing systems moved to the platform (Section 3).\\n          </li>\\n          <li>\\n            Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day\\n            target (Section 4).\\n          </li>\\n          <li>\\n            Four actions close 2 Critical and 10 High findings by January 15,\\n            2027 (Section 5).\\n          </li>\\n        </ul>\\n        <cf-card>\\n          <section class=\\"cf-stack\\" aria-labelledby=\\"decision-question-short\\">\\n            <p class=\\"cf-eyebrow-label\\">Decision needed</p>\\n            <h2\\n              class=\\"cf-heading cf-heading--headline-md\\"\\n              id=\\"decision-question-short\\"\\n            >\\n              Do you approve a 12-month virtual machine commitment of $18,500\\n              per month?\\n            </h2>\\n            <cf-key-value-list>\\n              <cf-key-value-list-row label=\\"Decision needed by\\">November 20, 2026</cf-key-value-list-row>\\n              <cf-key-value-list-row label=\\"Decision maker\\">Chief Technology Officer</cf-key-value-list-row>\\n              <cf-key-value-list-row label=\\"Requested by\\">Records office platform team</cf-key-value-list-row>\\n            </cf-key-value-list>\\n            <p class=\\"cf-paragraph\\">\\n              The platform team recommends option A, because it saves about\\n              $61,000 and carries the lowest risk.\\n            </p>\\n          </section>\\n        </cf-card>\\n        <p class=\\"cf-caption-text\\">\\n          Prepared by the Records office platform team, October 30, 2026.\\n          Detail: Sections 1 to 6.\\n        </p>\\n      </section>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 3 of 26</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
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
  "name": "Summary with a warning",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Page 3 of 26\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Quarterly platform report\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Executive summary</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <section class=\\"cf-stack\\" aria-labelledby=\\"exec-summary-status\\">\\n        <h1 class=\\"cf-heading cf-heading--headline-lg\\" id=\\"exec-summary-status\\">\\n          Executive summary\\n        </h1>\\n        <p class=\\"cf-lead-paragraph\\">\\n          Platform spend was $1,284,600 in the third quarter of 2026, which is\\n          8.0 percent more than the second quarter and $34,600 under the\\n          approved budget. The platform team asks the Chief Technology Officer\\n          to decide by November 20, 2026 whether to commit to 12 months of\\n          virtual machine capacity.\\n        </p>\\n        <section class=\\"cf-document-page__figures\\" aria-label=\\"Key figures\\">\\n          <p class=\\"cf-document-page__figures-period\\">\\n            Third quarter of 2026, compared with earlier periods\\n          </p>\\n          <ul class=\\"cf-document-page__figure-list\\" role=\\"list\\">\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Total spend</p>\\n                <p class=\\"cf-stat-block__value\\">$1.28M</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                  of </span>8.0\\n                  percent</span><span class=\\"cf-stat-block__context\\">since Q2\\n                  2026</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Under budget</p>\\n                <p class=\\"cf-stat-block__value\\">$34.6K</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--none\\"><span class=\\"cf-visually-hidden-text\\"></span>Of\\n                  $1.32M</span><span class=\\"cf-stat-block__context\\">approved</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Open findings</p>\\n                <p class=\\"cf-stat-block__value\\">154</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                  of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n                  September</span>\\n                </p>\\n              </div>\\n            </li>\\n            <li class=\\"cf-document-page__figure\\">\\n              <div class=\\"cf-stat-block\\">\\n                <p class=\\"cf-stat-block__label\\">Critical findings</p>\\n                <p class=\\"cf-stat-block__value\\">3</p>\\n                <p class=\\"cf-stat-block__footer\\">\\n                  <span class=\\"cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive\\"><span class=\\"cf-visually-hidden-text\\">Decrease\\n                  of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n                  September</span>\\n                </p>\\n              </div>\\n            </li>\\n          </ul>\\n        </section>\\n        <ul class=\\"cf-unordered-list\\">\\n          <li>\\n            The Water utility grew fastest, up 32.5 percent to $189,400, because\\n            2 billing systems moved to the platform (Section 3).\\n          </li>\\n          <li>\\n            Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day\\n            target (Section 4).\\n          </li>\\n          <li>\\n            Four actions close 2 Critical and 10 High findings by January 15,\\n            2027 (Section 5).\\n          </li>\\n        </ul>\\n        <div class=\\"cf-callout cf-callout--warning\\" role=\\"note\\">\\n          <svg\\n            class=\\"cf-callout__icon\\"\\n            viewBox=\\"0 0 24 24\\"\\n            width=\\"24\\"\\n            height=\\"24\\"\\n            aria-hidden=\\"true\\"\\n          >\\n            <circle\\n              cx=\\"12\\"\\n              cy=\\"12\\"\\n              r=\\"9\\"\\n              fill=\\"none\\"\\n              stroke=\\"currentColor\\"\\n              stroke-width=\\"2\\"\\n            ></circle>\\n            <path d=\\"M12 7v6M12 16v1\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"></path>\\n          </svg>\\n          <div class=\\"cf-callout__content\\">\\n            <p class=\\"cf-callout__title\\">\\n              The virtual machine discount ends on November 30, 2026\\n            </p>\\n            <div class=\\"cf-callout__body\\">\\n              <p>\\n                A decision by November 20, 2026 keeps the price. Section 6\\n                states the options.\\n              </p>\\n            </div>\\n          </div>\\n        </div>\\n        <p class=\\"cf-caption-text\\">\\n          Prepared by the Records office platform team, October 30, 2026.\\n          Detail: Sections 1 to 6.\\n        </p>\\n      </section>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 3 of 26</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var ii=t({Sample1:()=>L,Sample2:()=>R,__namedExportsOrder:()=>oi,default:()=>ai}),ai,L,R,oi;function si(){return(si=e((()=>{n(),ai={render:r,title:`Examples/Documents/Findings summary`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"Open findings by severity, with the total, the change and what is late. It is a [`stat-block`](?path=/docs/components-data-display-stat-block--docs), a [`table`](?path=/docs/components-data-display-table--docs) with a [`status`](?path=/docs/components-status-status--docs) in each row, and a [`callout`](?path=/docs/components-callouts-callout--docs) for the most urgent finding."}},confection:{guidance:``,components:{},events:[]}}},L={name:`Severity table only`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack">
    <p class="cf-caption-text">
      Security findings export, 212 projects in 4 departments, October 1 to
      October 28, 2026. Export read 2026-10-28 06:00 UTC.
    </p>
    <div class="cf-stat-block">
      <p class="cf-stat-block__label">Open findings, October 28, 2026</p>
      <p class="cf-stat-block__value">154</p>
      <p class="cf-stat-block__footer">
        <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
        of </span>2</span><span class="cf-stat-block__context">since
        September</span>
      </p>
    </div>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Open findings by severity, October 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Severity</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Findings
            </th>
            <th scope="col" class="cf-table__header-cell">
              Change since September
            </th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Overdue
            </th>
            <th scope="col" class="cf-table__header-cell">Fix target</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <cf-status form="dot" tone="error" label="Critical"></cf-status>
            </th>
            <td class="cf-table__cell cf-numeric-cell">3</td>
            <td class="cf-table__cell">down 2</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>1</strong>
            </td>
            <td class="cf-table__cell">7 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <cf-status form="dot" tone="warning" label="High"></cf-status>
            </th>
            <td class="cf-table__cell cf-numeric-cell">14</td>
            <td class="cf-table__cell">down 5</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>4</strong>
            </td>
            <td class="cf-table__cell">30 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <cf-status form="dot" tone="info" label="Medium"></cf-status>
            </th>
            <td class="cf-table__cell cf-numeric-cell">41</td>
            <td class="cf-table__cell">up 3</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>6</strong>
            </td>
            <td class="cf-table__cell">90 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <cf-status form="dot" tone="neutral" label="Low"></cf-status>
            </th>
            <td class="cf-table__cell cf-numeric-cell">96</td>
            <td class="cf-table__cell">up 6</td>
            <td class="cf-table__cell cf-numeric-cell">0</td>
            <td class="cf-table__cell">180 days</td>
          </tr>
        </tbody>
        <tfoot class="cf-table__foot">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Total
            </th>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              154
            </td>
            <td class="cf-table__cell">up 2</td>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              11
            </td>
            <td class="cf-table__cell"></td>
          </tr>
        </tfoot>
      </table>
    </div>
    <div class="cf-callout cf-callout--error" role="note">
      <svg
        class="cf-callout__icon"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        ></circle>
        <path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path>
      </svg>
      <div class="cf-callout__content">
        <p class="cf-callout__title">
          1 Critical finding is past its 7-day fix target
        </p>
        <div class="cf-callout__body">
          <p>
            The public storage bucket in parks-portal-prod has been open for 21
            days. The Parks department project owner group fixes it.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},R={name:`Severity table with top findings`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-stack">
    <p class="cf-caption-text">
      Security findings export, 212 projects in 4 departments, October 1 to
      October 28, 2026. Export read 2026-10-28 06:00 UTC.
    </p>
    <div class="cf-stat-block">
      <p class="cf-stat-block__label">Open findings, October 28, 2026</p>
      <p class="cf-stat-block__value">154</p>
      <p class="cf-stat-block__footer">
        <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
        of </span>2</span><span class="cf-stat-block__context">since
        September</span>
      </p>
    </div>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Open findings by severity, October 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Severity</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Findings
            </th>
            <th scope="col" class="cf-table__header-cell">
              Change since September
            </th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Overdue
            </th>
            <th scope="col" class="cf-table__header-cell">Fix target</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <cf-status form="dot" tone="error" label="Critical"></cf-status>
            </th>
            <td class="cf-table__cell cf-numeric-cell">3</td>
            <td class="cf-table__cell">down 2</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>1</strong>
            </td>
            <td class="cf-table__cell">7 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <cf-status form="dot" tone="warning" label="High"></cf-status>
            </th>
            <td class="cf-table__cell cf-numeric-cell">14</td>
            <td class="cf-table__cell">down 5</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>4</strong>
            </td>
            <td class="cf-table__cell">30 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <cf-status form="dot" tone="info" label="Medium"></cf-status>
            </th>
            <td class="cf-table__cell cf-numeric-cell">41</td>
            <td class="cf-table__cell">up 3</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>6</strong>
            </td>
            <td class="cf-table__cell">90 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <cf-status form="dot" tone="neutral" label="Low"></cf-status>
            </th>
            <td class="cf-table__cell cf-numeric-cell">96</td>
            <td class="cf-table__cell">up 6</td>
            <td class="cf-table__cell cf-numeric-cell">0</td>
            <td class="cf-table__cell">180 days</td>
          </tr>
        </tbody>
        <tfoot class="cf-table__foot">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Total
            </th>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              154
            </td>
            <td class="cf-table__cell">up 2</td>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              11
            </td>
            <td class="cf-table__cell"></td>
          </tr>
        </tfoot>
      </table>
    </div>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Highest findings, October 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">ID</th>
            <th scope="col" class="cf-table__header-cell">Finding</th>
            <th scope="col" class="cf-table__header-cell">Severity</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Age
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-1042
            </th>
            <td class="cf-table__cell">
              Storage bucket allows public
              access<br><span class="cf-caption-text">parks-portal-prod, Parks
              department application team</span>
            </td>
            <td class="cf-table__cell">
              <cf-status form="dot" tone="error" label="Critical"></cf-status>
            </td>
            <td class="cf-table__cell cf-numeric-cell">21 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-1088
            </th>
            <td class="cf-table__cell">
              Firewall rule allows remote desktop from any
              address<br><span class="cf-caption-text">water-billing-prod, Water
              utility application team</span>
            </td>
            <td class="cf-table__cell">
              <cf-status form="dot" tone="error" label="Critical"></cf-status>
            </td>
            <td class="cf-table__cell cf-numeric-cell">5 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-1091
            </th>
            <td class="cf-table__cell">
              Database instance has a public IP
              address<br><span class="cf-caption-text">library-catalog-prod,
              Library district application team</span>
            </td>
            <td class="cf-table__cell">
              <cf-status form="dot" tone="error" label="Critical"></cf-status>
            </td>
            <td class="cf-table__cell cf-numeric-cell">2 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-0931
            </th>
            <td class="cf-table__cell">
              Service account key older than 90
              days<br><span class="cf-caption-text">transit-trip-planner-prod,
              Transit agency application team</span>
            </td>
            <td class="cf-table__cell">
              <cf-status form="dot" tone="warning" label="High"></cf-status>
            </td>
            <td class="cf-table__cell cf-numeric-cell">64 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-0987
            </th>
            <td class="cf-table__cell">
              Data access audit logs are
              off<br><span class="cf-caption-text">water-meters-prod, Water
              utility application team</span>
            </td>
            <td class="cf-table__cell">
              <cf-status form="dot" tone="warning" label="High"></cf-status>
            </td>
            <td class="cf-table__cell cf-numeric-cell">41 days</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="cf-callout cf-callout--error" role="note">
      <svg
        class="cf-callout__icon"
        viewBox="0 0 24 24"
        width="24"
        height="24"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        ></circle>
        <path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path>
      </svg>
      <div class="cf-callout__content">
        <p class="cf-callout__title">
          1 Critical finding is past its 7-day fix target
        </p>
        <div class="cf-callout__body">
          <p>
            The public storage bucket in parks-portal-prod has been open for 21
            days. The Parks department project owner group fixes it.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},oi=[`Sample1`,`Sample2`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  "name": "Severity table only",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-stack\\">\\n    <p class=\\"cf-caption-text\\">\\n      Security findings export, 212 projects in 4 departments, October 1 to\\n      October 28, 2026. Export read 2026-10-28 06:00 UTC.\\n    </p>\\n    <div class=\\"cf-stat-block\\">\\n      <p class=\\"cf-stat-block__label\\">Open findings, October 28, 2026</p>\\n      <p class=\\"cf-stat-block__value\\">154</p>\\n      <p class=\\"cf-stat-block__footer\\">\\n        <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n        of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n        September</span>\\n      </p>\\n    </div>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Open findings by severity, October 2026\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Severity</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Findings\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">\\n              Change since September\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Overdue\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Fix target</th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <cf-status form=\\"dot\\" tone=\\"error\\" label=\\"Critical\\"></cf-status>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">3</td>\\n            <td class=\\"cf-table__cell\\">down 2</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>1</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">7 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <cf-status form=\\"dot\\" tone=\\"warning\\" label=\\"High\\"></cf-status>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">14</td>\\n            <td class=\\"cf-table__cell\\">down 5</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>4</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">30 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <cf-status form=\\"dot\\" tone=\\"info\\" label=\\"Medium\\"></cf-status>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">41</td>\\n            <td class=\\"cf-table__cell\\">up 3</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>6</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">90 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <cf-status form=\\"dot\\" tone=\\"neutral\\" label=\\"Low\\"></cf-status>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">96</td>\\n            <td class=\\"cf-table__cell\\">up 6</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">0</td>\\n            <td class=\\"cf-table__cell\\">180 days</td>\\n          </tr>\\n        </tbody>\\n        <tfoot class=\\"cf-table__foot\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Total\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell cf-numeric-cell--total\\">\\n              154\\n            </td>\\n            <td class=\\"cf-table__cell\\">up 2</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell cf-numeric-cell--total\\">\\n              11\\n            </td>\\n            <td class=\\"cf-table__cell\\"></td>\\n          </tr>\\n        </tfoot>\\n      </table>\\n    </div>\\n    <div class=\\"cf-callout cf-callout--error\\" role=\\"note\\">\\n      <svg\\n        class=\\"cf-callout__icon\\"\\n        viewBox=\\"0 0 24 24\\"\\n        width=\\"24\\"\\n        height=\\"24\\"\\n        aria-hidden=\\"true\\"\\n      >\\n        <circle\\n          cx=\\"12\\"\\n          cy=\\"12\\"\\n          r=\\"9\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n        ></circle>\\n        <path d=\\"M12 7v6M12 16v1\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"></path>\\n      </svg>\\n      <div class=\\"cf-callout__content\\">\\n        <p class=\\"cf-callout__title\\">\\n          1 Critical finding is past its 7-day fix target\\n        </p>\\n        <div class=\\"cf-callout__body\\">\\n          <p>\\n            The public storage bucket in parks-portal-prod has been open for 21\\n            days. The Parks department project owner group fixes it.\\n          </p>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  "name": "Severity table with top findings",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-stack\\">\\n    <p class=\\"cf-caption-text\\">\\n      Security findings export, 212 projects in 4 departments, October 1 to\\n      October 28, 2026. Export read 2026-10-28 06:00 UTC.\\n    </p>\\n    <div class=\\"cf-stat-block\\">\\n      <p class=\\"cf-stat-block__label\\">Open findings, October 28, 2026</p>\\n      <p class=\\"cf-stat-block__value\\">154</p>\\n      <p class=\\"cf-stat-block__footer\\">\\n        <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n        of </span>2</span><span class=\\"cf-stat-block__context\\">since\\n        September</span>\\n      </p>\\n    </div>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Open findings by severity, October 2026\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Severity</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Findings\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">\\n              Change since September\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Overdue\\n            </th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Fix target</th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <cf-status form=\\"dot\\" tone=\\"error\\" label=\\"Critical\\"></cf-status>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">3</td>\\n            <td class=\\"cf-table__cell\\">down 2</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>1</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">7 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <cf-status form=\\"dot\\" tone=\\"warning\\" label=\\"High\\"></cf-status>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">14</td>\\n            <td class=\\"cf-table__cell\\">down 5</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>4</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">30 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <cf-status form=\\"dot\\" tone=\\"info\\" label=\\"Medium\\"></cf-status>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">41</td>\\n            <td class=\\"cf-table__cell\\">up 3</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">\\n              <strong>6</strong>\\n            </td>\\n            <td class=\\"cf-table__cell\\">90 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              <cf-status form=\\"dot\\" tone=\\"neutral\\" label=\\"Low\\"></cf-status>\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">96</td>\\n            <td class=\\"cf-table__cell\\">up 6</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">0</td>\\n            <td class=\\"cf-table__cell\\">180 days</td>\\n          </tr>\\n        </tbody>\\n        <tfoot class=\\"cf-table__foot\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              Total\\n            </th>\\n            <td class=\\"cf-table__cell cf-numeric-cell cf-numeric-cell--total\\">\\n              154\\n            </td>\\n            <td class=\\"cf-table__cell\\">up 2</td>\\n            <td class=\\"cf-table__cell cf-numeric-cell cf-numeric-cell--total\\">\\n              11\\n            </td>\\n            <td class=\\"cf-table__cell\\"></td>\\n          </tr>\\n        </tfoot>\\n      </table>\\n    </div>\\n    <div class=\\"cf-table__wrapper\\">\\n      <table class=\\"cf-table cf-table--compact\\">\\n        <caption class=\\"cf-table__caption\\">\\n          Highest findings, October 2026\\n        </caption>\\n        <thead class=\\"cf-table__head\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">ID</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Finding</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Severity</th>\\n            <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n              Age\\n            </th>\\n          </tr>\\n        </thead>\\n        <tbody class=\\"cf-table__body\\">\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-1042\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Storage bucket allows public\\n              access<br><span class=\\"cf-caption-text\\">parks-portal-prod, Parks\\n              department application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <cf-status form=\\"dot\\" tone=\\"error\\" label=\\"Critical\\"></cf-status>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">21 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-1088\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Firewall rule allows remote desktop from any\\n              address<br><span class=\\"cf-caption-text\\">water-billing-prod, Water\\n              utility application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <cf-status form=\\"dot\\" tone=\\"error\\" label=\\"Critical\\"></cf-status>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">5 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-1091\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Database instance has a public IP\\n              address<br><span class=\\"cf-caption-text\\">library-catalog-prod,\\n              Library district application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <cf-status form=\\"dot\\" tone=\\"error\\" label=\\"Critical\\"></cf-status>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">2 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-0931\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Service account key older than 90\\n              days<br><span class=\\"cf-caption-text\\">transit-trip-planner-prod,\\n              Transit agency application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <cf-status form=\\"dot\\" tone=\\"warning\\" label=\\"High\\"></cf-status>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">64 days</td>\\n          </tr>\\n          <tr class=\\"cf-table__row\\">\\n            <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n              SEC-2026-0987\\n            </th>\\n            <td class=\\"cf-table__cell\\">\\n              Data access audit logs are\\n              off<br><span class=\\"cf-caption-text\\">water-meters-prod, Water\\n              utility application team</span>\\n            </td>\\n            <td class=\\"cf-table__cell\\">\\n              <cf-status form=\\"dot\\" tone=\\"warning\\" label=\\"High\\"></cf-status>\\n            </td>\\n            <td class=\\"cf-table__cell cf-numeric-cell\\">41 days</td>\\n          </tr>\\n        </tbody>\\n      </table>\\n    </div>\\n    <div class=\\"cf-callout cf-callout--error\\" role=\\"note\\">\\n      <svg\\n        class=\\"cf-callout__icon\\"\\n        viewBox=\\"0 0 24 24\\"\\n        width=\\"24\\"\\n        height=\\"24\\"\\n        aria-hidden=\\"true\\"\\n      >\\n        <circle\\n          cx=\\"12\\"\\n          cy=\\"12\\"\\n          r=\\"9\\"\\n          fill=\\"none\\"\\n          stroke=\\"currentColor\\"\\n          stroke-width=\\"2\\"\\n        ></circle>\\n        <path d=\\"M12 7v6M12 16v1\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"></path>\\n      </svg>\\n      <div class=\\"cf-callout__content\\">\\n        <p class=\\"cf-callout__title\\">\\n          1 Critical finding is past its 7-day fix target\\n        </p>\\n        <div class=\\"cf-callout__body\\">\\n          <p>\\n            The public storage bucket in parks-portal-prod has been open for 21\\n            days. The Parks department project owner group fixes it.\\n          </p>\\n        </div>\\n      </div>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...R.parameters?.docs?.source}}}})))()}var ci=t({Sample1:()=>z,Sample2:()=>B,Sample3:()=>V,__namedExportsOrder:()=>ui,default:()=>li}),li,z,B,V,ui;function di(){return(di=e((()=>{n(),li={render:r,title:`Examples/Documents/Handling level`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The handling level of a page, a report or an export, in words and with a lock. It is a [`tag`](?path=/docs/components-status-tag--docs) with the icon `lock`; the setting `solid` makes the stricter level stand out. The handling instruction is a line of text beside it."}},confection:{guidance:``,components:{},events:[]}}},z={name:`Confidential`,args:{innerHTML:`<cf-tag icon-name="lock" label="Confidential"></cf-tag>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},B={name:`Restricted, with the handling instruction`,args:{innerHTML:`<p class="cf-cluster cf-cluster--tight">
  <cf-tag icon-name="lock" solid label="Restricted"></cf-tag>
  <span class="cf-caption-text">
    Do not forward. For the finance committee only.
  </span>
</p>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},V={name:`Above a report`,args:{innerHTML:`<div class="cf-stack">
  <cf-tag icon-name="lock" label="Confidential"></cf-tag>
  <h2 class="cf-section-heading">Quarterly access review</h2>
  <p>
    14 accounts kept access they no longer need. The owners of the systems
    removed 11 of them in October.
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ui=[`Sample1`,`Sample2`,`Sample3`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  "name": "Confidential",
  "args": {
    "innerHTML": "<cf-tag icon-name=\\"lock\\" label=\\"Confidential\\"></cf-tag>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  "name": "Restricted, with the handling instruction",
  "args": {
    "innerHTML": "<p class=\\"cf-cluster cf-cluster--tight\\">\\n  <cf-tag icon-name=\\"lock\\" solid label=\\"Restricted\\"></cf-tag>\\n  <span class=\\"cf-caption-text\\">\\n    Do not forward. For the finance committee only.\\n  </span>\\n</p>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "Above a report",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <cf-tag icon-name=\\"lock\\" label=\\"Confidential\\"></cf-tag>\\n  <h2 class=\\"cf-section-heading\\">Quarterly access review</h2>\\n  <p>\\n    14 accounts kept access they no longer need. The owners of the systems\\n    removed 11 of them in October.\\n  </p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...V.parameters?.docs?.source}}}})))()}var fi=t({Sample1:()=>H,Sample2:()=>U,__namedExportsOrder:()=>mi,default:()=>pi}),pi,H,U,mi;function hi(){return(hi=e((()=>{n(),pi={render:r,title:`Examples/Documents/Letter document`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A letter with the sender, the address for a window envelope, a subject line and a signature. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs) for the logo and the sender, an `address` in [`caption-text`](?path=/docs/components-text-styles-caption-text--docs) for the sender and in [`body-text`](?path=/docs/components-text-styles-body-text--docs) for the recipient, [`paragraph`](?path=/docs/components-content-paragraph--docs) text and the [`signature-block`](?path=/docs/components-document-signature-block--docs)."}},confection:{guidance:``,components:{},events:[]}}},H={name:`Letter for a window envelope`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter, page 1 of 2">
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <address class="cf-caption-text">
          <strong>Records office</strong><br /> 100 Example Avenue<br />
          Exampleville, CO 80000<br /> records.example
        </address>
      </header>
      <p class="cf-paragraph">November 2, 2026</p>
      <address class="cf-body-text" style="min-block-size: 6em">
        Ms. Priya Raman, Director<br /> Parks department<br /> 200 Sample
        Street<br /> Exampleville, CO 80001
      </address>
      <p class="cf-paragraph">
        <strong>
          Re: Migration date for parks-portal-prod, November 14, 2026
        </strong>
      </p>
      <p class="cf-paragraph">Dear Ms. Raman:</p>
      <div class="cf-stack">
        <p class="cf-paragraph">
          The Records office will move the parks portal, the project
          parks-portal-prod, to the new organization on Saturday, November 14,
          2026. The move starts at 6:00 a.m. UTC and ends by 2:00 p.m. UTC.
        </p>
        <p class="cf-paragraph">
          The portal stays available for residents except for a 45-minute window
          between 9:00 a.m. and 10:00 a.m. UTC, when the production database
          moves. During that window the portal shows a maintenance page, and
          permit requests that are in progress resume afterward.
        </p>
        <p class="cf-paragraph">
          The platform team has rehearsed the move in the test environment 3
          times. The last rehearsal finished in 38 minutes and the Parks
          department application team confirmed the results.
        </p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Ms. Priya Raman | November 2, 2026
        </p>
        <p class="cf-running-header-and-footer__end">Page 2</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <div class="cf-stack">
        <p class="cf-paragraph">
          Before November 14, 2026, the department needs to complete 2 tasks.
          Name 1 person on the application team who is on call during the move,
          and tell us by November 9, 2026. Approve the maintenance page text
          that is attached to this letter, by November 11, 2026.
        </p>
        <p class="cf-paragraph">
          If either date cannot be met, the platform team will move the portal
          on November 21, 2026 instead. Send your answer to the Records office
          mailbox, or call 303-555-0142 on weekdays from 8:00 a.m. to 5:00 p.m.
          UTC.
        </p>
      </div>
      <cf-signature-block closing="Sincerely,">
        <cf-signature-block-signer
          name="Maria Torres"
          job-title="Chief Technology Officer"
          organization="Records office"
        ></cf-signature-block-signer>
      </cf-signature-block>
      <div class="cf-caption-text">
        <p>Enclosure: Maintenance page text</p>
        <p>cc: Chief Information Security Officer</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},U={name:`Letter with a digital signature`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter, page 1 of 2">
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <address class="cf-caption-text">
          <strong>Records office</strong><br /> 100 Example Avenue<br />
          Exampleville, CO 80000<br /> records.example
        </address>
      </header>
      <p class="cf-paragraph">November 2, 2026</p>
      <address class="cf-body-text" style="min-block-size: 6em">
        Ms. Priya Raman, Director<br /> Parks department<br /> 200 Sample
        Street<br /> Exampleville, CO 80001
      </address>
      <p class="cf-paragraph">
        <strong>
          Re: Migration date for parks-portal-prod, November 14, 2026
        </strong>
      </p>
      <p class="cf-paragraph">Dear Ms. Raman:</p>
      <div class="cf-stack">
        <p class="cf-paragraph">
          The Records office will move the parks portal, the project
          parks-portal-prod, to the new organization on Saturday, November 14,
          2026. The move starts at 6:00 a.m. UTC and ends by 2:00 p.m. UTC.
        </p>
        <p class="cf-paragraph">
          The portal stays available for residents except for a 45-minute window
          between 9:00 a.m. and 10:00 a.m. UTC, when the production database
          moves. During that window the portal shows a maintenance page, and
          permit requests that are in progress resume afterward.
        </p>
        <p class="cf-paragraph">
          The platform team has rehearsed the move in the test environment 3
          times. The last rehearsal finished in 38 minutes and the Parks
          department application team confirmed the results.
        </p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Ms. Priya Raman | November 2, 2026
        </p>
        <p class="cf-running-header-and-footer__end">Page 2</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <div class="cf-stack">
        <p class="cf-paragraph">
          Before November 14, 2026, the department needs to complete 2 tasks.
          Name 1 person on the application team who is on call during the move,
          and tell us by November 9, 2026. Approve the maintenance page text
          that is attached to this letter, by November 11, 2026.
        </p>
        <p class="cf-paragraph">
          If either date cannot be met, the platform team will move the portal
          on November 21, 2026 instead. Send your answer to the Records office
          mailbox, or call 303-555-0142 on weekdays from 8:00 a.m. to 5:00 p.m.
          UTC.
        </p>
      </div>
      <cf-signature-block signing="typed" closing="Sincerely,">
        <cf-signature-block-signer
          name="Maria Torres"
          job-title="Chief Technology Officer"
          organization="Records office"
          date="2026-11-02"
        ></cf-signature-block-signer>
      </cf-signature-block>
      <div class="cf-caption-text">
        <p>Enclosure: Maintenance page text</p>
        <p>cc: Chief Information Security Officer</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},mi=[`Sample1`,`Sample2`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "Letter for a window envelope",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter, page 1 of 2\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <address class=\\"cf-caption-text\\">\\n          <strong>Records office</strong><br /> 100 Example Avenue<br />\\n          Exampleville, CO 80000<br /> records.example\\n        </address>\\n      </header>\\n      <p class=\\"cf-paragraph\\">November 2, 2026</p>\\n      <address class=\\"cf-body-text\\" style=\\"min-block-size: 6em\\">\\n        Ms. Priya Raman, Director<br /> Parks department<br /> 200 Sample\\n        Street<br /> Exampleville, CO 80001\\n      </address>\\n      <p class=\\"cf-paragraph\\">\\n        <strong>\\n          Re: Migration date for parks-portal-prod, November 14, 2026\\n        </strong>\\n      </p>\\n      <p class=\\"cf-paragraph\\">Dear Ms. Raman:</p>\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-paragraph\\">\\n          The Records office will move the parks portal, the project\\n          parks-portal-prod, to the new organization on Saturday, November 14,\\n          2026. The move starts at 6:00 a.m. UTC and ends by 2:00 p.m. UTC.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The portal stays available for residents except for a 45-minute window\\n          between 9:00 a.m. and 10:00 a.m. UTC, when the production database\\n          moves. During that window the portal shows a maintenance page, and\\n          permit requests that are in progress resume afterward.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The platform team has rehearsed the move in the test environment 3\\n          times. The last rehearsal finished in 38 minutes and the Parks\\n          department application team confirmed the results.\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>\\n<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter, page 2 of 2\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Ms. Priya Raman | November 2, 2026\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 2</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-paragraph\\">\\n          Before November 14, 2026, the department needs to complete 2 tasks.\\n          Name 1 person on the application team who is on call during the move,\\n          and tell us by November 9, 2026. Approve the maintenance page text\\n          that is attached to this letter, by November 11, 2026.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          If either date cannot be met, the platform team will move the portal\\n          on November 21, 2026 instead. Send your answer to the Records office\\n          mailbox, or call 303-555-0142 on weekdays from 8:00 a.m. to 5:00 p.m.\\n          UTC.\\n        </p>\\n      </div>\\n      <cf-signature-block closing=\\"Sincerely,\\">\\n        <cf-signature-block-signer\\n          name=\\"Maria Torres\\"\\n          job-title=\\"Chief Technology Officer\\"\\n          organization=\\"Records office\\"\\n        ></cf-signature-block-signer>\\n      </cf-signature-block>\\n      <div class=\\"cf-caption-text\\">\\n        <p>Enclosure: Maintenance page text</p>\\n        <p>cc: Chief Information Security Officer</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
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
  "name": "Letter with a digital signature",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter, page 1 of 2\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <address class=\\"cf-caption-text\\">\\n          <strong>Records office</strong><br /> 100 Example Avenue<br />\\n          Exampleville, CO 80000<br /> records.example\\n        </address>\\n      </header>\\n      <p class=\\"cf-paragraph\\">November 2, 2026</p>\\n      <address class=\\"cf-body-text\\" style=\\"min-block-size: 6em\\">\\n        Ms. Priya Raman, Director<br /> Parks department<br /> 200 Sample\\n        Street<br /> Exampleville, CO 80001\\n      </address>\\n      <p class=\\"cf-paragraph\\">\\n        <strong>\\n          Re: Migration date for parks-portal-prod, November 14, 2026\\n        </strong>\\n      </p>\\n      <p class=\\"cf-paragraph\\">Dear Ms. Raman:</p>\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-paragraph\\">\\n          The Records office will move the parks portal, the project\\n          parks-portal-prod, to the new organization on Saturday, November 14,\\n          2026. The move starts at 6:00 a.m. UTC and ends by 2:00 p.m. UTC.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The portal stays available for residents except for a 45-minute window\\n          between 9:00 a.m. and 10:00 a.m. UTC, when the production database\\n          moves. During that window the portal shows a maintenance page, and\\n          permit requests that are in progress resume afterward.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The platform team has rehearsed the move in the test environment 3\\n          times. The last rehearsal finished in 38 minutes and the Parks\\n          department application team confirmed the results.\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>\\n<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter, page 2 of 2\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Ms. Priya Raman | November 2, 2026\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 2</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-paragraph\\">\\n          Before November 14, 2026, the department needs to complete 2 tasks.\\n          Name 1 person on the application team who is on call during the move,\\n          and tell us by November 9, 2026. Approve the maintenance page text\\n          that is attached to this letter, by November 11, 2026.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          If either date cannot be met, the platform team will move the portal\\n          on November 21, 2026 instead. Send your answer to the Records office\\n          mailbox, or call 303-555-0142 on weekdays from 8:00 a.m. to 5:00 p.m.\\n          UTC.\\n        </p>\\n      </div>\\n      <cf-signature-block signing=\\"typed\\" closing=\\"Sincerely,\\">\\n        <cf-signature-block-signer\\n          name=\\"Maria Torres\\"\\n          job-title=\\"Chief Technology Officer\\"\\n          organization=\\"Records office\\"\\n          date=\\"2026-11-02\\"\\n        ></cf-signature-block-signer>\\n      </cf-signature-block>\\n      <div class=\\"cf-caption-text\\">\\n        <p>Enclosure: Maintenance page text</p>\\n        <p>cc: Chief Information Security Officer</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var gi=t({Sample1:()=>W,Sample2:()=>G,__namedExportsOrder:()=>ea,default:()=>_i}),_i,W,G,ea;function ta(){return(ta=e((()=>{n(),_i={render:r,title:`Examples/Documents/Letterhead`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The top of the first page of a letter: the logo of the sender on the left, the name and address on the right, and a line under them. It is a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs) with an `address` in [`caption-text`](?path=/docs/components-text-styles-caption-text--docs), and a [`divider`](?path=/docs/components-content-divider--docs). Put your own logo in place of the drawing."}},confection:{guidance:``,components:{},events:[]}}},W={name:`Letterhead`,args:{innerHTML:`<header class="cf-stack">
  <div class="cf-cluster cf-cluster--between">
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      role="img"
      aria-label="Records office"
    >
      <rect
        width="48"
        height="48"
        rx="10"
        style="fill: var(--cf-color-dataviz-categorical-1)"
      ></rect>
      <circle
        cx="24"
        cy="24"
        r="11"
        style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
      ></circle>
      <circle cx="24" cy="24" r="3" style="fill: var(--cf-color-text-on-brand)"></circle>
    </svg>
    <address class="cf-caption-text">
      <strong>Records office</strong><br /> 100 Example Avenue<br />
      Exampleville, CO 80000<br /> records.example
    </address>
  </div>
  <hr class="cf-divider" />
</header>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},G={name:`On the first page of a letter`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Letter">
    <div class="cf-document-page__body">
      <header class="cf-stack">
        <div class="cf-cluster cf-cluster--between">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            role="img"
            aria-label="Records office"
          >
            <rect
              width="48"
              height="48"
              rx="10"
              style="fill: var(--cf-color-dataviz-categorical-1)"
            ></rect>
            <circle
              cx="24"
              cy="24"
              r="11"
              style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
            ></circle>
            <circle
              cx="24"
              cy="24"
              r="3"
              style="fill: var(--cf-color-text-on-brand)"
            ></circle>
          </svg>
          <address class="cf-caption-text">
            <strong>Records office</strong><br /> 100 Example Avenue<br />
            Exampleville, CO 80000<br /> records.example
          </address>
        </div>
        <hr class="cf-divider" />
      </header>
      <p class="cf-paragraph">November 2, 2026</p>
      <address class="cf-body-text" style="min-block-size: 6em">
        Ms. Priya Raman, Director<br /> Parks department<br /> 200 Sample
        Street<br /> Exampleville, CO 80001
      </address>
      <p class="cf-paragraph">
        <strong>Re: Approval of project parks-portal-prod</strong>
      </p>
      <p class="cf-paragraph">Dear Ms. Raman:</p>
      <p class="cf-paragraph">
        The Records office approved your request for the project
        parks-portal-prod on November 2, 2026. The platform team will create the
        project by November 9, 2026.
      </p>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ea=[`Sample1`,`Sample2`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  "name": "Letterhead",
  "args": {
    "innerHTML": "<header class=\\"cf-stack\\">\\n  <div class=\\"cf-cluster cf-cluster--between\\">\\n    <svg\\n      width=\\"48\\"\\n      height=\\"48\\"\\n      viewBox=\\"0 0 48 48\\"\\n      role=\\"img\\"\\n      aria-label=\\"Records office\\"\\n    >\\n      <rect\\n        width=\\"48\\"\\n        height=\\"48\\"\\n        rx=\\"10\\"\\n        style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n      ></rect>\\n      <circle\\n        cx=\\"24\\"\\n        cy=\\"24\\"\\n        r=\\"11\\"\\n        style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n      ></circle>\\n      <circle cx=\\"24\\" cy=\\"24\\" r=\\"3\\" style=\\"fill: var(--cf-color-text-on-brand)\\"></circle>\\n    </svg>\\n    <address class=\\"cf-caption-text\\">\\n      <strong>Records office</strong><br /> 100 Example Avenue<br />\\n      Exampleville, CO 80000<br /> records.example\\n    </address>\\n  </div>\\n  <hr class=\\"cf-divider\\" />\\n</header>"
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
  "name": "On the first page of a letter",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Letter\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-stack\\">\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <svg\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            viewBox=\\"0 0 48 48\\"\\n            role=\\"img\\"\\n            aria-label=\\"Records office\\"\\n          >\\n            <rect\\n              width=\\"48\\"\\n              height=\\"48\\"\\n              rx=\\"10\\"\\n              style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n            ></rect>\\n            <circle\\n              cx=\\"24\\"\\n              cy=\\"24\\"\\n              r=\\"11\\"\\n              style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n            ></circle>\\n            <circle\\n              cx=\\"24\\"\\n              cy=\\"24\\"\\n              r=\\"3\\"\\n              style=\\"fill: var(--cf-color-text-on-brand)\\"\\n            ></circle>\\n          </svg>\\n          <address class=\\"cf-caption-text\\">\\n            <strong>Records office</strong><br /> 100 Example Avenue<br />\\n            Exampleville, CO 80000<br /> records.example\\n          </address>\\n        </div>\\n        <hr class=\\"cf-divider\\" />\\n      </header>\\n      <p class=\\"cf-paragraph\\">November 2, 2026</p>\\n      <address class=\\"cf-body-text\\" style=\\"min-block-size: 6em\\">\\n        Ms. Priya Raman, Director<br /> Parks department<br /> 200 Sample\\n        Street<br /> Exampleville, CO 80001\\n      </address>\\n      <p class=\\"cf-paragraph\\">\\n        <strong>Re: Approval of project parks-portal-prod</strong>\\n      </p>\\n      <p class=\\"cf-paragraph\\">Dear Ms. Raman:</p>\\n      <p class=\\"cf-paragraph\\">\\n        The Records office approved your request for the project\\n        parks-portal-prod on November 2, 2026. The platform team will create the\\n        project by November 9, 2026.\\n      </p>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...G.parameters?.docs?.source}}}})))()}var na=t({Sample1:()=>K,Sample2:()=>q,__namedExportsOrder:()=>ia,default:()=>ra}),ra,K,q,ia;function aa(){return(aa=e((()=>{n(),ra={render:r,title:`Examples/Documents/Memo document`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"An internal memo with To, From, Date and Subject. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`key-value-list`](?path=/docs/components-content-key-value-list--docs) for the first lines, a [`divider`](?path=/docs/components-content-divider--docs), and a [`heading`](?path=/docs/components-content-heading--docs) for each section."}},confection:{guidance:``,components:{},events:[]}}},K={name:`Memo that asks readers to act`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 1 of 2">
    <div class="cf-document-page__body">
      <div class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Internal</p>
      </div>
      <p class="cf-eyebrow-label">Memorandum</p>
      <cf-key-value-list>
        <cf-key-value-list-row label="To">Department IT directors</cf-key-value-list-row>
        <cf-key-value-list-row label="From">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Date">November 2, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Subject">
          <h1 class="cf-heading cf-heading--headline-sm">
            Project portal opens November 16, 2026
          </h1>
        </cf-key-value-list-row>
      </cf-key-value-list>
      <hr class="cf-divider" />
      <p class="cf-lead-paragraph">
        The project portal opens to all departments on November 16, 2026.
        Departments request projects, track approvals, and see monthly cost
        there. Each department names 2 portal administrators by November 13,
        2026.
      </p>
      <div class="cf-callout cf-callout--brand" role="note">
        <svg
          class="cf-callout__icon"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          ></circle>
          <path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path>
        </svg>
        <div class="cf-callout__content">
          <p class="cf-callout__title">
            Name 2 portal administrators by November 13, 2026
          </p>
          <div class="cf-callout__body">
            <p>Send the 2 names to the Records office mailbox.</p>
          </div>
        </div>
      </div>
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">What changes</h2>
        <p class="cf-paragraph">
          Starting November 16, 2026, departments request projects in the portal
          instead of by email. The portal shows the status of each request and
          the monthly cost of each project.
        </p>
        <p class="cf-paragraph">
          The platform team approves a request in 2 business days on average.
        </p>
      </section>
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">What you need to do</h2>
        <ol class="cf-ordered-list">
          <li>
            Name 2 portal administrators for your department by November 13,
            2026.
          </li>
          <li>
            Sign in to the portal and select <strong>Department
            settings</strong>.
          </li>
          <li>
            Select <strong>Add administrator</strong> to confirm each name.
          </li>
        </ol>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">Page 1 of 2</p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Project portal opens November 16, 2026
        </p>
        <p class="cf-running-header-and-footer__end">November 2, 2026</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">Support</h2>
        <p class="cf-paragraph">
          Write to the Records office mailbox, weekdays 8:00 to 17:00 UTC. The
          platform team holds an open session for department IT directors on
          November 9, 2026 at 10:00 UTC.
        </p>
      </section>
      <p class="cf-caption-text">
        Attachment: Portal administrator checklist<br />cc: Department chief
        information security officers
      </p>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">Page 2 of 2</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},q={name:`Memo that asks for a decision`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 1 of 2">
    <div class="cf-document-page__body">
      <div class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Internal</p>
      </div>
      <p class="cf-eyebrow-label">Memorandum</p>
      <cf-key-value-list>
        <cf-key-value-list-row label="To">Chief Technology Officer</cf-key-value-list-row>
        <cf-key-value-list-row label="From">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Date">November 2, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Subject">
          <h1 class="cf-heading cf-heading--headline-sm">
            Decision needed on virtual machine commitment
          </h1>
        </cf-key-value-list-row>
      </cf-key-value-list>
      <hr class="cf-divider" />
      <p class="cf-lead-paragraph">
        The platform team asks for a decision by November 20, 2026 on a 12-month
        commitment that saves about $61,000.
      </p>
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">Background</h2>
        <p class="cf-paragraph">
          The discount price for the 41 virtual machine workloads ends on
          November 30, 2026. From December 1, 2026 the office pays on-demand
          prices unless it commits to a term.
        </p>
        <p class="cf-paragraph">
          The platform team compared 3 options. The decision request on page 2
          gives the cost and the risk of each.
        </p>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">Page 1 of 2</p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Decision needed on virtual machine commitment
        </p>
        <p class="cf-running-header-and-footer__end">November 2, 2026</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <cf-card>
        <section class="cf-stack" aria-labelledby="decision-question-full">
          <p class="cf-eyebrow-label">Decision needed</p>
          <h2
            class="cf-heading cf-heading--headline-md"
            id="decision-question-full"
          >
            Do you approve a 12-month virtual machine commitment of $18,500 per
            month?
          </h2>
          <cf-key-value-list>
            <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
            <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
            <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
          </cf-key-value-list>
          <p class="cf-paragraph">
            The current discount price ends on November 30, 2026. The 41
            workloads in scope cost $70,750 at on-demand prices in the third
            quarter.
          </p>
          <div class="cf-table__wrapper">
            <table class="cf-table cf-table--compact">
              <caption class="cf-table__caption">
                Options for the virtual machine commitment
              </caption>
              <thead class="cf-table__head">
                <tr class="cf-table__row">
                  <th scope="col" class="cf-table__header-cell">Option</th>
                  <th scope="col" class="cf-table__header-cell">
                    What happens
                  </th>
                  <th scope="col" class="cf-table__header-cell">Cost</th>
                  <th scope="col" class="cf-table__header-cell">Risk</th>
                </tr>
              </thead>
              <tbody class="cf-table__body">
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Recommended: A. Commit for 12 months
                  </th>
                  <td class="cf-table__cell">
                    The office buys 12 months of capacity at $18,500 per month
                  </td>
                  <td class="cf-table__cell">
                    $222,000 over 12 months, saves about $61,000
                  </td>
                  <td class="cf-table__cell">
                    Low. The 41 workloads have run for more than 12 months
                  </td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    B. Commit for 36 months
                  </th>
                  <td class="cf-table__cell">
                    The office buys 36 months at $15,000 per month
                  </td>
                  <td class="cf-table__cell">
                    $540,000 over 36 months, saves about $309,000
                  </td>
                  <td class="cf-table__cell">
                    Medium. 6 workloads move in 2027
                  </td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    C. Do nothing
                  </th>
                  <td class="cf-table__cell">
                    The office pays on-demand prices
                  </td>
                  <td class="cf-table__cell">$0 committed</td>
                  <td class="cf-table__cell">
                    Low. Costs stay about $61,000 higher per year
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="cf-paragraph">
            The platform team recommends option A, because it saves about
            $61,000 and carries the lowest risk.
          </p>
          <p class="cf-paragraph">
            If no decision is made by November 20, 2026, the office pays
            on-demand prices.
          </p>
        </section>
      </cf-card>
      <p class="cf-caption-text">
        Attachment: Cost comparison of the 3 options<br />cc: Chief Financial
        Officer
      </p>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">Page 2 of 2</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ia=[`Sample1`,`Sample2`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  "name": "Memo that asks readers to act",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Memo, page 1 of 2\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <p class=\\"cf-caption-text\\">Internal</p>\\n      </div>\\n      <p class=\\"cf-eyebrow-label\\">Memorandum</p>\\n      <cf-key-value-list>\\n        <cf-key-value-list-row label=\\"To\\">Department IT directors</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"From\\">Records office platform team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Date\\">November 2, 2026</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Subject\\">\\n          <h1 class=\\"cf-heading cf-heading--headline-sm\\">\\n            Project portal opens November 16, 2026\\n          </h1>\\n        </cf-key-value-list-row>\\n      </cf-key-value-list>\\n      <hr class=\\"cf-divider\\" />\\n      <p class=\\"cf-lead-paragraph\\">\\n        The project portal opens to all departments on November 16, 2026.\\n        Departments request projects, track approvals, and see monthly cost\\n        there. Each department names 2 portal administrators by November 13,\\n        2026.\\n      </p>\\n      <div class=\\"cf-callout cf-callout--brand\\" role=\\"note\\">\\n        <svg\\n          class=\\"cf-callout__icon\\"\\n          viewBox=\\"0 0 24 24\\"\\n          width=\\"24\\"\\n          height=\\"24\\"\\n          aria-hidden=\\"true\\"\\n        >\\n          <circle\\n            cx=\\"12\\"\\n            cy=\\"12\\"\\n            r=\\"9\\"\\n            fill=\\"none\\"\\n            stroke=\\"currentColor\\"\\n            stroke-width=\\"2\\"\\n          ></circle>\\n          <path d=\\"M12 7v6M12 16v1\\" stroke=\\"currentColor\\" stroke-width=\\"2\\"></path>\\n        </svg>\\n        <div class=\\"cf-callout__content\\">\\n          <p class=\\"cf-callout__title\\">\\n            Name 2 portal administrators by November 13, 2026\\n          </p>\\n          <div class=\\"cf-callout__body\\">\\n            <p>Send the 2 names to the Records office mailbox.</p>\\n          </div>\\n        </div>\\n      </div>\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-heading cf-heading--title-md\\">What changes</h2>\\n        <p class=\\"cf-paragraph\\">\\n          Starting November 16, 2026, departments request projects in the portal\\n          instead of by email. The portal shows the status of each request and\\n          the monthly cost of each project.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The platform team approves a request in 2 business days on average.\\n        </p>\\n      </section>\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-heading cf-heading--title-md\\">What you need to do</h2>\\n        <ol class=\\"cf-ordered-list\\">\\n          <li>\\n            Name 2 portal administrators for your department by November 13,\\n            2026.\\n          </li>\\n          <li>\\n            Sign in to the portal and select <strong>Department\\n            settings</strong>.\\n          </li>\\n          <li>\\n            Select <strong>Add administrator</strong> to confirm each name.\\n          </li>\\n        </ol>\\n      </section>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 1 of 2</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>\\n<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Memo, page 2 of 2\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Project portal opens November 16, 2026\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">November 2, 2026</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-heading cf-heading--title-md\\">Support</h2>\\n        <p class=\\"cf-paragraph\\">\\n          Write to the Records office mailbox, weekdays 8:00 to 17:00 UTC. The\\n          platform team holds an open session for department IT directors on\\n          November 9, 2026 at 10:00 UTC.\\n        </p>\\n      </section>\\n      <p class=\\"cf-caption-text\\">\\n        Attachment: Portal administrator checklist<br />cc: Department chief\\n        information security officers\\n      </p>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 2 of 2</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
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
  "name": "Memo that asks for a decision",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Memo, page 1 of 2\\">\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <p class=\\"cf-caption-text\\">Internal</p>\\n      </div>\\n      <p class=\\"cf-eyebrow-label\\">Memorandum</p>\\n      <cf-key-value-list>\\n        <cf-key-value-list-row label=\\"To\\">Chief Technology Officer</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"From\\">Records office platform team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Date\\">November 2, 2026</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Subject\\">\\n          <h1 class=\\"cf-heading cf-heading--headline-sm\\">\\n            Decision needed on virtual machine commitment\\n          </h1>\\n        </cf-key-value-list-row>\\n      </cf-key-value-list>\\n      <hr class=\\"cf-divider\\" />\\n      <p class=\\"cf-lead-paragraph\\">\\n        The platform team asks for a decision by November 20, 2026 on a 12-month\\n        commitment that saves about $61,000.\\n      </p>\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-heading cf-heading--title-md\\">Background</h2>\\n        <p class=\\"cf-paragraph\\">\\n          The discount price for the 41 virtual machine workloads ends on\\n          November 30, 2026. From December 1, 2026 the office pays on-demand\\n          prices unless it commits to a term.\\n        </p>\\n        <p class=\\"cf-paragraph\\">\\n          The platform team compared 3 options. The decision request on page 2\\n          gives the cost and the risk of each.\\n        </p>\\n      </section>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 1 of 2</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>\\n<div class=\\"cf-document-page__canvas\\">\\n  <section class=\\"cf-document-page\\" aria-label=\\"Memo, page 2 of 2\\">\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Decision needed on virtual machine commitment\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">November 2, 2026</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <cf-card>\\n        <section class=\\"cf-stack\\" aria-labelledby=\\"decision-question-full\\">\\n          <p class=\\"cf-eyebrow-label\\">Decision needed</p>\\n          <h2\\n            class=\\"cf-heading cf-heading--headline-md\\"\\n            id=\\"decision-question-full\\"\\n          >\\n            Do you approve a 12-month virtual machine commitment of $18,500 per\\n            month?\\n          </h2>\\n          <cf-key-value-list>\\n            <cf-key-value-list-row label=\\"Decision needed by\\">November 20, 2026</cf-key-value-list-row>\\n            <cf-key-value-list-row label=\\"Decision maker\\">Chief Technology Officer</cf-key-value-list-row>\\n            <cf-key-value-list-row label=\\"Requested by\\">Records office platform team</cf-key-value-list-row>\\n          </cf-key-value-list>\\n          <p class=\\"cf-paragraph\\">\\n            The current discount price ends on November 30, 2026. The 41\\n            workloads in scope cost $70,750 at on-demand prices in the third\\n            quarter.\\n          </p>\\n          <div class=\\"cf-table__wrapper\\">\\n            <table class=\\"cf-table cf-table--compact\\">\\n              <caption class=\\"cf-table__caption\\">\\n                Options for the virtual machine commitment\\n              </caption>\\n              <thead class=\\"cf-table__head\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Option</th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">\\n                    What happens\\n                  </th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Cost</th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Risk</th>\\n                </tr>\\n              </thead>\\n              <tbody class=\\"cf-table__body\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Recommended: A. Commit for 12 months\\n                  </th>\\n                  <td class=\\"cf-table__cell\\">\\n                    The office buys 12 months of capacity at $18,500 per month\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">\\n                    $222,000 over 12 months, saves about $61,000\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">\\n                    Low. The 41 workloads have run for more than 12 months\\n                  </td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    B. Commit for 36 months\\n                  </th>\\n                  <td class=\\"cf-table__cell\\">\\n                    The office buys 36 months at $15,000 per month\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">\\n                    $540,000 over 36 months, saves about $309,000\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">\\n                    Medium. 6 workloads move in 2027\\n                  </td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    C. Do nothing\\n                  </th>\\n                  <td class=\\"cf-table__cell\\">\\n                    The office pays on-demand prices\\n                  </td>\\n                  <td class=\\"cf-table__cell\\">$0 committed</td>\\n                  <td class=\\"cf-table__cell\\">\\n                    Low. Costs stay about $61,000 higher per year\\n                  </td>\\n                </tr>\\n              </tbody>\\n            </table>\\n          </div>\\n          <p class=\\"cf-paragraph\\">\\n            The platform team recommends option A, because it saves about\\n            $61,000 and carries the lowest risk.\\n          </p>\\n          <p class=\\"cf-paragraph\\">\\n            If no decision is made by November 20, 2026, the office pays\\n            on-demand prices.\\n          </p>\\n        </section>\\n      </cf-card>\\n      <p class=\\"cf-caption-text\\">\\n        Attachment: Cost comparison of the 3 options<br />cc: Chief Financial\\n        Officer\\n      </p>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 2 of 2</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...q.parameters?.docs?.source}}}})))()}var oa=t({Sample1:()=>J,Sample2:()=>Y,__namedExportsOrder:()=>ca,default:()=>sa}),sa,J,Y,ca;function la(){return(la=e((()=>{n(),sa={render:r,title:`Examples/Documents/One-pager`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A fact sheet on one page: what it is, who it is for, and how to use it. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with [`stat-block`](?path=/docs/components-data-display-stat-block--docs) figures, and a [`grid`](?path=/docs/components-layout-primitives-grid--docs) or a [`stack`](?path=/docs/components-layout-primitives-stack--docs) for the sections."}},confection:{guidance:``,components:{},events:[]}}},J={name:`Fact sheet with two columns`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--compact-margins"
    aria-label="One-pager, 1 page"
  >
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Fact sheet, October 30, 2026</p>
      </header>
      <h1 class="cf-heading cf-heading--headline-lg">Project portal</h1>
      <p class="cf-lead-paragraph">
        The project portal is the single place where department staff request
        projects, track approvals, and see their monthly cost.
      </p>
      <section class="cf-document-page__figures" aria-label="Key facts">
        <p class="cf-document-page__figures-period">
          Third quarter of 2026, compared with the second quarter
        </p>
        <ul class="cf-document-page__figure-list" role="list">
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Departments on the platform</p>
              <p class="cf-stat-block__value">4</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>No
                change</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Projects</p>
              <p class="cf-stat-block__value">212</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>19</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Quarterly spend</p>
              <p class="cf-stat-block__value">$1.28M</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>8.0
                percent</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Days to approve</p>
              <p class="cf-stat-block__value">1.8</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                of </span>0.4</span><span class="cf-stat-block__context">since
                Q2 2026</span>
              </p>
            </div>
          </li>
        </ul>
      </section>
      <div class="cf-grid cf-grid--cols-2">
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">What it is</h2>
          <p>
            The project portal is where department staff request projects, track
            approvals, and see monthly cost. It replaces requests by email and
            spreadsheet.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">Who can use it</h2>
          <p>
            Department chief technology officers, IT directors, and the project
            owners they name. Each department names 2 portal administrators.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">
            How to request a project
          </h2>
          <ol class="cf-ordered-list">
            <li>Sign in to the portal with your office account.</li>
            <li>Select <strong>Request a project</strong>.</li>
            <li>
              Enter the department, workload, environment, and cost center.
            </li>
            <li>
              Select <strong>Submit request</strong>. The platform team replies
              in 2 business days.
            </li>
          </ol>
        </section>
      </div>
      <cf-key-value-list variant="inline">
        <cf-key-value-list-row label="Team">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Mailbox">Records office mailbox</cf-key-value-list-row>
        <cf-key-value-list-row label="Web">Project portal</cf-key-value-list-row>
      </cf-key-value-list>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">
          Internal | OFC-FS-001 | Updated October 30, 2026
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Y={name:`Fact sheet with one column`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--compact-margins"
    aria-label="One-pager, 1 page"
  >
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Fact sheet, October 30, 2026</p>
      </header>
      <h1 class="cf-heading cf-heading--headline-lg">Project portal</h1>
      <p class="cf-lead-paragraph">
        The project portal is the single place where department staff request
        projects, track approvals, and see their monthly cost.
      </p>
      <section class="cf-document-page__figures" aria-label="Key facts">
        <p class="cf-document-page__figures-period">
          Third quarter of 2026, compared with the second quarter
        </p>
        <ul class="cf-document-page__figure-list" role="list">
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Departments on the platform</p>
              <p class="cf-stat-block__value">4</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>No
                change</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Projects</p>
              <p class="cf-stat-block__value">212</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>19</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Quarterly spend</p>
              <p class="cf-stat-block__value">$1.28M</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>8.0
                percent</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Days to approve</p>
              <p class="cf-stat-block__value">1.8</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                of </span>0.4</span><span class="cf-stat-block__context">since
                Q2 2026</span>
              </p>
            </div>
          </li>
        </ul>
      </section>
      <div class="cf-stack">
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">What it is</h2>
          <p>
            The project portal is where department staff request projects, track
            approvals, and see monthly cost. It replaces requests by email and
            spreadsheet.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">Who can use it</h2>
          <p>
            Department chief technology officers, IT directors, and the project
            owners they name. Each department names 2 portal administrators.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">
            How to request a project
          </h2>
          <ol class="cf-ordered-list">
            <li>Sign in to the portal with your office account.</li>
            <li>Select <strong>Request a project</strong>.</li>
            <li>
              Enter the department, workload, environment, and cost center.
            </li>
            <li>
              Select <strong>Submit request</strong>. The platform team replies
              in 2 business days.
            </li>
          </ol>
        </section>
      </div>
      <cf-key-value-list variant="inline">
        <cf-key-value-list-row label="Team">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Mailbox">Records office mailbox</cf-key-value-list-row>
        <cf-key-value-list-row label="Web">Project portal</cf-key-value-list-row>
      </cf-key-value-list>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">
          Internal | OFC-FS-001 | Updated October 30, 2026
        </p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ca=[`Sample1`,`Sample2`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "Fact sheet with two columns",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--compact-margins\\"\\n    aria-label=\\"One-pager, 1 page\\"\\n  >\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <p class=\\"cf-caption-text\\">Fact sheet, October 30, 2026</p>\\n      </header>\\n      <h1 class=\\"cf-heading cf-heading--headline-lg\\">Project portal</h1>\\n      <p class=\\"cf-lead-paragraph\\">\\n        The project portal is the single place where department staff request\\n        projects, track approvals, and see their monthly cost.\\n      </p>\\n      <section class=\\"cf-document-page__figures\\" aria-label=\\"Key facts\\">\\n        <p class=\\"cf-document-page__figures-period\\">\\n          Third quarter of 2026, compared with the second quarter\\n        </p>\\n        <ul class=\\"cf-document-page__figure-list\\" role=\\"list\\">\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Departments on the platform</p>\\n              <p class=\\"cf-stat-block__value\\">4</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--none\\"><span class=\\"cf-visually-hidden-text\\"></span>No\\n                change</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Projects</p>\\n              <p class=\\"cf-stat-block__value\\">212</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                of </span>19</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Quarterly spend</p>\\n              <p class=\\"cf-stat-block__value\\">$1.28M</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                of </span>8.0\\n                percent</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Days to approve</p>\\n              <p class=\\"cf-stat-block__value\\">1.8</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive\\"><span class=\\"cf-visually-hidden-text\\">Decrease\\n                of </span>0.4</span><span class=\\"cf-stat-block__context\\">since\\n                Q2 2026</span>\\n              </p>\\n            </div>\\n          </li>\\n        </ul>\\n      </section>\\n      <div class=\\"cf-grid cf-grid--cols-2\\">\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">What it is</h2>\\n          <p>\\n            The project portal is where department staff request projects, track\\n            approvals, and see monthly cost. It replaces requests by email and\\n            spreadsheet.\\n          </p>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Who can use it</h2>\\n          <p>\\n            Department chief technology officers, IT directors, and the project\\n            owners they name. Each department names 2 portal administrators.\\n          </p>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            How to request a project\\n          </h2>\\n          <ol class=\\"cf-ordered-list\\">\\n            <li>Sign in to the portal with your office account.</li>\\n            <li>Select <strong>Request a project</strong>.</li>\\n            <li>\\n              Enter the department, workload, environment, and cost center.\\n            </li>\\n            <li>\\n              Select <strong>Submit request</strong>. The platform team replies\\n              in 2 business days.\\n            </li>\\n          </ol>\\n        </section>\\n      </div>\\n      <cf-key-value-list variant=\\"inline\\">\\n        <cf-key-value-list-row label=\\"Team\\">Records office platform team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Mailbox\\">Records office mailbox</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Web\\">Project portal</cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Internal | OFC-FS-001 | Updated October 30, 2026\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Fact sheet with one column",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--compact-margins\\"\\n    aria-label=\\"One-pager, 1 page\\"\\n  >\\n    <div class=\\"cf-document-page__body\\">\\n      <header class=\\"cf-cluster cf-cluster--between\\">\\n        <svg\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          viewBox=\\"0 0 48 48\\"\\n          role=\\"img\\"\\n          aria-label=\\"Logo\\"\\n        >\\n          <rect\\n            width=\\"48\\"\\n            height=\\"48\\"\\n            rx=\\"10\\"\\n            style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n          ></rect>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"11\\"\\n            style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n          ></circle>\\n          <circle\\n            cx=\\"24\\"\\n            cy=\\"24\\"\\n            r=\\"3\\"\\n            style=\\"fill: var(--cf-color-text-on-brand)\\"\\n          ></circle>\\n        </svg>\\n        <p class=\\"cf-caption-text\\">Fact sheet, October 30, 2026</p>\\n      </header>\\n      <h1 class=\\"cf-heading cf-heading--headline-lg\\">Project portal</h1>\\n      <p class=\\"cf-lead-paragraph\\">\\n        The project portal is the single place where department staff request\\n        projects, track approvals, and see their monthly cost.\\n      </p>\\n      <section class=\\"cf-document-page__figures\\" aria-label=\\"Key facts\\">\\n        <p class=\\"cf-document-page__figures-period\\">\\n          Third quarter of 2026, compared with the second quarter\\n        </p>\\n        <ul class=\\"cf-document-page__figure-list\\" role=\\"list\\">\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Departments on the platform</p>\\n              <p class=\\"cf-stat-block__value\\">4</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--none\\"><span class=\\"cf-visually-hidden-text\\"></span>No\\n                change</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Projects</p>\\n              <p class=\\"cf-stat-block__value\\">212</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                of </span>19</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Quarterly spend</p>\\n              <p class=\\"cf-stat-block__value\\">$1.28M</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--increase\\"><span class=\\"cf-visually-hidden-text\\">Increase\\n                of </span>8.0\\n                percent</span><span class=\\"cf-stat-block__context\\">since Q2\\n                2026</span>\\n              </p>\\n            </div>\\n          </li>\\n          <li class=\\"cf-document-page__figure\\">\\n            <div class=\\"cf-stat-block\\">\\n              <p class=\\"cf-stat-block__label\\">Days to approve</p>\\n              <p class=\\"cf-stat-block__value\\">1.8</p>\\n              <p class=\\"cf-stat-block__footer\\">\\n                <span class=\\"cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive\\"><span class=\\"cf-visually-hidden-text\\">Decrease\\n                of </span>0.4</span><span class=\\"cf-stat-block__context\\">since\\n                Q2 2026</span>\\n              </p>\\n            </div>\\n          </li>\\n        </ul>\\n      </section>\\n      <div class=\\"cf-stack\\">\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">What it is</h2>\\n          <p>\\n            The project portal is where department staff request projects, track\\n            approvals, and see monthly cost. It replaces requests by email and\\n            spreadsheet.\\n          </p>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Who can use it</h2>\\n          <p>\\n            Department chief technology officers, IT directors, and the project\\n            owners they name. Each department names 2 portal administrators.\\n          </p>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            How to request a project\\n          </h2>\\n          <ol class=\\"cf-ordered-list\\">\\n            <li>Sign in to the portal with your office account.</li>\\n            <li>Select <strong>Request a project</strong>.</li>\\n            <li>\\n              Enter the department, workload, environment, and cost center.\\n            </li>\\n            <li>\\n              Select <strong>Submit request</strong>. The platform team replies\\n              in 2 business days.\\n            </li>\\n          </ol>\\n        </section>\\n      </div>\\n      <cf-key-value-list variant=\\"inline\\">\\n        <cf-key-value-list-row label=\\"Team\\">Records office platform team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Mailbox\\">Records office mailbox</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Web\\">Project portal</cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          Internal | OFC-FS-001 | Updated October 30, 2026\\n        </p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Y.parameters?.docs?.source}}}})))()}var ua=t({Sample1:()=>X,Sample2:()=>Z,__namedExportsOrder:()=>fa,default:()=>da}),da,X,Z,fa;function pa(){return(pa=e((()=>{n(),da={render:r,title:`Examples/Documents/Policy document`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A policy with an owner, a review date and numbered clauses. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with an inline [`key-value-list`](?path=/docs/components-content-key-value-list--docs) between two [`divider`](?path=/docs/components-content-divider--docs) lines for the facts, and an [`ordered-list`](?path=/docs/components-content-ordered-list--docs) whose levels number the clauses."}},confection:{guidance:``,components:{},events:[]}}},X={name:`First page of a policy`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page"
    aria-label="Project naming standard, page 1 of 3"
  >
    <div class="cf-document-page__body">
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        role="img"
        aria-label="Logo"
      >
        <rect
          width="48"
          height="48"
          rx="10"
          style="fill: var(--cf-color-dataviz-categorical-1)"
        ></rect>
        <circle
          cx="24"
          cy="24"
          r="11"
          style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
        ></circle>
        <circle
          cx="24"
          cy="24"
          r="3"
          style="fill: var(--cf-color-text-on-brand)"
        ></circle>
      </svg>
      <header class="cf-stack">
        <p class="cf-eyebrow-label">Records office</p>
        <h1 class="cf-heading cf-heading--headline-lg">
          Project naming standard
        </h1>
      </header>
      <hr class="cf-divider" />
      <cf-key-value-list variant="inline">
        <cf-key-value-list-row label="Document ID">PLAT-STD-009</cf-key-value-list-row>
        <cf-key-value-list-row label="Version">1.0</cf-key-value-list-row>
        <cf-key-value-list-row label="Effective date">November 16, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Owner">Records office platform team lead</cf-key-value-list-row>
        <cf-key-value-list-row label="Approved by">Chief Technology Officer</cf-key-value-list-row>
        <cf-key-value-list-row label="Next review">November 16, 2027</cf-key-value-list-row>
      </cf-key-value-list>
      <hr class="cf-divider" />
      <ol class="cf-ordered-list cf-ordered-list--spaced" start="1">
        <li>
          <h2 class="cf-heading cf-heading--title-md">Purpose</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              This standard sets how every project is named, so that the
              department, the workload, and the environment are readable from
              the project ID.
            </li>
          </ol>
        </li>
        <li>
          <h2 class="cf-heading cf-heading--title-md">Scope</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              This standard covers every project created on or after November
              16, 2026.
            </li>
            <li>
              This standard does not cover projects in the legacy organization.
            </li>
            <li>
              In this standard:
              <ol class="cf-ordered-list cf-ordered-list--nested">
                <li><strong>Must</strong> means the rule is required.</li>
                <li>
                  <strong>Should</strong> means the rule is expected, and a team
                  that does not follow it records the reason.
                </li>
                <li><strong>May</strong> means the choice is the team's.</li>
              </ol>
            </li>
          </ol>
        </li>
      </ol>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">Page 1 of 3</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},Z={name:`Second page of a policy`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page"
    aria-label="Project naming standard, page 2 of 3"
  >
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          PLAT-STD-009 Project naming standard
        </p>
        <p class="cf-running-header-and-footer__end">Version 1.0</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <ol class="cf-ordered-list cf-ordered-list--spaced" start="3">
        <li>
          <h2 class="cf-heading cf-heading--title-md">Definitions</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              <strong>Project ID</strong> is the unique name of a project, such
              as parks-portal-prod.
            </li>
            <li>
              <strong>Department code</strong> is the lowercase abbreviation of
              a department: parks, library, transit, or water.
            </li>
            <li>
              <strong>Workload name</strong> is the name of the service that the
              project runs, such as portal.
            </li>
            <li>
              <strong>Environment</strong> is the stage of the workload: dev,
              test, stage, or prod.
            </li>
          </ol>
        </li>
        <li>
          <h2 class="cf-heading cf-heading--title-md">Requirements</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              Every project ID must have the form
              department-workload-environment.
            </li>
            <li>The department code must be the code defined in clause 3b.</li>
            <li>
              The workload name must use lowercase letters, digits, and hyphens,
              and must have at most 20 characters.
            </li>
            <li>The environment must be dev, test, stage, or prod.</li>
            <li>The project display name must equal the project ID.</li>
          </ol>
        </li>
      </ol>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">Page 2 of 3</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},fa=[`Sample1`,`Sample2`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "First page of a policy",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page\\"\\n    aria-label=\\"Project naming standard, page 1 of 3\\"\\n  >\\n    <div class=\\"cf-document-page__body\\">\\n      <svg\\n        width=\\"48\\"\\n        height=\\"48\\"\\n        viewBox=\\"0 0 48 48\\"\\n        role=\\"img\\"\\n        aria-label=\\"Logo\\"\\n      >\\n        <rect\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          rx=\\"10\\"\\n          style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n        ></rect>\\n        <circle\\n          cx=\\"24\\"\\n          cy=\\"24\\"\\n          r=\\"11\\"\\n          style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n        ></circle>\\n        <circle\\n          cx=\\"24\\"\\n          cy=\\"24\\"\\n          r=\\"3\\"\\n          style=\\"fill: var(--cf-color-text-on-brand)\\"\\n        ></circle>\\n      </svg>\\n      <header class=\\"cf-stack\\">\\n        <p class=\\"cf-eyebrow-label\\">Records office</p>\\n        <h1 class=\\"cf-heading cf-heading--headline-lg\\">\\n          Project naming standard\\n        </h1>\\n      </header>\\n      <hr class=\\"cf-divider\\" />\\n      <cf-key-value-list variant=\\"inline\\">\\n        <cf-key-value-list-row label=\\"Document ID\\">PLAT-STD-009</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Version\\">1.0</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Effective date\\">November 16, 2026</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Owner\\">Records office platform team lead</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Approved by\\">Chief Technology Officer</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Next review\\">November 16, 2027</cf-key-value-list-row>\\n      </cf-key-value-list>\\n      <hr class=\\"cf-divider\\" />\\n      <ol class=\\"cf-ordered-list cf-ordered-list--spaced\\" start=\\"1\\">\\n        <li>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Purpose</h2>\\n          <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n            <li>\\n              This standard sets how every project is named, so that the\\n              department, the workload, and the environment are readable from\\n              the project ID.\\n            </li>\\n          </ol>\\n        </li>\\n        <li>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Scope</h2>\\n          <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n            <li>\\n              This standard covers every project created on or after November\\n              16, 2026.\\n            </li>\\n            <li>\\n              This standard does not cover projects in the legacy organization.\\n            </li>\\n            <li>\\n              In this standard:\\n              <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n                <li><strong>Must</strong> means the rule is required.</li>\\n                <li>\\n                  <strong>Should</strong> means the rule is expected, and a team\\n                  that does not follow it records the reason.\\n                </li>\\n                <li><strong>May</strong> means the choice is the team's.</li>\\n              </ol>\\n            </li>\\n          </ol>\\n        </li>\\n      </ol>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 1 of 3</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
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
  "name": "Second page of a policy",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page\\"\\n    aria-label=\\"Project naming standard, page 2 of 3\\"\\n  >\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">\\n          PLAT-STD-009 Project naming standard\\n        </p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Version 1.0</p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <ol class=\\"cf-ordered-list cf-ordered-list--spaced\\" start=\\"3\\">\\n        <li>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Definitions</h2>\\n          <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n            <li>\\n              <strong>Project ID</strong> is the unique name of a project, such\\n              as parks-portal-prod.\\n            </li>\\n            <li>\\n              <strong>Department code</strong> is the lowercase abbreviation of\\n              a department: parks, library, transit, or water.\\n            </li>\\n            <li>\\n              <strong>Workload name</strong> is the name of the service that the\\n              project runs, such as portal.\\n            </li>\\n            <li>\\n              <strong>Environment</strong> is the stage of the workload: dev,\\n              test, stage, or prod.\\n            </li>\\n          </ol>\\n        </li>\\n        <li>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">Requirements</h2>\\n          <ol class=\\"cf-ordered-list cf-ordered-list--nested\\">\\n            <li>\\n              Every project ID must have the form\\n              department-workload-environment.\\n            </li>\\n            <li>The department code must be the code defined in clause 3b.</li>\\n            <li>\\n              The workload name must use lowercase letters, digits, and hyphens,\\n              and must have at most 20 characters.\\n            </li>\\n            <li>The environment must be dev, test, stage, or prod.</li>\\n            <li>The project display name must equal the project ID.</li>\\n          </ol>\\n        </li>\\n      </ol>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Internal</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 2 of 3</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Z.parameters?.docs?.source}}}})))()}var ma=t({Sample1:()=>Q,Sample2:()=>ga,__namedExportsOrder:()=>_a,default:()=>ha}),ha,Q,ga,_a;function eo(){return(eo=e((()=>{n(),ha={render:r,title:`Examples/Documents/Recommendation`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"One action for the reader of a report: what to do, why, who does it, by when, and what it changes. It is a [`callout`](?path=/docs/components-callouts-callout--docs) of the type `brand` with the action as its title, the reason as text, and the facts in a [`key-value-list`](?path=/docs/components-content-key-value-list--docs). Several in a row are `plain` callouts in a list, so the page does not fill with boxes."}},confection:{guidance:``,components:{},events:[]}}},Q={name:`One recommendation at the end of a section`,args:{innerHTML:`<cf-callout
  variant="brand"
  icon="arrow-right"
  heading="Remove public access from the object storage bucket parks-portal-exports."
>
  <p class="cf-caption-text">Recommendation 1, do first</p>
  <p>
    The bucket holds 2,300 files and any internet user can read them. The
    finding is 21 days old, which is 14 days past the 7-day target for Critical
    findings.
  </p>
  <cf-key-value-list>
    <cf-key-value-list-row label="Owner">Parks department application team</cf-key-value-list-row>
    <cf-key-value-list-row label="Due">November 6, 2026</cf-key-value-list-row>
    <cf-key-value-list-row label="Effect">Closes 1 of 3 Critical findings</cf-key-value-list-row>
  </cf-key-value-list>
  <p class="cf-caption-text">Finding SEC-2026-1042, Section 4</p>
</cf-callout>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ga={name:`A list of recommendations`,args:{innerHTML:`<ol class="cf-stack" style="margin: 0; padding: 0; list-style: none">
  <li>
    <cf-callout
      variant="brand"
      plain
      heading="Restrict remote desktop access on the firewall rules of the project water-billing-prod to the office network ranges."
    >
      <p class="cf-caption-text">Recommendation 2, do first</p>
      <p>
        Any internet address can open a remote desktop session to 3 virtual
        machines. The finding is 5 days old and the 7-day target ends on
        November 2, 2026.
      </p>
      <cf-key-value-list>
        <cf-key-value-list-row label="Owner">Water utility application team</cf-key-value-list-row>
        <cf-key-value-list-row label="Due">November 2, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Effect">Closes 1 of 3 Critical findings</cf-key-value-list-row>
      </cf-key-value-list>
      <p class="cf-caption-text">Finding SEC-2026-1088, Section 4</p>
    </cf-callout>
  </li>
  <li>
    <cf-callout
      variant="brand"
      plain
      heading="Rotate the 6 service account keys older than 90 days in the project transit-trip-planner-prod."
    >
      <p class="cf-caption-text">Recommendation 3, do next</p>
      <p>
        The oldest key is 214 days old. Keys older than 90 days cause 6 of the
        14 High findings.
      </p>
      <cf-key-value-list>
        <cf-key-value-list-row label="Owner">Transit agency application team</cf-key-value-list-row>
        <cf-key-value-list-row label="Due">December 4, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Effect">Closes 6 High findings</cf-key-value-list-row>
      </cf-key-value-list>
      <p class="cf-caption-text">Finding SEC-2026-0931, Section 4</p>
    </cf-callout>
  </li>
</ol>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},_a=[`Sample1`,`Sample2`],Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  "name": "One recommendation at the end of a section",
  "args": {
    "innerHTML": "<cf-callout\\n  variant=\\"brand\\"\\n  icon=\\"arrow-right\\"\\n  heading=\\"Remove public access from the object storage bucket parks-portal-exports.\\"\\n>\\n  <p class=\\"cf-caption-text\\">Recommendation 1, do first</p>\\n  <p>\\n    The bucket holds 2,300 files and any internet user can read them. The\\n    finding is 21 days old, which is 14 days past the 7-day target for Critical\\n    findings.\\n  </p>\\n  <cf-key-value-list>\\n    <cf-key-value-list-row label=\\"Owner\\">Parks department application team</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Due\\">November 6, 2026</cf-key-value-list-row>\\n    <cf-key-value-list-row label=\\"Effect\\">Closes 1 of 3 Critical findings</cf-key-value-list-row>\\n  </cf-key-value-list>\\n  <p class=\\"cf-caption-text\\">Finding SEC-2026-1042, Section 4</p>\\n</cf-callout>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...Q.parameters?.docs?.source}}},ga.parameters={...ga.parameters,docs:{...ga.parameters?.docs,source:{originalSource:`{
  "name": "A list of recommendations",
  "args": {
    "innerHTML": "<ol class=\\"cf-stack\\" style=\\"margin: 0; padding: 0; list-style: none\\">\\n  <li>\\n    <cf-callout\\n      variant=\\"brand\\"\\n      plain\\n      heading=\\"Restrict remote desktop access on the firewall rules of the project water-billing-prod to the office network ranges.\\"\\n    >\\n      <p class=\\"cf-caption-text\\">Recommendation 2, do first</p>\\n      <p>\\n        Any internet address can open a remote desktop session to 3 virtual\\n        machines. The finding is 5 days old and the 7-day target ends on\\n        November 2, 2026.\\n      </p>\\n      <cf-key-value-list>\\n        <cf-key-value-list-row label=\\"Owner\\">Water utility application team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Due\\">November 2, 2026</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Effect\\">Closes 1 of 3 Critical findings</cf-key-value-list-row>\\n      </cf-key-value-list>\\n      <p class=\\"cf-caption-text\\">Finding SEC-2026-1088, Section 4</p>\\n    </cf-callout>\\n  </li>\\n  <li>\\n    <cf-callout\\n      variant=\\"brand\\"\\n      plain\\n      heading=\\"Rotate the 6 service account keys older than 90 days in the project transit-trip-planner-prod.\\"\\n    >\\n      <p class=\\"cf-caption-text\\">Recommendation 3, do next</p>\\n      <p>\\n        The oldest key is 214 days old. Keys older than 90 days cause 6 of the\\n        14 High findings.\\n      </p>\\n      <cf-key-value-list>\\n        <cf-key-value-list-row label=\\"Owner\\">Transit agency application team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Due\\">December 4, 2026</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Effect\\">Closes 6 High findings</cf-key-value-list-row>\\n      </cf-key-value-list>\\n      <p class=\\"cf-caption-text\\">Finding SEC-2026-0931, Section 4</p>\\n    </cf-callout>\\n  </li>\\n</ol>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ga.parameters?.docs?.source}}}})))()}var to=t({Sample1:()=>ro,Sample2:()=>io,__namedExportsOrder:()=>ao,default:()=>no}),no,ro,io,ao;function oo(){return(oo=e((()=>{n(),no={render:r,title:`Examples/Documents/Revision history table`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The approved versions of a document, the newest first, with a [`tag`](?path=/docs/components-status-tag--docs) on the current one. It is a [`heading`](?path=/docs/components-content-heading--docs) and a [`table`](?path=/docs/components-data-display-table--docs)."}},confection:{guidance:``,components:{},events:[]}}},ro={name:`Three versions`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Revision
    history</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <section class="cf-stack" aria-labelledby="rev-heading-a">
      <h2 class="cf-heading cf-heading--headline-md" id="rev-heading-a">
        Revision history
      </h2>
      <div
        class="cf-table__wrapper"
        tabindex="0"
        role="region"
        aria-labelledby="rev-heading-a"
      >
        <table class="cf-table cf-table--compact">
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              <th scope="col" class="cf-table__header-cell">Version</th>
              <th scope="col" class="cf-table__header-cell">Date</th>
              <th scope="col" class="cf-table__header-cell">Change</th>
              <th scope="col" class="cf-table__header-cell">Approved by</th>
            </tr>
          </thead>
          <tbody class="cf-table__body">
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.2
              </th>
              <td class="cf-table__cell" data-label="Date">
                Oct&nbsp;30,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                Added clause 4.6 on label values.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.1
              </th>
              <td class="cf-table__cell" data-label="Date">
                Aug&nbsp;14,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                Clarified the scope in clause 1.2 to include container services.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.0
              </th>
              <td class="cf-table__cell" data-label="Date">
                May&nbsp;7,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                First approved version.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Technology Officer
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end">Page
    5 of 24</span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},io={name:`Newest version marked current`,args:{innerHTML:`<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Revision
    history</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <section class="cf-stack" aria-labelledby="rev-heading-b">
      <h2 class="cf-heading cf-heading--headline-md" id="rev-heading-b">
        Revision history
      </h2>
      <div
        class="cf-table__wrapper"
        tabindex="0"
        role="region"
        aria-labelledby="rev-heading-b"
      >
        <table class="cf-table cf-table--compact">
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              <th scope="col" class="cf-table__header-cell">Version</th>
              <th scope="col" class="cf-table__header-cell">Date</th>
              <th scope="col" class="cf-table__header-cell">Change</th>
              <th scope="col" class="cf-table__header-cell">Approved by</th>
            </tr>
          </thead>
          <tbody class="cf-table__body">
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.2
                <cf-tag label="Current"></cf-tag>
              </th>
              <td class="cf-table__cell" data-label="Date">
                Oct&nbsp;30,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                Added clause 4.6 on label values.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.1
              </th>
              <td class="cf-table__cell" data-label="Date">
                Aug&nbsp;14,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                Clarified the scope in clause 1.2 to include container services.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.0
              </th>
              <td class="cf-table__cell" data-label="Date">
                May&nbsp;7,&nbsp;2026
              </td>
              <td class="cf-table__cell" data-label="Change">
                First approved version.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Technology Officer
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end">Page
    5 of 24</span>
  </footer>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ao=[`Sample1`,`Sample2`],ro.parameters={...ro.parameters,docs:{...ro.parameters?.docs,source:{originalSource:`{
  "name": "Three versions",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Revision\\n    history</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <section class=\\"cf-stack\\" aria-labelledby=\\"rev-heading-a\\">\\n      <h2 class=\\"cf-heading cf-heading--headline-md\\" id=\\"rev-heading-a\\">\\n        Revision history\\n      </h2>\\n      <div\\n        class=\\"cf-table__wrapper\\"\\n        tabindex=\\"0\\"\\n        role=\\"region\\"\\n        aria-labelledby=\\"rev-heading-a\\"\\n      >\\n        <table class=\\"cf-table cf-table--compact\\">\\n          <thead class=\\"cf-table__head\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Version</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Date</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Change</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Approved by</th>\\n            </tr>\\n          </thead>\\n          <tbody class=\\"cf-table__body\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.2\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                Oct&nbsp;30,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                Added clause 4.6 on label values.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Information Security Officer\\n              </td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.1\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                Aug&nbsp;14,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                Clarified the scope in clause 1.2 to include container services.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Information Security Officer\\n              </td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.0\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                May&nbsp;7,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                First approved version.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Technology Officer\\n              </td>\\n            </tr>\\n          </tbody>\\n        </table>\\n      </div>\\n    </section>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\">Page\\n    5 of 24</span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ro.parameters?.docs?.source}}},io.parameters={...io.parameters,docs:{...io.parameters?.docs,source:{originalSource:`{
  "name": "Newest version marked current",
  "args": {
    "innerHTML": "<div class=\\"cf-running-header-and-footer cf-running-header-and-footer--preview\\">\\n  <header class=\\"cf-running-header-and-footer__header\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Quarterly cost\\n    report</span><span class=\\"cf-running-header-and-footer__end\\">Revision\\n    history</span>\\n  </header>\\n  <div class=\\"cf-running-header-and-footer__body\\">\\n    <section class=\\"cf-stack\\" aria-labelledby=\\"rev-heading-b\\">\\n      <h2 class=\\"cf-heading cf-heading--headline-md\\" id=\\"rev-heading-b\\">\\n        Revision history\\n      </h2>\\n      <div\\n        class=\\"cf-table__wrapper\\"\\n        tabindex=\\"0\\"\\n        role=\\"region\\"\\n        aria-labelledby=\\"rev-heading-b\\"\\n      >\\n        <table class=\\"cf-table cf-table--compact\\">\\n          <thead class=\\"cf-table__head\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Version</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Date</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Change</th>\\n              <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Approved by</th>\\n            </tr>\\n          </thead>\\n          <tbody class=\\"cf-table__body\\">\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.2\\n                <cf-tag label=\\"Current\\"></cf-tag>\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                Oct&nbsp;30,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                Added clause 4.6 on label values.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Information Security Officer\\n              </td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.1\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                Aug&nbsp;14,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                Clarified the scope in clause 1.2 to include container services.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Information Security Officer\\n              </td>\\n            </tr>\\n            <tr class=\\"cf-table__row\\">\\n              <th\\n                scope=\\"row\\"\\n                class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                data-label=\\"Version\\"\\n              >\\n                1.0\\n              </th>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Date\\">\\n                May&nbsp;7,&nbsp;2026\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Change\\">\\n                First approved version.\\n              </td>\\n              <td class=\\"cf-table__cell\\" data-label=\\"Approved by\\">\\n                Chief Technology Officer\\n              </td>\\n            </tr>\\n          </tbody>\\n        </table>\\n      </div>\\n    </section>\\n  </div>\\n  <footer class=\\"cf-running-header-and-footer__footer\\">\\n    <span class=\\"cf-running-header-and-footer__start\\">Internal</span><span class=\\"cf-running-header-and-footer__end\\">Page\\n    5 of 24</span>\\n  </footer>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...io.parameters?.docs?.source}}}})))()}var so=t({Sample1:()=>lo,Sample2:()=>uo,Sample3:()=>fo,Sample4:()=>po,__namedExportsOrder:()=>mo,default:()=>co}),co,lo,uo,fo,po,mo;function ho(){return(ho=e((()=>{n(),co={render:r,title:`Examples/Emails/Emails`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"Whole emails as plain HTML, each made from one message by `renderEmail(layout, message)` of `confection/email`. Mail programs run no scripts and know no custom properties, so an email holds no components: `renderEmail` writes the colors and sizes of your brand as values, adds the line that an inbox shows beside the subject, and gives a text part too. The layouts are `alert-email`, `announcement-email`, `digest-email` and `single-column-email`."}},confection:{guidance:``,components:{},events:[]}}},lo={name:`Alert, with what happened and what to do`,args:{innerHTML:`<div
  role="article"
  aria-roledescription="email"
  aria-label="Records search was unavailable from 14:05 to 14:40 UTC"
  lang="en"
  style="background-color: var(--cf-color-background-surface-subtle)"
>
  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="width: 100%; background-color: var(--cf-color-background-surface-subtle)"
  >
    <tr>
      <td
        align="center"
        style="padding: var(--cf-space-300) var(--cf-space-200)"
      >
        <table
          role="presentation"
          width="600"
          align="center"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="width: 100%; max-width: 600px; margin: 0 auto"
        >
          <tr>
            <td style="background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)">
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
              >
                <tr>
                  <td
                    width="180"
                    height="56"
                    style="
                      width: 180px;
                      height: 56px;
                      vertical-align: middle;
                      background-color: var(--cf-color-background-brand);
                    "
                  ></td>
                  <td
                    align="right"
                    style="
                      vertical-align: middle;
                      text-align: right;
                      color: var(--cf-color-text-on-brand);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Example service
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface);
                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);
              ">
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%; margin: 0 0 var(--cf-space-300)"
              >
                <tr>
                  <td style="
                      background-color: var(--cf-color-status-success-background);
                      border-left: var(--cf-border-width-heavy) solid var(--cf-color-status-success-icon);
                      padding: var(--cf-space-150) var(--cf-space-200);
                      color: var(--cf-color-status-success-text);
                      font-family: var(--cf-type-title-md-font-family);
                      font-size: var(--cf-type-title-md-font-size);
                      font-weight: var(--cf-type-title-md-font-weight);
                      line-height: var(--cf-type-title-md-line-height);
                    ">
                    Resolved, November 9, 2026, 14:40 UTC
                  </td>
                </tr>
              </table>
              <h1 style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-headline-sm-font-family);
                  font-size: var(--cf-type-headline-sm-font-size);
                  font-weight: var(--cf-type-headline-sm-font-weight);
                  line-height: var(--cf-type-headline-sm-line-height);
                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);
                ">
                Records search was unavailable for 35 minutes
              </h1>
              <p style="
                  margin: 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-lg-font-family);
                  font-size: var(--cf-type-body-lg-font-size);
                  font-weight: var(--cf-type-body-lg-font-weight);
                  line-height: var(--cf-type-body-lg-line-height);
                ">
                Between 14:05 and 14:40 UTC nobody could sign in to the search.
                No data was lost.
              </p>
              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  width: 100%;
                  margin: 0 0 var(--cf-space-200);
                  background-color: var(--cf-color-background-surface-subtle);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                "
              >
                <tr>
                  <th
                    scope="row"
                    align="left"
                    valign="top"
                    width="160"
                    style="
                      width: 160px;
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      text-align: left;
                      vertical-align: top;
                      color: var(--cf-color-text-secondary);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Start
                  </th>
                  <td
                    valign="top"
                    style="
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      vertical-align: top;
                      color: var(--cf-color-text-primary);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      font-weight: var(--cf-type-body-md-font-weight);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    14:05 UTC
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    align="left"
                    valign="top"
                    width="160"
                    style="
                      width: 160px;
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      text-align: left;
                      vertical-align: top;
                      color: var(--cf-color-text-secondary);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    End
                  </th>
                  <td
                    valign="top"
                    style="
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      vertical-align: top;
                      color: var(--cf-color-text-primary);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      font-weight: var(--cf-type-body-md-font-weight);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    14:40 UTC
                  </td>
                </tr>
              </table>
              <h2 style="
                  margin: var(--cf-space-300) 0 var(--cf-space-100);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-title-sm-font-family);
                  font-size: var(--cf-type-title-sm-font-size);
                  font-weight: var(--cf-type-title-sm-font-weight);
                  line-height: var(--cf-type-title-sm-line-height);
                ">
                What we are doing
              </h2>
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-type-body-md-font-weight);
                  line-height: var(--cf-type-body-md-line-height);
                ">
                We took back the change that blocked the sign-in. A test now
                covers it.
              </p>
              <h2 style="
                  margin: var(--cf-space-300) 0 var(--cf-space-100);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-title-sm-font-family);
                  font-size: var(--cf-type-title-sm-font-size);
                  font-weight: var(--cf-type-title-sm-font-weight);
                  line-height: var(--cf-type-title-sm-line-height);
                ">
                What you need to do
              </h2>
              <ol style="
                  margin: 0 0 var(--cf-space-200);
                  padding: 0 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  line-height: var(--cf-type-body-md-line-height);
                ">
                <li style="margin: 0 0 var(--cf-space-050); padding: 0">
                  Sign in again.
                </li>
                <li style="margin: 0 0 var(--cf-space-050); padding: 0">
                  Repeat a search that failed.
                </li>
              </ol>
              <p style="
                  margin: var(--cf-space-100) 0 0;
                  color: var(--cf-color-text-secondary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                ">
                Questions: write to <a
                                  href="mailto:platform@example.com"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >platform@example.com</a                 >.
                For an urgent question, call 303-555-0142.
              </p>
            </td>
          </tr>
          <tr>
            <td
              height="32"
              style="height: 32px; font-size: 0; line-height: 0; background-color: var(--cf-color-background-surface)"
            >
              &nbsp;
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface-subtle);
                padding: var(--cf-space-300) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              ">
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                ">
                You received this alert because you are a contact of the search
                service.
              </p>
              <p
                data-tight
                style="margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)"
              >
                Example service
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">
                100 Example Street, Exampleville, EX 00000
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">
                <a                   href="https://example.com/message"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >View in browser</a
                                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                                ><a
                                  href="https://example.com/privacy"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >Privacy policy</a                 >
              </p>
              <p style="
                  margin: 0;
                  padding-top: var(--cf-space-200);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                ">
                This message is for the person it is addressed to. If you
                received it by mistake, tell the sender and delete it.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},uo={name:`Announcement, with a button and a way to unsubscribe`,args:{innerHTML:`<div
  role="article"
  aria-roledescription="email"
  aria-label="The project portal opens on November 16"
  lang="en"
  style="background-color: var(--cf-color-background-surface-subtle)"
>
  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="width: 100%; background-color: var(--cf-color-background-surface-subtle)"
  >
    <tr>
      <td
        align="center"
        style="padding: var(--cf-space-300) var(--cf-space-200)"
      >
        <table
          role="presentation"
          width="600"
          align="center"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="width: 100%; max-width: 600px; margin: 0 auto"
        >
          <tr>
            <td style="background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)">
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
              >
                <tr>
                  <td
                    width="180"
                    height="56"
                    style="
                      width: 180px;
                      height: 56px;
                      vertical-align: middle;
                      background-color: var(--cf-color-background-brand);
                    "
                  ></td>
                  <td
                    align="right"
                    style="
                      vertical-align: middle;
                      text-align: right;
                      color: var(--cf-color-text-on-brand);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Example service
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface);
                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);
              ">
              <p style="
                  margin: 0 0 var(--cf-space-100);
                  color: var(--cf-color-text-brand);
                  font-family: var(--cf-type-eyebrow-font-family);
                  font-size: var(--cf-type-eyebrow-font-size);
                  font-weight: var(--cf-type-eyebrow-font-weight);
                  line-height: var(--cf-type-eyebrow-line-height);
                  letter-spacing: var(--cf-type-eyebrow-letter-spacing);
                  text-transform: var(--cf-type-eyebrow-text-transform);
                ">
                New service
              </p>
              <h1 style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-headline-sm-font-family);
                  font-size: var(--cf-type-headline-sm-font-size);
                  font-weight: var(--cf-type-headline-sm-font-weight);
                  line-height: var(--cf-type-headline-sm-line-height);
                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);
                ">
                The project portal opens on November 16
              </h1>
              <p style="
                  margin: 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-lg-font-family);
                  font-size: var(--cf-type-body-lg-font-size);
                  font-weight: var(--cf-type-body-lg-font-weight);
                  line-height: var(--cf-type-body-lg-line-height);
                ">
                Request projects, follow approvals and see the cost of each
                month in one place.
              </p>
              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="
                  width: 100%;
                  margin: 0 0 var(--cf-space-200);
                  background-color: var(--cf-color-background-surface-subtle);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                "
              >
                <tr>
                  <th
                    scope="row"
                    align="left"
                    valign="top"
                    width="160"
                    style="
                      width: 160px;
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      text-align: left;
                      vertical-align: top;
                      color: var(--cf-color-text-secondary);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Opens
                  </th>
                  <td
                    valign="top"
                    style="
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      vertical-align: top;
                      color: var(--cf-color-text-primary);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      font-weight: var(--cf-type-body-md-font-weight);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    November 16, 2026
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    align="left"
                    valign="top"
                    width="160"
                    style="
                      width: 160px;
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      text-align: left;
                      vertical-align: top;
                      color: var(--cf-color-text-secondary);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    For
                  </th>
                  <td
                    valign="top"
                    style="
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                      vertical-align: top;
                      color: var(--cf-color-text-primary);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      font-weight: var(--cf-type-body-md-font-weight);
                      line-height: var(--cf-type-body-md-line-height);
                    "
                  >
                    All departments
                  </td>
                </tr>
              </table>
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-type-body-md-font-weight);
                  line-height: var(--cf-type-body-md-line-height);
                ">
                The portal takes the place of requests by email.
              </p>
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-type-body-md-font-weight);
                  line-height: var(--cf-type-body-md-line-height);
                ">
                Each department names 2 administrators, who add the owners of
                its projects.
              </p>
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
              >
                <tr>
                  <td style="padding: var(--cf-space-100) 0 var(--cf-space-300)">
                    <table
                      role="presentation"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                      style="margin: 0"
                    >
                      <tr>
                        <td style="
                            background-color: var(--cf-color-action-primary-background);
                            border-radius: var(--cf-radius-action);
                            mso-padding-alt: var(--cf-space-150) var(--cf-space-300);
                          ">
                          <a
                            data-button
                            href="https://example.com/portal"
                            style="
                              display: inline-block;
                              padding: var(--cf-space-150) var(--cf-space-300);
                              min-height: 44px;
                              box-sizing: border-box;
                              color: var(--cf-color-action-primary-text);
                              background-color: var(--cf-color-action-primary-background);
                              border-radius: var(--cf-radius-action);
                              font-family: var(--cf-type-label-lg-font-family);
                              font-size: var(--cf-type-label-lg-font-size);
                              font-weight: var(--cf-type-label-lg-font-weight);
                              line-height: var(--cf-type-label-lg-line-height);
                              text-decoration: none;
                            "
                          >
                            Name your administrators
                          </a
                          >
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              <p style="
                  margin: var(--cf-space-100) 0 0;
                  color: var(--cf-color-text-secondary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                ">
                Questions: write to <a
                                  href="mailto:platform@example.com"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >platform@example.com</a                 >,
                weekdays from 8:00 to 17:00.
              </p>
            </td>
          </tr>
          <tr>
            <td
              height="32"
              style="height: 32px; font-size: 0; line-height: 0; background-color: var(--cf-color-background-surface)"
            >
              &nbsp;
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface-subtle);
                padding: var(--cf-space-300) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              ">
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                ">
                You received this email because you own a project.
              </p>
              <p
                data-tight
                style="margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)"
              >
                Example service
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">
                100 Example Street, Exampleville, EX 00000
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">
                <a                   href="https://example.com/message"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >View in browser</a
                                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                                ><a
                                  href="https://example.com/privacy"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >Privacy policy</a                 >
              </p>
              <p style="
                  margin: 0;
                  padding-top: var(--cf-space-200);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                ">
                This message is for the person it is addressed to. If you
                received it by mistake, tell the sender and delete it.
              </p>
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface-subtle);
                border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                padding: var(--cf-space-200) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              ">
              <p style="margin: 0">
                You are on the list for platform updates. <a
                                  href="https://example.com/unsubscribe"
                                  style="
                                    color: var(--cf-color-text-link);
                                    font-weight: var(--cf-font-weight-semibold);
                                    text-decoration: underline;
                                  "                   >Unsubscribe</a
                                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                                ><a
                                  href="https://example.com/preferences"
                                  style="
                                    color: var(--cf-color-text-link);
                                    font-weight: var(--cf-font-weight-semibold);
                                    text-decoration: underline;
                                  "                   >Manage preferences</a
                                >
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},fo={name:`Digest of a week`,args:{innerHTML:`<div
  role="article"
  aria-roledescription="email"
  aria-label="Platform weekly, November 9, 2026"
  lang="en"
  style="background-color: var(--cf-color-background-surface-subtle)"
>
  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="width: 100%; background-color: var(--cf-color-background-surface-subtle)"
  >
    <tr>
      <td
        align="center"
        style="padding: var(--cf-space-300) var(--cf-space-200)"
      >
        <table
          role="presentation"
          width="600"
          align="center"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="width: 100%; max-width: 600px; margin: 0 auto"
        >
          <tr>
            <td style="background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)">
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
              >
                <tr>
                  <td
                    width="180"
                    height="56"
                    style="
                      width: 180px;
                      height: 56px;
                      vertical-align: middle;
                      background-color: var(--cf-color-background-brand);
                    "
                  ></td>
                  <td
                    align="right"
                    style="
                      vertical-align: middle;
                      text-align: right;
                      color: var(--cf-color-text-on-brand);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Example service
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface);
                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);
              ">
              <h1 style="
                  margin: 0 0 var(--cf-space-050);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-headline-sm-font-family);
                  font-size: var(--cf-type-headline-sm-font-size);
                  font-weight: var(--cf-type-headline-sm-font-weight);
                  line-height: var(--cf-type-headline-sm-line-height);
                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);
                ">
                Platform weekly
              </h1>
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-brand);
                  font-family: var(--cf-type-eyebrow-font-family);
                  font-size: var(--cf-type-eyebrow-font-size);
                  font-weight: var(--cf-type-eyebrow-font-weight);
                  line-height: var(--cf-type-eyebrow-line-height);
                  letter-spacing: var(--cf-type-eyebrow-letter-spacing);
                  text-transform: var(--cf-type-eyebrow-text-transform);
                ">
                November 9, 2026
              </p>
              <p style="
                  margin: 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-lg-font-family);
                  font-size: var(--cf-type-body-lg-font-size);
                  font-weight: var(--cf-type-body-lg-font-weight);
                  line-height: var(--cf-type-body-lg-line-height);
                ">
                Two changes this week, and one decision.
              </p>
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%; margin: 0 0 var(--cf-space-200)"
              >
                <tr>
                  <td style="
                      background-color: var(--cf-color-status-warning-background);
                      border-left: var(--cf-border-width-heavy) solid var(--cf-color-status-warning-icon);
                      padding: var(--cf-space-200);
                      color: var(--cf-color-status-warning-text);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      line-height: var(--cf-type-body-md-line-height);
                    ">
                    <p style="
                        margin: 0 0 var(--cf-space-050);
                        color: var(--cf-color-status-warning-text);
                        font-family: var(--cf-type-title-sm-font-family);
                        font-size: var(--cf-type-title-sm-font-size);
                        font-weight: var(--cf-type-title-sm-font-weight);
                        line-height: var(--cf-type-title-sm-line-height);
                      ">
                      Decision by November 20
                    </p>
                    <p style="margin: 0; color: var(--cf-color-status-warning-text)">
                      Approve or decline the discount for virtual machines.
                    </p>
                  </td>
                </tr>
              </table>
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%; margin: 0 0 var(--cf-space-200)"
              >
                <tr>
                  <td
                    width="33%"
                    valign="top"
                    style="
                      width: 33%;
                      background-color: var(--cf-color-background-surface-subtle);
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-left: var(--cf-border-width-thick) solid var(--cf-color-background-surface);
                    "
                  >
                    <p style="
                        margin: 0;
                        color: var(--cf-color-text-secondary);
                        font-family: var(--cf-type-label-md-font-family);
                        font-size: var(--cf-type-label-md-font-size);
                        font-weight: var(--cf-type-label-md-font-weight);
                        line-height: var(--cf-type-label-md-line-height);
                      ">
                      Projects
                    </p>
                    <p style="
                        margin: var(--cf-space-050) 0 0;
                        color: var(--cf-color-text-primary);
                        font-family: var(--cf-type-headline-sm-font-family);
                        font-size: var(--cf-type-metric-md-font-size);
                        font-weight: var(--cf-type-metric-md-font-weight);
                        line-height: var(--cf-type-metric-md-line-height);
                        letter-spacing: var(--cf-type-metric-md-letter-spacing);
                      ">
                      212
                    </p>
                  </td>
                  <td
                    width="33%"
                    valign="top"
                    style="
                      width: 33%;
                      background-color: var(--cf-color-background-surface-subtle);
                      padding: var(--cf-space-150) var(--cf-space-200);
                      border-left: var(--cf-border-width-thick) solid var(--cf-color-background-surface);
                    "
                  >
                    <p style="
                        margin: 0;
                        color: var(--cf-color-text-secondary);
                        font-family: var(--cf-type-label-md-font-family);
                        font-size: var(--cf-type-label-md-font-size);
                        font-weight: var(--cf-type-label-md-font-weight);
                        line-height: var(--cf-type-label-md-line-height);
                      ">
                      Critical findings
                    </p>
                    <p style="
                        margin: var(--cf-space-050) 0 0;
                        color: var(--cf-color-text-primary);
                        font-family: var(--cf-type-headline-sm-font-family);
                        font-size: var(--cf-type-metric-md-font-size);
                        font-weight: var(--cf-type-metric-md-font-weight);
                        line-height: var(--cf-type-metric-md-line-height);
                        letter-spacing: var(--cf-type-metric-md-letter-spacing);
                      ">
                      3
                    </p>
                  </td>
                </tr>
              </table>
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%"
              >
                <tr>
                  <td style="
                      padding: var(--cf-space-300) 0;
                      border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                    ">
                    <p style="
                        margin: 0 0 var(--cf-space-050);
                        color: var(--cf-color-text-brand);
                        font-family: var(--cf-type-eyebrow-font-family);
                        font-size: var(--cf-type-eyebrow-font-size);
                        font-weight: var(--cf-type-eyebrow-font-weight);
                        line-height: var(--cf-type-eyebrow-line-height);
                        letter-spacing: var(--cf-type-eyebrow-letter-spacing);
                        text-transform: var(--cf-type-eyebrow-text-transform);
                      ">
                      Security
                    </p>
                    <p style="
                        margin: 0 0 var(--cf-space-100);
                        font-family: var(--cf-type-title-md-font-family);
                        font-size: var(--cf-type-title-md-font-size);
                        font-weight: var(--cf-type-title-md-font-weight);
                        line-height: var(--cf-type-title-md-line-height);
                      ">
                      <a
                        href="https://example.com/findings"
                        style="color: var(--cf-color-text-link); text-decoration: underline"
                      >
                        Critical findings fell from 5 to 3
                      </a
                      >
                    </p>
                    <p style="
                        margin: 0 0 var(--cf-space-100);
                        color: var(--cf-color-text-primary);
                        font-family: var(--cf-type-body-md-font-family);
                        font-size: var(--cf-type-body-md-font-size);
                        font-weight: var(--cf-type-body-md-font-weight);
                        line-height: var(--cf-type-body-md-line-height);
                      ">
                      One of them is past its target of 7 days.
                    </p>
                    <p style="
                        margin: 0;
                        color: var(--cf-color-text-secondary);
                        font-family: var(--cf-type-caption-font-family);
                        font-size: var(--cf-type-caption-font-size);
                        font-weight: var(--cf-type-caption-font-weight);
                        line-height: var(--cf-type-caption-line-height);
                      ">
                      November 6
                    </p>
                  </td>
                </tr>
              </table>
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%"
              >
                <tr>
                  <td style="
                      padding: var(--cf-space-300) 0;
                      border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                    ">
                    <p style="
                        margin: 0 0 var(--cf-space-050);
                        color: var(--cf-color-text-brand);
                        font-family: var(--cf-type-eyebrow-font-family);
                        font-size: var(--cf-type-eyebrow-font-size);
                        font-weight: var(--cf-type-eyebrow-font-weight);
                        line-height: var(--cf-type-eyebrow-line-height);
                        letter-spacing: var(--cf-type-eyebrow-letter-spacing);
                        text-transform: var(--cf-type-eyebrow-text-transform);
                      ">
                      Cost
                    </p>
                    <p style="
                        margin: 0 0 var(--cf-space-100);
                        font-family: var(--cf-type-title-md-font-family);
                        font-size: var(--cf-type-title-md-font-size);
                        font-weight: var(--cf-type-title-md-font-weight);
                        line-height: var(--cf-type-title-md-line-height);
                      ">
                      <a
                        href="https://example.com/cost"
                        style="color: var(--cf-color-text-link); text-decoration: underline"
                      >
                        Spend rose 8.0 percent in the third quarter
                      </a
                      >
                    </p>
                    <p style="
                        margin: 0 0 var(--cf-space-100);
                        color: var(--cf-color-text-primary);
                        font-family: var(--cf-type-body-md-font-family);
                        font-size: var(--cf-type-body-md-font-size);
                        font-weight: var(--cf-type-body-md-font-weight);
                        line-height: var(--cf-type-body-md-line-height);
                      ">
                      It is $34,600 under the approved budget.
                    </p>
                    <p style="
                        margin: 0;
                        color: var(--cf-color-text-secondary);
                        font-family: var(--cf-type-caption-font-family);
                        font-size: var(--cf-type-caption-font-size);
                        font-weight: var(--cf-type-caption-font-weight);
                        line-height: var(--cf-type-caption-line-height);
                      ">
                      November 4
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface-subtle);
                padding: var(--cf-space-300) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              ">
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                ">
                You received this email because you subscribed to the weekly
                digest.
              </p>
              <p
                data-tight
                style="margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)"
              >
                Example service
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">
                100 Example Street, Exampleville, EX 00000
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">
                <a                   href="https://example.com/message"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >View in browser</a
                                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                                ><a
                                  href="https://example.com/privacy"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >Privacy policy</a                 >
              </p>
              <p style="
                  margin: 0;
                  padding-top: var(--cf-space-200);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                ">
                This message is for the person it is addressed to. If you
                received it by mistake, tell the sender and delete it.
              </p>
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface-subtle);
                border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                padding: var(--cf-space-200) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              ">
              <p style="margin: 0">
                You are on the list for platform updates. <a
                                  href="https://example.com/unsubscribe"
                                  style="
                                    color: var(--cf-color-text-link);
                                    font-weight: var(--cf-font-weight-semibold);
                                    text-decoration: underline;
                                  "                   >Unsubscribe</a
                                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                                ><a
                                  href="https://example.com/preferences"
                                  style="
                                    color: var(--cf-color-text-link);
                                    font-weight: var(--cf-font-weight-semibold);
                                    text-decoration: underline;
                                  "                   >Manage preferences</a
                                >
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},po={name:`Message in one column`,args:{innerHTML:`<div
  role="article"
  aria-roledescription="email"
  aria-label="Your project parks-portal-prod is ready"
  lang="en"
  style="background-color: var(--cf-color-background-surface-subtle)"
>
  <table
    role="presentation"
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="width: 100%; background-color: var(--cf-color-background-surface-subtle)"
  >
    <tr>
      <td
        align="center"
        style="padding: var(--cf-space-300) var(--cf-space-200)"
      >
        <table
          role="presentation"
          width="600"
          align="center"
          cellpadding="0"
          cellspacing="0"
          border="0"
          style="width: 100%; max-width: 600px; margin: 0 auto"
        >
          <tr>
            <td style="background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)">
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
              >
                <tr>
                  <td
                    width="180"
                    height="56"
                    style="
                      width: 180px;
                      height: 56px;
                      vertical-align: middle;
                      background-color: var(--cf-color-background-brand);
                    "
                  ></td>
                  <td
                    align="right"
                    style="
                      vertical-align: middle;
                      text-align: right;
                      color: var(--cf-color-text-on-brand);
                      font-family: var(--cf-type-label-md-font-family);
                      font-size: var(--cf-type-label-md-font-size);
                      font-weight: var(--cf-type-label-md-font-weight);
                      line-height: var(--cf-type-label-md-line-height);
                    "
                  >
                    Example service
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface);
                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);
              ">
              <h1 style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-headline-sm-font-family);
                  font-size: var(--cf-type-headline-sm-font-size);
                  font-weight: var(--cf-type-headline-sm-font-weight);
                  line-height: var(--cf-type-headline-sm-line-height);
                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);
                ">
                Your project is ready
              </h1>
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-lg-font-family);
                  font-size: var(--cf-type-body-lg-font-size);
                  font-weight: var(--cf-type-body-lg-font-weight);
                  line-height: var(--cf-type-body-lg-line-height);
                ">
                The project parks-portal-prod was made on November 2, 2026.
              </p>
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-type-body-md-font-weight);
                  line-height: var(--cf-type-body-md-line-height);
                ">
                Sign in with your office account to add the people who work on
                it.
              </p>
              <ul style="
                  margin: 0 0 var(--cf-space-200);
                  padding: 0 0 0 var(--cf-space-300);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  line-height: var(--cf-type-body-md-line-height);
                ">
                <li style="margin: 0 0 var(--cf-space-050); padding: 0">
                  The budget is $4,000 a month.
                </li>
                <li style="margin: 0 0 var(--cf-space-050); padding: 0">
                  The first cost report comes on December 1.
                </li>
              </ul>
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                style="width: 100%; margin: 0 0 var(--cf-space-200)"
              >
                <tr>
                  <td style="
                      background-color: var(--cf-color-status-info-background);
                      border-left: var(--cf-border-width-heavy) solid var(--cf-color-status-info-icon);
                      padding: var(--cf-space-200);
                      color: var(--cf-color-status-info-text);
                      font-family: var(--cf-type-body-md-font-family);
                      font-size: var(--cf-type-body-md-font-size);
                      line-height: var(--cf-type-body-md-line-height);
                    ">
                    <p style="
                        margin: 0 0 var(--cf-space-050);
                        color: var(--cf-color-status-info-text);
                        font-family: var(--cf-type-title-sm-font-family);
                        font-size: var(--cf-type-title-sm-font-size);
                        font-weight: var(--cf-type-title-sm-font-weight);
                        line-height: var(--cf-type-title-sm-line-height);
                      ">
                      Backups
                    </p>
                    <p style="margin: 0; color: var(--cf-color-status-info-text)">
                      A backup is made each night and kept for 30 days.
                    </p>
                  </td>
                </tr>
              </table>
              <table
                role="presentation"
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
              >
                <tr>
                  <td style="padding: var(--cf-space-100) 0 var(--cf-space-300)">
                    <table
                      role="presentation"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                      style="margin: 0"
                    >
                      <tr>
                        <td style="
                            background-color: var(--cf-color-action-primary-background);
                            border-radius: var(--cf-radius-action);
                            mso-padding-alt: var(--cf-space-150) var(--cf-space-300);
                          ">
                          <a
                            data-button
                            href="https://example.com/projects/parks-portal-prod"
                            style="
                              display: inline-block;
                              padding: var(--cf-space-150) var(--cf-space-300);
                              min-height: 44px;
                              box-sizing: border-box;
                              color: var(--cf-color-action-primary-text);
                              background-color: var(--cf-color-action-primary-background);
                              border-radius: var(--cf-radius-action);
                              font-family: var(--cf-type-label-lg-font-family);
                              font-size: var(--cf-type-label-lg-font-size);
                              font-weight: var(--cf-type-label-lg-font-weight);
                              line-height: var(--cf-type-label-lg-line-height);
                              text-decoration: none;
                            "
                          >
                            Open the project
                          </a
                          >
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              <p style="
                  margin: var(--cf-space-100) 0 0;
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-md-font-family);
                  font-size: var(--cf-type-body-md-font-size);
                  font-weight: var(--cf-font-weight-semibold);
                  line-height: var(--cf-type-body-md-line-height);
                ">
                The platform team
              </p>
              <p style="
                  margin: 0;
                  color: var(--cf-color-text-secondary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                ">
                Questions: write to <a
                                  href="mailto:platform@example.com"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >platform@example.com</a                 >
              </p>
            </td>
          </tr>
          <tr>
            <td
              height="32"
              style="height: 32px; font-size: 0; line-height: 0; background-color: var(--cf-color-background-surface)"
            >
              &nbsp;
            </td>
          </tr>
          <tr>
            <td style="
                background-color: var(--cf-color-background-surface-subtle);
                padding: var(--cf-space-300) var(--cf-space-400);
                color: var(--cf-color-text-secondary);
                font-family: var(--cf-type-caption-font-family);
                font-size: var(--cf-type-caption-font-size);
                font-weight: var(--cf-type-caption-font-weight);
                line-height: var(--cf-type-caption-line-height);
              ">
              <p style="
                  margin: 0 0 var(--cf-space-200);
                  color: var(--cf-color-text-primary);
                  font-family: var(--cf-type-body-sm-font-family);
                  font-size: var(--cf-type-body-sm-font-size);
                  line-height: var(--cf-type-body-sm-line-height);
                ">
                You received this email because you asked for the project.
              </p>
              <p
                data-tight
                style="margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)"
              >
                Example service
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">
                100 Example Street, Exampleville, EX 00000
              </p>
              <p style="margin: 0 0 var(--cf-space-200)">
                <a                   href="https://example.com/message"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >View in browser</a
                                ><span style="padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)">|</span
                                ><a
                                  href="https://example.com/privacy"
                                  style="color: var(--cf-color-text-link); text-decoration: underline"
                                  >Privacy policy</a                 >
              </p>
              <p style="
                  margin: 0;
                  padding-top: var(--cf-space-200);
                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);
                ">
                This message is for the person it is addressed to. If you
                received it by mistake, tell the sender and delete it.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},mo=[`Sample1`,`Sample2`,`Sample3`,`Sample4`],lo.parameters={...lo.parameters,docs:{...lo.parameters?.docs,source:{originalSource:`{
  "name": "Alert, with what happened and what to do",
  "args": {
    "innerHTML": "<div\\n  role=\\"article\\"\\n  aria-roledescription=\\"email\\"\\n  aria-label=\\"Records search was unavailable from 14:05 to 14:40 UTC\\"\\n  lang=\\"en\\"\\n  style=\\"background-color: var(--cf-color-background-surface-subtle)\\"\\n>\\n  <table\\n    role=\\"presentation\\"\\n    width=\\"100%\\"\\n    cellpadding=\\"0\\"\\n    cellspacing=\\"0\\"\\n    border=\\"0\\"\\n    style=\\"width: 100%; background-color: var(--cf-color-background-surface-subtle)\\"\\n  >\\n    <tr>\\n      <td\\n        align=\\"center\\"\\n        style=\\"padding: var(--cf-space-300) var(--cf-space-200)\\"\\n      >\\n        <table\\n          role=\\"presentation\\"\\n          width=\\"600\\"\\n          align=\\"center\\"\\n          cellpadding=\\"0\\"\\n          cellspacing=\\"0\\"\\n          border=\\"0\\"\\n          style=\\"width: 100%; max-width: 600px; margin: 0 auto\\"\\n        >\\n          <tr>\\n            <td style=\\"background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)\\">\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n              >\\n                <tr>\\n                  <td\\n                    width=\\"180\\"\\n                    height=\\"56\\"\\n                    style=\\"\\n                      width: 180px;\\n                      height: 56px;\\n                      vertical-align: middle;\\n                      background-color: var(--cf-color-background-brand);\\n                    \\"\\n                  ></td>\\n                  <td\\n                    align=\\"right\\"\\n                    style=\\"\\n                      vertical-align: middle;\\n                      text-align: right;\\n                      color: var(--cf-color-text-on-brand);\\n                      font-family: var(--cf-type-label-md-font-family);\\n                      font-size: var(--cf-type-label-md-font-size);\\n                      font-weight: var(--cf-type-label-md-font-weight);\\n                      line-height: var(--cf-type-label-md-line-height);\\n                    \\"\\n                  >\\n                    Example service\\n                  </td>\\n                </tr>\\n              </table>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface);\\n                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);\\n              \\">\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n                style=\\"width: 100%; margin: 0 0 var(--cf-space-300)\\"\\n              >\\n                <tr>\\n                  <td style=\\"\\n                      background-color: var(--cf-color-status-success-background);\\n                      border-left: var(--cf-border-width-heavy) solid var(--cf-color-status-success-icon);\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      color: var(--cf-color-status-success-text);\\n                      font-family: var(--cf-type-title-md-font-family);\\n                      font-size: var(--cf-type-title-md-font-size);\\n                      font-weight: var(--cf-type-title-md-font-weight);\\n                      line-height: var(--cf-type-title-md-line-height);\\n                    \\">\\n                    Resolved, November 9, 2026, 14:40 UTC\\n                  </td>\\n                </tr>\\n              </table>\\n              <h1 style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-headline-sm-font-family);\\n                  font-size: var(--cf-type-headline-sm-font-size);\\n                  font-weight: var(--cf-type-headline-sm-font-weight);\\n                  line-height: var(--cf-type-headline-sm-line-height);\\n                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);\\n                \\">\\n                Records search was unavailable for 35 minutes\\n              </h1>\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-300);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-lg-font-family);\\n                  font-size: var(--cf-type-body-lg-font-size);\\n                  font-weight: var(--cf-type-body-lg-font-weight);\\n                  line-height: var(--cf-type-body-lg-line-height);\\n                \\">\\n                Between 14:05 and 14:40 UTC nobody could sign in to the search.\\n                No data was lost.\\n              </p>\\n              <table\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n                style=\\"\\n                  width: 100%;\\n                  margin: 0 0 var(--cf-space-200);\\n                  background-color: var(--cf-color-background-surface-subtle);\\n                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                \\"\\n              >\\n                <tr>\\n                  <th\\n                    scope=\\"row\\"\\n                    align=\\"left\\"\\n                    valign=\\"top\\"\\n                    width=\\"160\\"\\n                    style=\\"\\n                      width: 160px;\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                      text-align: left;\\n                      vertical-align: top;\\n                      color: var(--cf-color-text-secondary);\\n                      font-family: var(--cf-type-label-md-font-family);\\n                      font-size: var(--cf-type-label-md-font-size);\\n                      font-weight: var(--cf-type-label-md-font-weight);\\n                      line-height: var(--cf-type-label-md-line-height);\\n                    \\"\\n                  >\\n                    Start\\n                  </th>\\n                  <td\\n                    valign=\\"top\\"\\n                    style=\\"\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                      vertical-align: top;\\n                      color: var(--cf-color-text-primary);\\n                      font-family: var(--cf-type-body-md-font-family);\\n                      font-size: var(--cf-type-body-md-font-size);\\n                      font-weight: var(--cf-type-body-md-font-weight);\\n                      line-height: var(--cf-type-body-md-line-height);\\n                    \\"\\n                  >\\n                    14:05 UTC\\n                  </td>\\n                </tr>\\n                <tr>\\n                  <th\\n                    scope=\\"row\\"\\n                    align=\\"left\\"\\n                    valign=\\"top\\"\\n                    width=\\"160\\"\\n                    style=\\"\\n                      width: 160px;\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                      text-align: left;\\n                      vertical-align: top;\\n                      color: var(--cf-color-text-secondary);\\n                      font-family: var(--cf-type-label-md-font-family);\\n                      font-size: var(--cf-type-label-md-font-size);\\n                      font-weight: var(--cf-type-label-md-font-weight);\\n                      line-height: var(--cf-type-label-md-line-height);\\n                    \\"\\n                  >\\n                    End\\n                  </th>\\n                  <td\\n                    valign=\\"top\\"\\n                    style=\\"\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                      vertical-align: top;\\n                      color: var(--cf-color-text-primary);\\n                      font-family: var(--cf-type-body-md-font-family);\\n                      font-size: var(--cf-type-body-md-font-size);\\n                      font-weight: var(--cf-type-body-md-font-weight);\\n                      line-height: var(--cf-type-body-md-line-height);\\n                    \\"\\n                  >\\n                    14:40 UTC\\n                  </td>\\n                </tr>\\n              </table>\\n              <h2 style=\\"\\n                  margin: var(--cf-space-300) 0 var(--cf-space-100);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-title-sm-font-family);\\n                  font-size: var(--cf-type-title-sm-font-size);\\n                  font-weight: var(--cf-type-title-sm-font-weight);\\n                  line-height: var(--cf-type-title-sm-line-height);\\n                \\">\\n                What we are doing\\n              </h2>\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-md-font-family);\\n                  font-size: var(--cf-type-body-md-font-size);\\n                  font-weight: var(--cf-type-body-md-font-weight);\\n                  line-height: var(--cf-type-body-md-line-height);\\n                \\">\\n                We took back the change that blocked the sign-in. A test now\\n                covers it.\\n              </p>\\n              <h2 style=\\"\\n                  margin: var(--cf-space-300) 0 var(--cf-space-100);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-title-sm-font-family);\\n                  font-size: var(--cf-type-title-sm-font-size);\\n                  font-weight: var(--cf-type-title-sm-font-weight);\\n                  line-height: var(--cf-type-title-sm-line-height);\\n                \\">\\n                What you need to do\\n              </h2>\\n              <ol style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  padding: 0 0 0 var(--cf-space-300);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-md-font-family);\\n                  font-size: var(--cf-type-body-md-font-size);\\n                  line-height: var(--cf-type-body-md-line-height);\\n                \\">\\n                <li style=\\"margin: 0 0 var(--cf-space-050); padding: 0\\">\\n                  Sign in again.\\n                </li>\\n                <li style=\\"margin: 0 0 var(--cf-space-050); padding: 0\\">\\n                  Repeat a search that failed.\\n                </li>\\n              </ol>\\n              <p style=\\"\\n                  margin: var(--cf-space-100) 0 0;\\n                  color: var(--cf-color-text-secondary);\\n                  font-family: var(--cf-type-body-sm-font-family);\\n                  font-size: var(--cf-type-body-sm-font-size);\\n                  line-height: var(--cf-type-body-sm-line-height);\\n                \\">\\n                Questions: write to <a\\n                                  href=\\"mailto:platform@example.com\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >platform@example.com</a                 >.\\n                For an urgent question, call 303-555-0142.\\n              </p>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td\\n              height=\\"32\\"\\n              style=\\"height: 32px; font-size: 0; line-height: 0; background-color: var(--cf-color-background-surface)\\"\\n            >\\n              &nbsp;\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface-subtle);\\n                padding: var(--cf-space-300) var(--cf-space-400);\\n                color: var(--cf-color-text-secondary);\\n                font-family: var(--cf-type-caption-font-family);\\n                font-size: var(--cf-type-caption-font-size);\\n                font-weight: var(--cf-type-caption-font-weight);\\n                line-height: var(--cf-type-caption-line-height);\\n              \\">\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-sm-font-family);\\n                  font-size: var(--cf-type-body-sm-font-size);\\n                  line-height: var(--cf-type-body-sm-line-height);\\n                \\">\\n                You received this alert because you are a contact of the search\\n                service.\\n              </p>\\n              <p\\n                data-tight\\n                style=\\"margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)\\"\\n              >\\n                Example service\\n              </p>\\n              <p style=\\"margin: 0 0 var(--cf-space-200)\\">\\n                100 Example Street, Exampleville, EX 00000\\n              </p>\\n              <p style=\\"margin: 0 0 var(--cf-space-200)\\">\\n                <a                   href=\\"https://example.com/message\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >View in browser</a\\n                                ><span style=\\"padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)\\">|</span\\n                                ><a\\n                                  href=\\"https://example.com/privacy\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >Privacy policy</a                 >\\n              </p>\\n              <p style=\\"\\n                  margin: 0;\\n                  padding-top: var(--cf-space-200);\\n                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                \\">\\n                This message is for the person it is addressed to. If you\\n                received it by mistake, tell the sender and delete it.\\n              </p>\\n            </td>\\n          </tr>\\n        </table>\\n      </td>\\n    </tr>\\n  </table>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...lo.parameters?.docs?.source}}},uo.parameters={...uo.parameters,docs:{...uo.parameters?.docs,source:{originalSource:`{
  "name": "Announcement, with a button and a way to unsubscribe",
  "args": {
    "innerHTML": "<div\\n  role=\\"article\\"\\n  aria-roledescription=\\"email\\"\\n  aria-label=\\"The project portal opens on November 16\\"\\n  lang=\\"en\\"\\n  style=\\"background-color: var(--cf-color-background-surface-subtle)\\"\\n>\\n  <table\\n    role=\\"presentation\\"\\n    width=\\"100%\\"\\n    cellpadding=\\"0\\"\\n    cellspacing=\\"0\\"\\n    border=\\"0\\"\\n    style=\\"width: 100%; background-color: var(--cf-color-background-surface-subtle)\\"\\n  >\\n    <tr>\\n      <td\\n        align=\\"center\\"\\n        style=\\"padding: var(--cf-space-300) var(--cf-space-200)\\"\\n      >\\n        <table\\n          role=\\"presentation\\"\\n          width=\\"600\\"\\n          align=\\"center\\"\\n          cellpadding=\\"0\\"\\n          cellspacing=\\"0\\"\\n          border=\\"0\\"\\n          style=\\"width: 100%; max-width: 600px; margin: 0 auto\\"\\n        >\\n          <tr>\\n            <td style=\\"background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)\\">\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n              >\\n                <tr>\\n                  <td\\n                    width=\\"180\\"\\n                    height=\\"56\\"\\n                    style=\\"\\n                      width: 180px;\\n                      height: 56px;\\n                      vertical-align: middle;\\n                      background-color: var(--cf-color-background-brand);\\n                    \\"\\n                  ></td>\\n                  <td\\n                    align=\\"right\\"\\n                    style=\\"\\n                      vertical-align: middle;\\n                      text-align: right;\\n                      color: var(--cf-color-text-on-brand);\\n                      font-family: var(--cf-type-label-md-font-family);\\n                      font-size: var(--cf-type-label-md-font-size);\\n                      font-weight: var(--cf-type-label-md-font-weight);\\n                      line-height: var(--cf-type-label-md-line-height);\\n                    \\"\\n                  >\\n                    Example service\\n                  </td>\\n                </tr>\\n              </table>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface);\\n                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);\\n              \\">\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-100);\\n                  color: var(--cf-color-text-brand);\\n                  font-family: var(--cf-type-eyebrow-font-family);\\n                  font-size: var(--cf-type-eyebrow-font-size);\\n                  font-weight: var(--cf-type-eyebrow-font-weight);\\n                  line-height: var(--cf-type-eyebrow-line-height);\\n                  letter-spacing: var(--cf-type-eyebrow-letter-spacing);\\n                  text-transform: var(--cf-type-eyebrow-text-transform);\\n                \\">\\n                New service\\n              </p>\\n              <h1 style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-headline-sm-font-family);\\n                  font-size: var(--cf-type-headline-sm-font-size);\\n                  font-weight: var(--cf-type-headline-sm-font-weight);\\n                  line-height: var(--cf-type-headline-sm-line-height);\\n                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);\\n                \\">\\n                The project portal opens on November 16\\n              </h1>\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-300);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-lg-font-family);\\n                  font-size: var(--cf-type-body-lg-font-size);\\n                  font-weight: var(--cf-type-body-lg-font-weight);\\n                  line-height: var(--cf-type-body-lg-line-height);\\n                \\">\\n                Request projects, follow approvals and see the cost of each\\n                month in one place.\\n              </p>\\n              <table\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n                style=\\"\\n                  width: 100%;\\n                  margin: 0 0 var(--cf-space-200);\\n                  background-color: var(--cf-color-background-surface-subtle);\\n                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                \\"\\n              >\\n                <tr>\\n                  <th\\n                    scope=\\"row\\"\\n                    align=\\"left\\"\\n                    valign=\\"top\\"\\n                    width=\\"160\\"\\n                    style=\\"\\n                      width: 160px;\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                      text-align: left;\\n                      vertical-align: top;\\n                      color: var(--cf-color-text-secondary);\\n                      font-family: var(--cf-type-label-md-font-family);\\n                      font-size: var(--cf-type-label-md-font-size);\\n                      font-weight: var(--cf-type-label-md-font-weight);\\n                      line-height: var(--cf-type-label-md-line-height);\\n                    \\"\\n                  >\\n                    Opens\\n                  </th>\\n                  <td\\n                    valign=\\"top\\"\\n                    style=\\"\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                      vertical-align: top;\\n                      color: var(--cf-color-text-primary);\\n                      font-family: var(--cf-type-body-md-font-family);\\n                      font-size: var(--cf-type-body-md-font-size);\\n                      font-weight: var(--cf-type-body-md-font-weight);\\n                      line-height: var(--cf-type-body-md-line-height);\\n                    \\"\\n                  >\\n                    November 16, 2026\\n                  </td>\\n                </tr>\\n                <tr>\\n                  <th\\n                    scope=\\"row\\"\\n                    align=\\"left\\"\\n                    valign=\\"top\\"\\n                    width=\\"160\\"\\n                    style=\\"\\n                      width: 160px;\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                      text-align: left;\\n                      vertical-align: top;\\n                      color: var(--cf-color-text-secondary);\\n                      font-family: var(--cf-type-label-md-font-family);\\n                      font-size: var(--cf-type-label-md-font-size);\\n                      font-weight: var(--cf-type-label-md-font-weight);\\n                      line-height: var(--cf-type-label-md-line-height);\\n                    \\"\\n                  >\\n                    For\\n                  </th>\\n                  <td\\n                    valign=\\"top\\"\\n                    style=\\"\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-bottom: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                      vertical-align: top;\\n                      color: var(--cf-color-text-primary);\\n                      font-family: var(--cf-type-body-md-font-family);\\n                      font-size: var(--cf-type-body-md-font-size);\\n                      font-weight: var(--cf-type-body-md-font-weight);\\n                      line-height: var(--cf-type-body-md-line-height);\\n                    \\"\\n                  >\\n                    All departments\\n                  </td>\\n                </tr>\\n              </table>\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-md-font-family);\\n                  font-size: var(--cf-type-body-md-font-size);\\n                  font-weight: var(--cf-type-body-md-font-weight);\\n                  line-height: var(--cf-type-body-md-line-height);\\n                \\">\\n                The portal takes the place of requests by email.\\n              </p>\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-md-font-family);\\n                  font-size: var(--cf-type-body-md-font-size);\\n                  font-weight: var(--cf-type-body-md-font-weight);\\n                  line-height: var(--cf-type-body-md-line-height);\\n                \\">\\n                Each department names 2 administrators, who add the owners of\\n                its projects.\\n              </p>\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n              >\\n                <tr>\\n                  <td style=\\"padding: var(--cf-space-100) 0 var(--cf-space-300)\\">\\n                    <table\\n                      role=\\"presentation\\"\\n                      cellpadding=\\"0\\"\\n                      cellspacing=\\"0\\"\\n                      border=\\"0\\"\\n                      style=\\"margin: 0\\"\\n                    >\\n                      <tr>\\n                        <td style=\\"\\n                            background-color: var(--cf-color-action-primary-background);\\n                            border-radius: var(--cf-radius-action);\\n                            mso-padding-alt: var(--cf-space-150) var(--cf-space-300);\\n                          \\">\\n                          <a\\n                            data-button\\n                            href=\\"https://example.com/portal\\"\\n                            style=\\"\\n                              display: inline-block;\\n                              padding: var(--cf-space-150) var(--cf-space-300);\\n                              min-height: 44px;\\n                              box-sizing: border-box;\\n                              color: var(--cf-color-action-primary-text);\\n                              background-color: var(--cf-color-action-primary-background);\\n                              border-radius: var(--cf-radius-action);\\n                              font-family: var(--cf-type-label-lg-font-family);\\n                              font-size: var(--cf-type-label-lg-font-size);\\n                              font-weight: var(--cf-type-label-lg-font-weight);\\n                              line-height: var(--cf-type-label-lg-line-height);\\n                              text-decoration: none;\\n                            \\"\\n                          >\\n                            Name your administrators\\n                          </a\\n                          >\\n                        </td>\\n                      </tr>\\n                    </table>\\n                  </td>\\n                </tr>\\n              </table>\\n              <p style=\\"\\n                  margin: var(--cf-space-100) 0 0;\\n                  color: var(--cf-color-text-secondary);\\n                  font-family: var(--cf-type-body-sm-font-family);\\n                  font-size: var(--cf-type-body-sm-font-size);\\n                  line-height: var(--cf-type-body-sm-line-height);\\n                \\">\\n                Questions: write to <a\\n                                  href=\\"mailto:platform@example.com\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >platform@example.com</a                 >,\\n                weekdays from 8:00 to 17:00.\\n              </p>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td\\n              height=\\"32\\"\\n              style=\\"height: 32px; font-size: 0; line-height: 0; background-color: var(--cf-color-background-surface)\\"\\n            >\\n              &nbsp;\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface-subtle);\\n                padding: var(--cf-space-300) var(--cf-space-400);\\n                color: var(--cf-color-text-secondary);\\n                font-family: var(--cf-type-caption-font-family);\\n                font-size: var(--cf-type-caption-font-size);\\n                font-weight: var(--cf-type-caption-font-weight);\\n                line-height: var(--cf-type-caption-line-height);\\n              \\">\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-sm-font-family);\\n                  font-size: var(--cf-type-body-sm-font-size);\\n                  line-height: var(--cf-type-body-sm-line-height);\\n                \\">\\n                You received this email because you own a project.\\n              </p>\\n              <p\\n                data-tight\\n                style=\\"margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)\\"\\n              >\\n                Example service\\n              </p>\\n              <p style=\\"margin: 0 0 var(--cf-space-200)\\">\\n                100 Example Street, Exampleville, EX 00000\\n              </p>\\n              <p style=\\"margin: 0 0 var(--cf-space-200)\\">\\n                <a                   href=\\"https://example.com/message\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >View in browser</a\\n                                ><span style=\\"padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)\\">|</span\\n                                ><a\\n                                  href=\\"https://example.com/privacy\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >Privacy policy</a                 >\\n              </p>\\n              <p style=\\"\\n                  margin: 0;\\n                  padding-top: var(--cf-space-200);\\n                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                \\">\\n                This message is for the person it is addressed to. If you\\n                received it by mistake, tell the sender and delete it.\\n              </p>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface-subtle);\\n                border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                padding: var(--cf-space-200) var(--cf-space-400);\\n                color: var(--cf-color-text-secondary);\\n                font-family: var(--cf-type-caption-font-family);\\n                font-size: var(--cf-type-caption-font-size);\\n                font-weight: var(--cf-type-caption-font-weight);\\n                line-height: var(--cf-type-caption-line-height);\\n              \\">\\n              <p style=\\"margin: 0\\">\\n                You are on the list for platform updates. <a\\n                                  href=\\"https://example.com/unsubscribe\\"\\n                                  style=\\"\\n                                    color: var(--cf-color-text-link);\\n                                    font-weight: var(--cf-font-weight-semibold);\\n                                    text-decoration: underline;\\n                                  \\"                   >Unsubscribe</a\\n                                ><span style=\\"padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)\\">|</span\\n                                ><a\\n                                  href=\\"https://example.com/preferences\\"\\n                                  style=\\"\\n                                    color: var(--cf-color-text-link);\\n                                    font-weight: var(--cf-font-weight-semibold);\\n                                    text-decoration: underline;\\n                                  \\"                   >Manage preferences</a\\n                                >\\n              </p>\\n            </td>\\n          </tr>\\n        </table>\\n      </td>\\n    </tr>\\n  </table>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...uo.parameters?.docs?.source}}},fo.parameters={...fo.parameters,docs:{...fo.parameters?.docs,source:{originalSource:`{
  "name": "Digest of a week",
  "args": {
    "innerHTML": "<div\\n  role=\\"article\\"\\n  aria-roledescription=\\"email\\"\\n  aria-label=\\"Platform weekly, November 9, 2026\\"\\n  lang=\\"en\\"\\n  style=\\"background-color: var(--cf-color-background-surface-subtle)\\"\\n>\\n  <table\\n    role=\\"presentation\\"\\n    width=\\"100%\\"\\n    cellpadding=\\"0\\"\\n    cellspacing=\\"0\\"\\n    border=\\"0\\"\\n    style=\\"width: 100%; background-color: var(--cf-color-background-surface-subtle)\\"\\n  >\\n    <tr>\\n      <td\\n        align=\\"center\\"\\n        style=\\"padding: var(--cf-space-300) var(--cf-space-200)\\"\\n      >\\n        <table\\n          role=\\"presentation\\"\\n          width=\\"600\\"\\n          align=\\"center\\"\\n          cellpadding=\\"0\\"\\n          cellspacing=\\"0\\"\\n          border=\\"0\\"\\n          style=\\"width: 100%; max-width: 600px; margin: 0 auto\\"\\n        >\\n          <tr>\\n            <td style=\\"background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)\\">\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n              >\\n                <tr>\\n                  <td\\n                    width=\\"180\\"\\n                    height=\\"56\\"\\n                    style=\\"\\n                      width: 180px;\\n                      height: 56px;\\n                      vertical-align: middle;\\n                      background-color: var(--cf-color-background-brand);\\n                    \\"\\n                  ></td>\\n                  <td\\n                    align=\\"right\\"\\n                    style=\\"\\n                      vertical-align: middle;\\n                      text-align: right;\\n                      color: var(--cf-color-text-on-brand);\\n                      font-family: var(--cf-type-label-md-font-family);\\n                      font-size: var(--cf-type-label-md-font-size);\\n                      font-weight: var(--cf-type-label-md-font-weight);\\n                      line-height: var(--cf-type-label-md-line-height);\\n                    \\"\\n                  >\\n                    Example service\\n                  </td>\\n                </tr>\\n              </table>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface);\\n                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);\\n              \\">\\n              <h1 style=\\"\\n                  margin: 0 0 var(--cf-space-050);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-headline-sm-font-family);\\n                  font-size: var(--cf-type-headline-sm-font-size);\\n                  font-weight: var(--cf-type-headline-sm-font-weight);\\n                  line-height: var(--cf-type-headline-sm-line-height);\\n                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);\\n                \\">\\n                Platform weekly\\n              </h1>\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-brand);\\n                  font-family: var(--cf-type-eyebrow-font-family);\\n                  font-size: var(--cf-type-eyebrow-font-size);\\n                  font-weight: var(--cf-type-eyebrow-font-weight);\\n                  line-height: var(--cf-type-eyebrow-line-height);\\n                  letter-spacing: var(--cf-type-eyebrow-letter-spacing);\\n                  text-transform: var(--cf-type-eyebrow-text-transform);\\n                \\">\\n                November 9, 2026\\n              </p>\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-300);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-lg-font-family);\\n                  font-size: var(--cf-type-body-lg-font-size);\\n                  font-weight: var(--cf-type-body-lg-font-weight);\\n                  line-height: var(--cf-type-body-lg-line-height);\\n                \\">\\n                Two changes this week, and one decision.\\n              </p>\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n                style=\\"width: 100%; margin: 0 0 var(--cf-space-200)\\"\\n              >\\n                <tr>\\n                  <td style=\\"\\n                      background-color: var(--cf-color-status-warning-background);\\n                      border-left: var(--cf-border-width-heavy) solid var(--cf-color-status-warning-icon);\\n                      padding: var(--cf-space-200);\\n                      color: var(--cf-color-status-warning-text);\\n                      font-family: var(--cf-type-body-md-font-family);\\n                      font-size: var(--cf-type-body-md-font-size);\\n                      line-height: var(--cf-type-body-md-line-height);\\n                    \\">\\n                    <p style=\\"\\n                        margin: 0 0 var(--cf-space-050);\\n                        color: var(--cf-color-status-warning-text);\\n                        font-family: var(--cf-type-title-sm-font-family);\\n                        font-size: var(--cf-type-title-sm-font-size);\\n                        font-weight: var(--cf-type-title-sm-font-weight);\\n                        line-height: var(--cf-type-title-sm-line-height);\\n                      \\">\\n                      Decision by November 20\\n                    </p>\\n                    <p style=\\"margin: 0; color: var(--cf-color-status-warning-text)\\">\\n                      Approve or decline the discount for virtual machines.\\n                    </p>\\n                  </td>\\n                </tr>\\n              </table>\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n                style=\\"width: 100%; margin: 0 0 var(--cf-space-200)\\"\\n              >\\n                <tr>\\n                  <td\\n                    width=\\"33%\\"\\n                    valign=\\"top\\"\\n                    style=\\"\\n                      width: 33%;\\n                      background-color: var(--cf-color-background-surface-subtle);\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-left: var(--cf-border-width-thick) solid var(--cf-color-background-surface);\\n                    \\"\\n                  >\\n                    <p style=\\"\\n                        margin: 0;\\n                        color: var(--cf-color-text-secondary);\\n                        font-family: var(--cf-type-label-md-font-family);\\n                        font-size: var(--cf-type-label-md-font-size);\\n                        font-weight: var(--cf-type-label-md-font-weight);\\n                        line-height: var(--cf-type-label-md-line-height);\\n                      \\">\\n                      Projects\\n                    </p>\\n                    <p style=\\"\\n                        margin: var(--cf-space-050) 0 0;\\n                        color: var(--cf-color-text-primary);\\n                        font-family: var(--cf-type-headline-sm-font-family);\\n                        font-size: var(--cf-type-metric-md-font-size);\\n                        font-weight: var(--cf-type-metric-md-font-weight);\\n                        line-height: var(--cf-type-metric-md-line-height);\\n                        letter-spacing: var(--cf-type-metric-md-letter-spacing);\\n                      \\">\\n                      212\\n                    </p>\\n                  </td>\\n                  <td\\n                    width=\\"33%\\"\\n                    valign=\\"top\\"\\n                    style=\\"\\n                      width: 33%;\\n                      background-color: var(--cf-color-background-surface-subtle);\\n                      padding: var(--cf-space-150) var(--cf-space-200);\\n                      border-left: var(--cf-border-width-thick) solid var(--cf-color-background-surface);\\n                    \\"\\n                  >\\n                    <p style=\\"\\n                        margin: 0;\\n                        color: var(--cf-color-text-secondary);\\n                        font-family: var(--cf-type-label-md-font-family);\\n                        font-size: var(--cf-type-label-md-font-size);\\n                        font-weight: var(--cf-type-label-md-font-weight);\\n                        line-height: var(--cf-type-label-md-line-height);\\n                      \\">\\n                      Critical findings\\n                    </p>\\n                    <p style=\\"\\n                        margin: var(--cf-space-050) 0 0;\\n                        color: var(--cf-color-text-primary);\\n                        font-family: var(--cf-type-headline-sm-font-family);\\n                        font-size: var(--cf-type-metric-md-font-size);\\n                        font-weight: var(--cf-type-metric-md-font-weight);\\n                        line-height: var(--cf-type-metric-md-line-height);\\n                        letter-spacing: var(--cf-type-metric-md-letter-spacing);\\n                      \\">\\n                      3\\n                    </p>\\n                  </td>\\n                </tr>\\n              </table>\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n                style=\\"width: 100%\\"\\n              >\\n                <tr>\\n                  <td style=\\"\\n                      padding: var(--cf-space-300) 0;\\n                      border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                    \\">\\n                    <p style=\\"\\n                        margin: 0 0 var(--cf-space-050);\\n                        color: var(--cf-color-text-brand);\\n                        font-family: var(--cf-type-eyebrow-font-family);\\n                        font-size: var(--cf-type-eyebrow-font-size);\\n                        font-weight: var(--cf-type-eyebrow-font-weight);\\n                        line-height: var(--cf-type-eyebrow-line-height);\\n                        letter-spacing: var(--cf-type-eyebrow-letter-spacing);\\n                        text-transform: var(--cf-type-eyebrow-text-transform);\\n                      \\">\\n                      Security\\n                    </p>\\n                    <p style=\\"\\n                        margin: 0 0 var(--cf-space-100);\\n                        font-family: var(--cf-type-title-md-font-family);\\n                        font-size: var(--cf-type-title-md-font-size);\\n                        font-weight: var(--cf-type-title-md-font-weight);\\n                        line-height: var(--cf-type-title-md-line-height);\\n                      \\">\\n                      <a\\n                        href=\\"https://example.com/findings\\"\\n                        style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                      >\\n                        Critical findings fell from 5 to 3\\n                      </a\\n                      >\\n                    </p>\\n                    <p style=\\"\\n                        margin: 0 0 var(--cf-space-100);\\n                        color: var(--cf-color-text-primary);\\n                        font-family: var(--cf-type-body-md-font-family);\\n                        font-size: var(--cf-type-body-md-font-size);\\n                        font-weight: var(--cf-type-body-md-font-weight);\\n                        line-height: var(--cf-type-body-md-line-height);\\n                      \\">\\n                      One of them is past its target of 7 days.\\n                    </p>\\n                    <p style=\\"\\n                        margin: 0;\\n                        color: var(--cf-color-text-secondary);\\n                        font-family: var(--cf-type-caption-font-family);\\n                        font-size: var(--cf-type-caption-font-size);\\n                        font-weight: var(--cf-type-caption-font-weight);\\n                        line-height: var(--cf-type-caption-line-height);\\n                      \\">\\n                      November 6\\n                    </p>\\n                  </td>\\n                </tr>\\n              </table>\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n                style=\\"width: 100%\\"\\n              >\\n                <tr>\\n                  <td style=\\"\\n                      padding: var(--cf-space-300) 0;\\n                      border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                    \\">\\n                    <p style=\\"\\n                        margin: 0 0 var(--cf-space-050);\\n                        color: var(--cf-color-text-brand);\\n                        font-family: var(--cf-type-eyebrow-font-family);\\n                        font-size: var(--cf-type-eyebrow-font-size);\\n                        font-weight: var(--cf-type-eyebrow-font-weight);\\n                        line-height: var(--cf-type-eyebrow-line-height);\\n                        letter-spacing: var(--cf-type-eyebrow-letter-spacing);\\n                        text-transform: var(--cf-type-eyebrow-text-transform);\\n                      \\">\\n                      Cost\\n                    </p>\\n                    <p style=\\"\\n                        margin: 0 0 var(--cf-space-100);\\n                        font-family: var(--cf-type-title-md-font-family);\\n                        font-size: var(--cf-type-title-md-font-size);\\n                        font-weight: var(--cf-type-title-md-font-weight);\\n                        line-height: var(--cf-type-title-md-line-height);\\n                      \\">\\n                      <a\\n                        href=\\"https://example.com/cost\\"\\n                        style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                      >\\n                        Spend rose 8.0 percent in the third quarter\\n                      </a\\n                      >\\n                    </p>\\n                    <p style=\\"\\n                        margin: 0 0 var(--cf-space-100);\\n                        color: var(--cf-color-text-primary);\\n                        font-family: var(--cf-type-body-md-font-family);\\n                        font-size: var(--cf-type-body-md-font-size);\\n                        font-weight: var(--cf-type-body-md-font-weight);\\n                        line-height: var(--cf-type-body-md-line-height);\\n                      \\">\\n                      It is $34,600 under the approved budget.\\n                    </p>\\n                    <p style=\\"\\n                        margin: 0;\\n                        color: var(--cf-color-text-secondary);\\n                        font-family: var(--cf-type-caption-font-family);\\n                        font-size: var(--cf-type-caption-font-size);\\n                        font-weight: var(--cf-type-caption-font-weight);\\n                        line-height: var(--cf-type-caption-line-height);\\n                      \\">\\n                      November 4\\n                    </p>\\n                  </td>\\n                </tr>\\n              </table>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface-subtle);\\n                padding: var(--cf-space-300) var(--cf-space-400);\\n                color: var(--cf-color-text-secondary);\\n                font-family: var(--cf-type-caption-font-family);\\n                font-size: var(--cf-type-caption-font-size);\\n                font-weight: var(--cf-type-caption-font-weight);\\n                line-height: var(--cf-type-caption-line-height);\\n              \\">\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-sm-font-family);\\n                  font-size: var(--cf-type-body-sm-font-size);\\n                  line-height: var(--cf-type-body-sm-line-height);\\n                \\">\\n                You received this email because you subscribed to the weekly\\n                digest.\\n              </p>\\n              <p\\n                data-tight\\n                style=\\"margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)\\"\\n              >\\n                Example service\\n              </p>\\n              <p style=\\"margin: 0 0 var(--cf-space-200)\\">\\n                100 Example Street, Exampleville, EX 00000\\n              </p>\\n              <p style=\\"margin: 0 0 var(--cf-space-200)\\">\\n                <a                   href=\\"https://example.com/message\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >View in browser</a\\n                                ><span style=\\"padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)\\">|</span\\n                                ><a\\n                                  href=\\"https://example.com/privacy\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >Privacy policy</a                 >\\n              </p>\\n              <p style=\\"\\n                  margin: 0;\\n                  padding-top: var(--cf-space-200);\\n                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                \\">\\n                This message is for the person it is addressed to. If you\\n                received it by mistake, tell the sender and delete it.\\n              </p>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface-subtle);\\n                border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                padding: var(--cf-space-200) var(--cf-space-400);\\n                color: var(--cf-color-text-secondary);\\n                font-family: var(--cf-type-caption-font-family);\\n                font-size: var(--cf-type-caption-font-size);\\n                font-weight: var(--cf-type-caption-font-weight);\\n                line-height: var(--cf-type-caption-line-height);\\n              \\">\\n              <p style=\\"margin: 0\\">\\n                You are on the list for platform updates. <a\\n                                  href=\\"https://example.com/unsubscribe\\"\\n                                  style=\\"\\n                                    color: var(--cf-color-text-link);\\n                                    font-weight: var(--cf-font-weight-semibold);\\n                                    text-decoration: underline;\\n                                  \\"                   >Unsubscribe</a\\n                                ><span style=\\"padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)\\">|</span\\n                                ><a\\n                                  href=\\"https://example.com/preferences\\"\\n                                  style=\\"\\n                                    color: var(--cf-color-text-link);\\n                                    font-weight: var(--cf-font-weight-semibold);\\n                                    text-decoration: underline;\\n                                  \\"                   >Manage preferences</a\\n                                >\\n              </p>\\n            </td>\\n          </tr>\\n        </table>\\n      </td>\\n    </tr>\\n  </table>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...fo.parameters?.docs?.source}}},po.parameters={...po.parameters,docs:{...po.parameters?.docs,source:{originalSource:`{
  "name": "Message in one column",
  "args": {
    "innerHTML": "<div\\n  role=\\"article\\"\\n  aria-roledescription=\\"email\\"\\n  aria-label=\\"Your project parks-portal-prod is ready\\"\\n  lang=\\"en\\"\\n  style=\\"background-color: var(--cf-color-background-surface-subtle)\\"\\n>\\n  <table\\n    role=\\"presentation\\"\\n    width=\\"100%\\"\\n    cellpadding=\\"0\\"\\n    cellspacing=\\"0\\"\\n    border=\\"0\\"\\n    style=\\"width: 100%; background-color: var(--cf-color-background-surface-subtle)\\"\\n  >\\n    <tr>\\n      <td\\n        align=\\"center\\"\\n        style=\\"padding: var(--cf-space-300) var(--cf-space-200)\\"\\n      >\\n        <table\\n          role=\\"presentation\\"\\n          width=\\"600\\"\\n          align=\\"center\\"\\n          cellpadding=\\"0\\"\\n          cellspacing=\\"0\\"\\n          border=\\"0\\"\\n          style=\\"width: 100%; max-width: 600px; margin: 0 auto\\"\\n        >\\n          <tr>\\n            <td style=\\"background-color: var(--cf-color-background-brand); padding: var(--cf-space-300)\\">\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n              >\\n                <tr>\\n                  <td\\n                    width=\\"180\\"\\n                    height=\\"56\\"\\n                    style=\\"\\n                      width: 180px;\\n                      height: 56px;\\n                      vertical-align: middle;\\n                      background-color: var(--cf-color-background-brand);\\n                    \\"\\n                  ></td>\\n                  <td\\n                    align=\\"right\\"\\n                    style=\\"\\n                      vertical-align: middle;\\n                      text-align: right;\\n                      color: var(--cf-color-text-on-brand);\\n                      font-family: var(--cf-type-label-md-font-family);\\n                      font-size: var(--cf-type-label-md-font-size);\\n                      font-weight: var(--cf-type-label-md-font-weight);\\n                      line-height: var(--cf-type-label-md-line-height);\\n                    \\"\\n                  >\\n                    Example service\\n                  </td>\\n                </tr>\\n              </table>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface);\\n                padding: var(--cf-space-400) var(--cf-space-400) var(--cf-space-200);\\n              \\">\\n              <h1 style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-headline-sm-font-family);\\n                  font-size: var(--cf-type-headline-sm-font-size);\\n                  font-weight: var(--cf-type-headline-sm-font-weight);\\n                  line-height: var(--cf-type-headline-sm-line-height);\\n                  letter-spacing: var(--cf-type-headline-sm-letter-spacing);\\n                \\">\\n                Your project is ready\\n              </h1>\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-lg-font-family);\\n                  font-size: var(--cf-type-body-lg-font-size);\\n                  font-weight: var(--cf-type-body-lg-font-weight);\\n                  line-height: var(--cf-type-body-lg-line-height);\\n                \\">\\n                The project parks-portal-prod was made on November 2, 2026.\\n              </p>\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-md-font-family);\\n                  font-size: var(--cf-type-body-md-font-size);\\n                  font-weight: var(--cf-type-body-md-font-weight);\\n                  line-height: var(--cf-type-body-md-line-height);\\n                \\">\\n                Sign in with your office account to add the people who work on\\n                it.\\n              </p>\\n              <ul style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  padding: 0 0 0 var(--cf-space-300);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-md-font-family);\\n                  font-size: var(--cf-type-body-md-font-size);\\n                  line-height: var(--cf-type-body-md-line-height);\\n                \\">\\n                <li style=\\"margin: 0 0 var(--cf-space-050); padding: 0\\">\\n                  The budget is $4,000 a month.\\n                </li>\\n                <li style=\\"margin: 0 0 var(--cf-space-050); padding: 0\\">\\n                  The first cost report comes on December 1.\\n                </li>\\n              </ul>\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n                style=\\"width: 100%; margin: 0 0 var(--cf-space-200)\\"\\n              >\\n                <tr>\\n                  <td style=\\"\\n                      background-color: var(--cf-color-status-info-background);\\n                      border-left: var(--cf-border-width-heavy) solid var(--cf-color-status-info-icon);\\n                      padding: var(--cf-space-200);\\n                      color: var(--cf-color-status-info-text);\\n                      font-family: var(--cf-type-body-md-font-family);\\n                      font-size: var(--cf-type-body-md-font-size);\\n                      line-height: var(--cf-type-body-md-line-height);\\n                    \\">\\n                    <p style=\\"\\n                        margin: 0 0 var(--cf-space-050);\\n                        color: var(--cf-color-status-info-text);\\n                        font-family: var(--cf-type-title-sm-font-family);\\n                        font-size: var(--cf-type-title-sm-font-size);\\n                        font-weight: var(--cf-type-title-sm-font-weight);\\n                        line-height: var(--cf-type-title-sm-line-height);\\n                      \\">\\n                      Backups\\n                    </p>\\n                    <p style=\\"margin: 0; color: var(--cf-color-status-info-text)\\">\\n                      A backup is made each night and kept for 30 days.\\n                    </p>\\n                  </td>\\n                </tr>\\n              </table>\\n              <table\\n                role=\\"presentation\\"\\n                width=\\"100%\\"\\n                cellpadding=\\"0\\"\\n                cellspacing=\\"0\\"\\n                border=\\"0\\"\\n              >\\n                <tr>\\n                  <td style=\\"padding: var(--cf-space-100) 0 var(--cf-space-300)\\">\\n                    <table\\n                      role=\\"presentation\\"\\n                      cellpadding=\\"0\\"\\n                      cellspacing=\\"0\\"\\n                      border=\\"0\\"\\n                      style=\\"margin: 0\\"\\n                    >\\n                      <tr>\\n                        <td style=\\"\\n                            background-color: var(--cf-color-action-primary-background);\\n                            border-radius: var(--cf-radius-action);\\n                            mso-padding-alt: var(--cf-space-150) var(--cf-space-300);\\n                          \\">\\n                          <a\\n                            data-button\\n                            href=\\"https://example.com/projects/parks-portal-prod\\"\\n                            style=\\"\\n                              display: inline-block;\\n                              padding: var(--cf-space-150) var(--cf-space-300);\\n                              min-height: 44px;\\n                              box-sizing: border-box;\\n                              color: var(--cf-color-action-primary-text);\\n                              background-color: var(--cf-color-action-primary-background);\\n                              border-radius: var(--cf-radius-action);\\n                              font-family: var(--cf-type-label-lg-font-family);\\n                              font-size: var(--cf-type-label-lg-font-size);\\n                              font-weight: var(--cf-type-label-lg-font-weight);\\n                              line-height: var(--cf-type-label-lg-line-height);\\n                              text-decoration: none;\\n                            \\"\\n                          >\\n                            Open the project\\n                          </a\\n                          >\\n                        </td>\\n                      </tr>\\n                    </table>\\n                  </td>\\n                </tr>\\n              </table>\\n              <p style=\\"\\n                  margin: var(--cf-space-100) 0 0;\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-md-font-family);\\n                  font-size: var(--cf-type-body-md-font-size);\\n                  font-weight: var(--cf-font-weight-semibold);\\n                  line-height: var(--cf-type-body-md-line-height);\\n                \\">\\n                The platform team\\n              </p>\\n              <p style=\\"\\n                  margin: 0;\\n                  color: var(--cf-color-text-secondary);\\n                  font-family: var(--cf-type-body-sm-font-family);\\n                  font-size: var(--cf-type-body-sm-font-size);\\n                  line-height: var(--cf-type-body-sm-line-height);\\n                \\">\\n                Questions: write to <a\\n                                  href=\\"mailto:platform@example.com\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >platform@example.com</a                 >\\n              </p>\\n            </td>\\n          </tr>\\n          <tr>\\n            <td\\n              height=\\"32\\"\\n              style=\\"height: 32px; font-size: 0; line-height: 0; background-color: var(--cf-color-background-surface)\\"\\n            >\\n              &nbsp;\\n            </td>\\n          </tr>\\n          <tr>\\n            <td style=\\"\\n                background-color: var(--cf-color-background-surface-subtle);\\n                padding: var(--cf-space-300) var(--cf-space-400);\\n                color: var(--cf-color-text-secondary);\\n                font-family: var(--cf-type-caption-font-family);\\n                font-size: var(--cf-type-caption-font-size);\\n                font-weight: var(--cf-type-caption-font-weight);\\n                line-height: var(--cf-type-caption-line-height);\\n              \\">\\n              <p style=\\"\\n                  margin: 0 0 var(--cf-space-200);\\n                  color: var(--cf-color-text-primary);\\n                  font-family: var(--cf-type-body-sm-font-family);\\n                  font-size: var(--cf-type-body-sm-font-size);\\n                  line-height: var(--cf-type-body-sm-line-height);\\n                \\">\\n                You received this email because you asked for the project.\\n              </p>\\n              <p\\n                data-tight\\n                style=\\"margin: 0; color: var(--cf-color-text-primary); font-weight: var(--cf-font-weight-semibold)\\"\\n              >\\n                Example service\\n              </p>\\n              <p style=\\"margin: 0 0 var(--cf-space-200)\\">\\n                100 Example Street, Exampleville, EX 00000\\n              </p>\\n              <p style=\\"margin: 0 0 var(--cf-space-200)\\">\\n                <a                   href=\\"https://example.com/message\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >View in browser</a\\n                                ><span style=\\"padding: 0 var(--cf-space-100); color: var(--cf-color-border-strong)\\">|</span\\n                                ><a\\n                                  href=\\"https://example.com/privacy\\"\\n                                  style=\\"color: var(--cf-color-text-link); text-decoration: underline\\"\\n                                  >Privacy policy</a                 >\\n              </p>\\n              <p style=\\"\\n                  margin: 0;\\n                  padding-top: var(--cf-space-200);\\n                  border-top: var(--cf-border-width-thin) solid var(--cf-color-border-default);\\n                \\">\\n                This message is for the person it is addressed to. If you\\n                received it by mistake, tell the sender and delete it.\\n              </p>\\n            </td>\\n          </tr>\\n        </table>\\n      </td>\\n    </tr>\\n  </table>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...po.parameters?.docs?.source}}}})))()}var go=t({Sample1:()=>es,Sample2:()=>ts,__namedExportsOrder:()=>ns,default:()=>_o}),_o,es,ts,ns;function rs(){return(rs=e((()=>{n(),_o={render:r,title:`Examples/Emails/Newsletter`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A newsletter on paper: a masthead, and articles that run from one column to the next. It is a [`document-page`](?path=/docs/components-document-document-page--docs) with a [`heading`](?path=/docs/components-content-heading--docs) and a [`divider`](?path=/docs/components-content-divider--docs) over [`text-columns`](?path=/docs/components-layout-primitives-text-columns--docs)."}},confection:{guidance:``,components:{},events:[]}}},es={name:`First page of a newsletter`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--narrow-margins"
    aria-label="Platform Update, page 1 of 2"
  >
    <div class="cf-document-page__body">
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        role="img"
        aria-label="Logo"
      >
        <rect
          width="48"
          height="48"
          rx="10"
          style="fill: var(--cf-color-dataviz-categorical-1)"
        ></rect>
        <circle
          cx="24"
          cy="24"
          r="11"
          style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
        ></circle>
        <circle
          cx="24"
          cy="24"
          r="3"
          style="fill: var(--cf-color-text-on-brand)"
        ></circle>
      </svg>
      <header class="cf-stack cf-stack--tight">
        <h1 class="cf-heading cf-heading--display-sm">Platform Update</h1>
        <p class="cf-eyebrow-label">November 2026 | Issue 11</p>
      </header>
      <hr class="cf-divider cf-divider--strong" />
      <div class="cf-text-columns">
        <article>
          <h2 class="cf-heading cf-heading--headline-sm cf-text-columns__across">
            Project portal opens November 16
          </h2>
          <p class="cf-lead-paragraph">
            Requests move from email to the portal, and every department gets a
            monthly cost view.
          </p>
          <p>
            The project portal opens to all departments on November 16, 2026.
            Staff request projects, track approvals, and see monthly cost in one
            place.
          </p>
          <p>
            Each department names 2 portal administrators by November 13, 2026.
            Administrators add the project owners who may submit requests.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Project IDs follow a new naming standard
          </h2>
          <p>
            Standard PLAT-STD-009 takes effect on November 16, 2026. Every new
            project ID has the form department-workload-environment, such as
            parks-portal-prod.
          </p>
          <p>
            Existing projects keep their IDs. The portal rejects a request whose
            ID does not follow the standard.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Virtual machine discount ends November 30
          </h2>
          <p>
            The current committed use discount price ends on November 30, 2026.
            The office asks the Chief Technology Officer for a decision by
            November 20.
          </p>
          <p>
            A 12-month commitment of $18,500 per month saves about $61,000 over
            the year.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Critical findings fell to 3
          </h2>
          <p>
            Open Critical security findings fell from 5 to 3 in October 2026.
            One of the 3 is past its 7-day fix target.
          </p>
        </article>
      </div>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Public</p>
        <p class="cf-running-header-and-footer__end">Page 1 of 2</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ts={name:`Second page, with a table across both columns`,args:{innerHTML:`<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--narrow-margins"
    aria-label="Platform Update, page 2 of 2"
  >
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">Platform Update</p>
        <p class="cf-running-header-and-footer__end">
          November 2026 | Issue 11
        </p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <div class="cf-text-columns">
        <div class="cf-text-columns__across">
          <div class="cf-table__wrapper">
            <table class="cf-table cf-table--compact">
              <caption class="cf-table__caption">
                Spend by department, third quarter of 2026
              </caption>
              <thead class="cf-table__head">
                <tr class="cf-table__row">
                  <th scope="col" class="cf-table__header-cell">Department</th>
                  <th scope="col" class="cf-table__header-cell cf-numeric-cell">
                    Q3 2026 (USD)
                  </th>
                  <th scope="col" class="cf-table__header-cell cf-numeric-cell">
                    Change
                  </th>
                </tr>
              </thead>
              <tbody class="cf-table__body">
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Parks department
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">412,300</td>
                  <td class="cf-table__cell cf-numeric-cell">up 6.1 percent</td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Transit agency
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">318,900</td>
                  <td class="cf-table__cell cf-numeric-cell">up 5.9 percent</td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Library district
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">287,100</td>
                  <td class="cf-table__cell cf-numeric-cell">up 9.4 percent</td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    Water utility
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">189,400</td>
                  <td class="cf-table__cell cf-numeric-cell">
                    up 32.5 percent
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Office hours for department IT directors
          </h2>
          <p>
            The platform team holds an open session on November 9, 2026 at 10:00
            UTC. Bring questions about the portal, project IDs, or the cost
            view.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">
            Audit logs are on in 200 of 212 projects
          </h2>
          <p>
            The 12 projects that do not export data access audit logs to the
            organization log sink are in 3 departments. The platform team
            contacts each owner by November 20, 2026.
          </p>
        </article>
      </div>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Public</p>
        <p class="cf-running-header-and-footer__end">Page 2 of 2</p>
      </div>
    </div>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ns=[`Sample1`,`Sample2`],es.parameters={...es.parameters,docs:{...es.parameters?.docs,source:{originalSource:`{
  "name": "First page of a newsletter",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--narrow-margins\\"\\n    aria-label=\\"Platform Update, page 1 of 2\\"\\n  >\\n    <div class=\\"cf-document-page__body\\">\\n      <svg\\n        width=\\"48\\"\\n        height=\\"48\\"\\n        viewBox=\\"0 0 48 48\\"\\n        role=\\"img\\"\\n        aria-label=\\"Logo\\"\\n      >\\n        <rect\\n          width=\\"48\\"\\n          height=\\"48\\"\\n          rx=\\"10\\"\\n          style=\\"fill: var(--cf-color-dataviz-categorical-1)\\"\\n        ></rect>\\n        <circle\\n          cx=\\"24\\"\\n          cy=\\"24\\"\\n          r=\\"11\\"\\n          style=\\"fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5\\"\\n        ></circle>\\n        <circle\\n          cx=\\"24\\"\\n          cy=\\"24\\"\\n          r=\\"3\\"\\n          style=\\"fill: var(--cf-color-text-on-brand)\\"\\n        ></circle>\\n      </svg>\\n      <header class=\\"cf-stack cf-stack--tight\\">\\n        <h1 class=\\"cf-heading cf-heading--display-sm\\">Platform Update</h1>\\n        <p class=\\"cf-eyebrow-label\\">November 2026 | Issue 11</p>\\n      </header>\\n      <hr class=\\"cf-divider cf-divider--strong\\" />\\n      <div class=\\"cf-text-columns\\">\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--headline-sm cf-text-columns__across\\">\\n            Project portal opens November 16\\n          </h2>\\n          <p class=\\"cf-lead-paragraph\\">\\n            Requests move from email to the portal, and every department gets a\\n            monthly cost view.\\n          </p>\\n          <p>\\n            The project portal opens to all departments on November 16, 2026.\\n            Staff request projects, track approvals, and see monthly cost in one\\n            place.\\n          </p>\\n          <p>\\n            Each department names 2 portal administrators by November 13, 2026.\\n            Administrators add the project owners who may submit requests.\\n          </p>\\n        </article>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Project IDs follow a new naming standard\\n          </h2>\\n          <p>\\n            Standard PLAT-STD-009 takes effect on November 16, 2026. Every new\\n            project ID has the form department-workload-environment, such as\\n            parks-portal-prod.\\n          </p>\\n          <p>\\n            Existing projects keep their IDs. The portal rejects a request whose\\n            ID does not follow the standard.\\n          </p>\\n        </article>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Virtual machine discount ends November 30\\n          </h2>\\n          <p>\\n            The current committed use discount price ends on November 30, 2026.\\n            The office asks the Chief Technology Officer for a decision by\\n            November 20.\\n          </p>\\n          <p>\\n            A 12-month commitment of $18,500 per month saves about $61,000 over\\n            the year.\\n          </p>\\n        </article>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Critical findings fell to 3\\n          </h2>\\n          <p>\\n            Open Critical security findings fell from 5 to 3 in October 2026.\\n            One of the 3 is past its 7-day fix target.\\n          </p>\\n        </article>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Public</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 1 of 2</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...es.parameters?.docs?.source}}},ts.parameters={...ts.parameters,docs:{...ts.parameters?.docs,source:{originalSource:`{
  "name": "Second page, with a table across both columns",
  "args": {
    "innerHTML": "<div class=\\"cf-document-page__canvas\\">\\n  <section\\n    class=\\"cf-document-page cf-document-page--narrow-margins\\"\\n    aria-label=\\"Platform Update, page 2 of 2\\"\\n  >\\n    <div class=\\"cf-document-page__header\\">\\n      <div class=\\"cf-running-header-and-footer__header\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Platform Update</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">\\n          November 2026 | Issue 11\\n        </p>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__body\\">\\n      <div class=\\"cf-text-columns\\">\\n        <div class=\\"cf-text-columns__across\\">\\n          <div class=\\"cf-table__wrapper\\">\\n            <table class=\\"cf-table cf-table--compact\\">\\n              <caption class=\\"cf-table__caption\\">\\n                Spend by department, third quarter of 2026\\n              </caption>\\n              <thead class=\\"cf-table__head\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Department</th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n                    Q3 2026 (USD)\\n                  </th>\\n                  <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n                    Change\\n                  </th>\\n                </tr>\\n              </thead>\\n              <tbody class=\\"cf-table__body\\">\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Parks department\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">412,300</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">up 6.1 percent</td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Transit agency\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">318,900</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">up 5.9 percent</td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Library district\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">287,100</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">up 9.4 percent</td>\\n                </tr>\\n                <tr class=\\"cf-table__row\\">\\n                  <th\\n                    scope=\\"row\\"\\n                    class=\\"cf-table__cell cf-table__cell--row-header\\"\\n                  >\\n                    Water utility\\n                  </th>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">189,400</td>\\n                  <td class=\\"cf-table__cell cf-numeric-cell\\">\\n                    up 32.5 percent\\n                  </td>\\n                </tr>\\n              </tbody>\\n            </table>\\n          </div>\\n        </div>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Office hours for department IT directors\\n          </h2>\\n          <p>\\n            The platform team holds an open session on November 9, 2026 at 10:00\\n            UTC. Bring questions about the portal, project IDs, or the cost\\n            view.\\n          </p>\\n        </article>\\n        <article>\\n          <h2 class=\\"cf-heading cf-heading--title-md\\">\\n            Audit logs are on in 200 of 212 projects\\n          </h2>\\n          <p>\\n            The 12 projects that do not export data access audit logs to the\\n            organization log sink are in 3 departments. The platform team\\n            contacts each owner by November 20, 2026.\\n          </p>\\n        </article>\\n      </div>\\n    </div>\\n    <div class=\\"cf-document-page__footer\\">\\n      <div class=\\"cf-running-header-and-footer__footer\\">\\n        <p class=\\"cf-running-header-and-footer__start\\">Public</p>\\n        <p class=\\"cf-running-header-and-footer__end\\">Page 2 of 2</p>\\n      </div>\\n    </div>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ts.parameters?.docs?.source}}}})))()}var is=t({Sample1:()=>$,Sample2:()=>os,Sample3:()=>ss,__namedExportsOrder:()=>cs,default:()=>as}),as,$,os,ss,cs;function ls(){return(ls=e((()=>{n(),as={render:r,title:`Examples/Forms/Address form`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A postal address made of general fields: a [`fieldset`](?path=/docs/components-inputs-fieldset--docs) names the address, a [`form-layout`](?path=/docs/components-layout-primitives-form-layout--docs) of 12 columns puts short fields on one line, and the rules of the [`form`](?path=/docs/components-inputs-form--docs) check the answers. The fields, their order and their rules differ by country, so each country is a form of its own: here the United States and the United Kingdom. Each field names its part of the address in `autocomplete`, so the browser fills it in."}},confection:{guidance:``,components:{},events:[]}}},$={name:`United States: city, state and ZIP code share a line`,args:{rules:{street:{required:!0,message:`Enter a street address`},city:{required:!0,message:`Enter a city`},state:{required:!0,message:`Choose a state`},zip:{required:!0,pattern:`\\d{5}(-\\d{4})?`,message:{required:`Enter a ZIP code`,pattern:`Enter a ZIP code with 5 digits, such as 10001`}}},innerHTML:`<form>
  <cf-fieldset legend="Mailing address">
    <cf-form-layout columns="12">
      <cf-text-input
        data-columns="12"
        name="street"
        label="Street address"
        autocomplete="address-line1"
      ></cf-text-input>
      <cf-text-input
        data-columns="12"
        name="unit"
        label="Apartment, suite, or unit"
        optional
        autocomplete="address-line2"
      ></cf-text-input>
      <cf-text-input
        data-columns="5"
        name="city"
        label="City"
        autocomplete="address-level2"
      ></cf-text-input>
      <cf-select
        data-columns="4"
        name="state"
        label="State"
        placeholder="Choose"
        autocomplete="address-level1"
        data-inner="state"
      ></cf-select>
      <cf-text-input
        data-columns="3"
        name="zip"
        label="ZIP code"
        inputmode="numeric"
        autocomplete="postal-code"
      ></cf-text-input>
    </cf-form-layout>
  </cf-fieldset>
  <div>
    <cf-button type="submit">Save the address</cf-button>
  </div>
</form>`,innerSettings:{state:{options:[{value:`AL`,label:`Alabama`},{value:`AK`,label:`Alaska`},{value:`AZ`,label:`Arizona`},{value:`AR`,label:`Arkansas`},{value:`CA`,label:`California`},{value:`CO`,label:`Colorado`},{value:`CT`,label:`Connecticut`},{value:`DE`,label:`Delaware`},{value:`DC`,label:`District of Columbia`},{value:`FL`,label:`Florida`},{value:`GA`,label:`Georgia`},{value:`HI`,label:`Hawaii`},{value:`ID`,label:`Idaho`},{value:`IL`,label:`Illinois`},{value:`IN`,label:`Indiana`},{value:`IA`,label:`Iowa`},{value:`KS`,label:`Kansas`},{value:`KY`,label:`Kentucky`},{value:`LA`,label:`Louisiana`},{value:`ME`,label:`Maine`},{value:`MD`,label:`Maryland`},{value:`MA`,label:`Massachusetts`},{value:`MI`,label:`Michigan`},{value:`MN`,label:`Minnesota`},{value:`MS`,label:`Mississippi`},{value:`MO`,label:`Missouri`},{value:`MT`,label:`Montana`},{value:`NE`,label:`Nebraska`},{value:`NV`,label:`Nevada`},{value:`NH`,label:`New Hampshire`},{value:`NJ`,label:`New Jersey`},{value:`NM`,label:`New Mexico`},{value:`NY`,label:`New York`},{value:`NC`,label:`North Carolina`},{value:`ND`,label:`North Dakota`},{value:`OH`,label:`Ohio`},{value:`OK`,label:`Oklahoma`},{value:`OR`,label:`Oregon`},{value:`PA`,label:`Pennsylvania`},{value:`RI`,label:`Rhode Island`},{value:`SC`,label:`South Carolina`},{value:`SD`,label:`South Dakota`},{value:`TN`,label:`Tennessee`},{value:`TX`,label:`Texas`},{value:`UT`,label:`Utah`},{value:`VT`,label:`Vermont`},{value:`VA`,label:`Virginia`},{value:`WA`,label:`Washington`},{value:`WV`,label:`West Virginia`},{value:`WI`,label:`Wisconsin`},{value:`WY`,label:`Wyoming`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},os={name:`United Kingdom: no state, a county that is optional, and a postcode of letters and digits`,args:{rules:{line1:{required:!0,message:`Enter the first line of the address`},town:{required:!0,message:`Enter a town or city`},postcode:{required:!0,pattern:`[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}`,message:{required:`Enter a postcode`,pattern:`Enter a full UK postcode, such as SW1A 2AA`}}},innerHTML:`<form>
  <cf-fieldset legend="Delivery address">
    <cf-form-layout columns="12">
      <cf-text-input
        data-columns="12"
        name="line1"
        label="Address line 1"
        autocomplete="address-line1"
      ></cf-text-input>
      <cf-text-input
        data-columns="12"
        name="line2"
        label="Address line 2"
        optional
        autocomplete="address-line2"
      ></cf-text-input>
      <cf-text-input
        data-columns="6"
        name="town"
        label="Town or city"
        autocomplete="address-level2"
      ></cf-text-input>
      <cf-text-input
        data-columns="6"
        name="county"
        label="County"
        optional
        autocomplete="address-level1"
      ></cf-text-input>
      <cf-text-input
        data-columns="4"
        name="postcode"
        label="Postcode"
        autocomplete="postal-code"
      ></cf-text-input>
    </cf-form-layout>
  </cf-fieldset>
  <div>
    <cf-button type="submit">Save the address</cf-button>
  </div>
</form>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ss={name:`United States, with what the form found wrong`,args:{errors:{street2:`Enter a street address`,zip2:`Enter a ZIP code with 5 digits, such as 10001`},innerHTML:`<form>
  <cf-fieldset legend="Billing address">
    <cf-form-layout columns="12">
      <cf-text-input
        data-columns="12"
        name="street2"
        label="Street address"
        autocomplete="address-line1"
      ></cf-text-input>
      <cf-text-input
        data-columns="5"
        name="city2"
        label="City"
        value="Springfield"
        autocomplete="address-level2"
      ></cf-text-input>
      <cf-text-input
        data-columns="4"
        name="state2"
        label="State"
        value="Colorado"
        autocomplete="address-level1"
      ></cf-text-input>
      <cf-text-input
        data-columns="3"
        name="zip2"
        label="ZIP code"
        value="8010"
        inputmode="numeric"
        autocomplete="postal-code"
      ></cf-text-input>
    </cf-form-layout>
  </cf-fieldset>
  <div>
    <cf-button type="submit">Save the address</cf-button>
  </div>
</form>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cs=[`Sample1`,`Sample2`,`Sample3`],$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  "name": "United States: city, state and ZIP code share a line",
  "args": {
    "rules": {
      "street": {
        "required": true,
        "message": "Enter a street address"
      },
      "city": {
        "required": true,
        "message": "Enter a city"
      },
      "state": {
        "required": true,
        "message": "Choose a state"
      },
      "zip": {
        "required": true,
        "pattern": "\\\\d{5}(-\\\\d{4})?",
        "message": {
          "required": "Enter a ZIP code",
          "pattern": "Enter a ZIP code with 5 digits, such as 10001"
        }
      }
    },
    "innerHTML": "<form>\\n  <cf-fieldset legend=\\"Mailing address\\">\\n    <cf-form-layout columns=\\"12\\">\\n      <cf-text-input\\n        data-columns=\\"12\\"\\n        name=\\"street\\"\\n        label=\\"Street address\\"\\n        autocomplete=\\"address-line1\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        data-columns=\\"12\\"\\n        name=\\"unit\\"\\n        label=\\"Apartment, suite, or unit\\"\\n        optional\\n        autocomplete=\\"address-line2\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        data-columns=\\"5\\"\\n        name=\\"city\\"\\n        label=\\"City\\"\\n        autocomplete=\\"address-level2\\"\\n      ></cf-text-input>\\n      <cf-select\\n        data-columns=\\"4\\"\\n        name=\\"state\\"\\n        label=\\"State\\"\\n        placeholder=\\"Choose\\"\\n        autocomplete=\\"address-level1\\"\\n        data-inner=\\"state\\"\\n      ></cf-select>\\n      <cf-text-input\\n        data-columns=\\"3\\"\\n        name=\\"zip\\"\\n        label=\\"ZIP code\\"\\n        inputmode=\\"numeric\\"\\n        autocomplete=\\"postal-code\\"\\n      ></cf-text-input>\\n    </cf-form-layout>\\n  </cf-fieldset>\\n  <div>\\n    <cf-button type=\\"submit\\">Save the address</cf-button>\\n  </div>\\n</form>",
    "innerSettings": {
      "state": {
        "options": [
          {
            "value": "AL",
            "label": "Alabama"
          },
          {
            "value": "AK",
            "label": "Alaska"
          },
          {
            "value": "AZ",
            "label": "Arizona"
          },
          {
            "value": "AR",
            "label": "Arkansas"
          },
          {
            "value": "CA",
            "label": "California"
          },
          {
            "value": "CO",
            "label": "Colorado"
          },
          {
            "value": "CT",
            "label": "Connecticut"
          },
          {
            "value": "DE",
            "label": "Delaware"
          },
          {
            "value": "DC",
            "label": "District of Columbia"
          },
          {
            "value": "FL",
            "label": "Florida"
          },
          {
            "value": "GA",
            "label": "Georgia"
          },
          {
            "value": "HI",
            "label": "Hawaii"
          },
          {
            "value": "ID",
            "label": "Idaho"
          },
          {
            "value": "IL",
            "label": "Illinois"
          },
          {
            "value": "IN",
            "label": "Indiana"
          },
          {
            "value": "IA",
            "label": "Iowa"
          },
          {
            "value": "KS",
            "label": "Kansas"
          },
          {
            "value": "KY",
            "label": "Kentucky"
          },
          {
            "value": "LA",
            "label": "Louisiana"
          },
          {
            "value": "ME",
            "label": "Maine"
          },
          {
            "value": "MD",
            "label": "Maryland"
          },
          {
            "value": "MA",
            "label": "Massachusetts"
          },
          {
            "value": "MI",
            "label": "Michigan"
          },
          {
            "value": "MN",
            "label": "Minnesota"
          },
          {
            "value": "MS",
            "label": "Mississippi"
          },
          {
            "value": "MO",
            "label": "Missouri"
          },
          {
            "value": "MT",
            "label": "Montana"
          },
          {
            "value": "NE",
            "label": "Nebraska"
          },
          {
            "value": "NV",
            "label": "Nevada"
          },
          {
            "value": "NH",
            "label": "New Hampshire"
          },
          {
            "value": "NJ",
            "label": "New Jersey"
          },
          {
            "value": "NM",
            "label": "New Mexico"
          },
          {
            "value": "NY",
            "label": "New York"
          },
          {
            "value": "NC",
            "label": "North Carolina"
          },
          {
            "value": "ND",
            "label": "North Dakota"
          },
          {
            "value": "OH",
            "label": "Ohio"
          },
          {
            "value": "OK",
            "label": "Oklahoma"
          },
          {
            "value": "OR",
            "label": "Oregon"
          },
          {
            "value": "PA",
            "label": "Pennsylvania"
          },
          {
            "value": "RI",
            "label": "Rhode Island"
          },
          {
            "value": "SC",
            "label": "South Carolina"
          },
          {
            "value": "SD",
            "label": "South Dakota"
          },
          {
            "value": "TN",
            "label": "Tennessee"
          },
          {
            "value": "TX",
            "label": "Texas"
          },
          {
            "value": "UT",
            "label": "Utah"
          },
          {
            "value": "VT",
            "label": "Vermont"
          },
          {
            "value": "VA",
            "label": "Virginia"
          },
          {
            "value": "WA",
            "label": "Washington"
          },
          {
            "value": "WV",
            "label": "West Virginia"
          },
          {
            "value": "WI",
            "label": "Wisconsin"
          },
          {
            "value": "WY",
            "label": "Wyoming"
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
}`,...$.parameters?.docs?.source}}},os.parameters={...os.parameters,docs:{...os.parameters?.docs,source:{originalSource:`{
  "name": "United Kingdom: no state, a county that is optional, and a postcode of letters and digits",
  "args": {
    "rules": {
      "line1": {
        "required": true,
        "message": "Enter the first line of the address"
      },
      "town": {
        "required": true,
        "message": "Enter a town or city"
      },
      "postcode": {
        "required": true,
        "pattern": "[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}",
        "message": {
          "required": "Enter a postcode",
          "pattern": "Enter a full UK postcode, such as SW1A 2AA"
        }
      }
    },
    "innerHTML": "<form>\\n  <cf-fieldset legend=\\"Delivery address\\">\\n    <cf-form-layout columns=\\"12\\">\\n      <cf-text-input\\n        data-columns=\\"12\\"\\n        name=\\"line1\\"\\n        label=\\"Address line 1\\"\\n        autocomplete=\\"address-line1\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        data-columns=\\"12\\"\\n        name=\\"line2\\"\\n        label=\\"Address line 2\\"\\n        optional\\n        autocomplete=\\"address-line2\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        data-columns=\\"6\\"\\n        name=\\"town\\"\\n        label=\\"Town or city\\"\\n        autocomplete=\\"address-level2\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        data-columns=\\"6\\"\\n        name=\\"county\\"\\n        label=\\"County\\"\\n        optional\\n        autocomplete=\\"address-level1\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        data-columns=\\"4\\"\\n        name=\\"postcode\\"\\n        label=\\"Postcode\\"\\n        autocomplete=\\"postal-code\\"\\n      ></cf-text-input>\\n    </cf-form-layout>\\n  </cf-fieldset>\\n  <div>\\n    <cf-button type=\\"submit\\">Save the address</cf-button>\\n  </div>\\n</form>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...os.parameters?.docs?.source}}},ss.parameters={...ss.parameters,docs:{...ss.parameters?.docs,source:{originalSource:`{
  "name": "United States, with what the form found wrong",
  "args": {
    "errors": {
      "street2": "Enter a street address",
      "zip2": "Enter a ZIP code with 5 digits, such as 10001"
    },
    "innerHTML": "<form>\\n  <cf-fieldset legend=\\"Billing address\\">\\n    <cf-form-layout columns=\\"12\\">\\n      <cf-text-input\\n        data-columns=\\"12\\"\\n        name=\\"street2\\"\\n        label=\\"Street address\\"\\n        autocomplete=\\"address-line1\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        data-columns=\\"5\\"\\n        name=\\"city2\\"\\n        label=\\"City\\"\\n        value=\\"Springfield\\"\\n        autocomplete=\\"address-level2\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        data-columns=\\"4\\"\\n        name=\\"state2\\"\\n        label=\\"State\\"\\n        value=\\"Colorado\\"\\n        autocomplete=\\"address-level1\\"\\n      ></cf-text-input>\\n      <cf-text-input\\n        data-columns=\\"3\\"\\n        name=\\"zip2\\"\\n        label=\\"ZIP code\\"\\n        value=\\"8010\\"\\n        inputmode=\\"numeric\\"\\n        autocomplete=\\"postal-code\\"\\n      ></cf-text-input>\\n    </cf-form-layout>\\n  </cf-fieldset>\\n  <div>\\n    <cf-button type=\\"submit\\">Save the address</cf-button>\\n  </div>\\n</form>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ss.parameters?.docs?.source}}}})))()}var us=t({Sample1:()=>fs,Sample2:()=>ps,__namedExportsOrder:()=>ms,default:()=>ds}),ds,fs,ps,ms;function hs(){return(hs=e((()=>{n(),ds={render:r,title:`Examples/Forms/Check your answers`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The last page of a form in steps: every answer the reader gave, in sections, with a link to change each one, a box to confirm, and the button that submits. The top is a Back [`button`](?path=/docs/components-actions-button--docs), an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), a [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs) and the [`page-title`](?path=/docs/components-text-styles-page-title--docs). Each section is a [`section-heading`](?path=/docs/components-text-styles-section-heading--docs) with a [`key-value-list`](?path=/docs/components-content-key-value-list--docs), and each row holds the answer and a link whose hidden text names the answer. The box and the button stand in a [`form`](?path=/docs/components-inputs-form--docs), which shows the error when the box is not selected. The page opens the step of an answer when its link is chosen, and returns here after it."}},confection:{guidance:``,components:{},events:[]}}},fs={name:`Every answer, each with a link to change it`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <div class="cf-cluster">
      <cf-button variant="tertiary" icon-start="arrow-left" href="#contact">Back</cf-button>
    </div>
    <div class="cf-stack">
      <p class="cf-eyebrow-label">Project request</p>
      <cf-progress-bar
        label="Request progress"
        value="100"
        value-text="100 percent complete"
      ></cf-progress-bar>
      <h1 class="cf-page-title">Check your answers before you submit</h1>
    </div>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Project</h2>
      <cf-key-value-list variant="bordered">
        <cf-key-value-list-row label="Project name">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>records-storefront-prod</span><a class="cf-link" href="#name">Change<span class="cf-visually-hidden-text">
            project name</span></a>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Environment">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Production</span><a class="cf-link" href="#environment">Change<span class="cf-visually-hidden-text">
            environment</span></a>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Monthly budget">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>$12,000</span><a class="cf-link" href="#budget">Change<span class="cf-visually-hidden-text">
            monthly budget</span></a>
          </div>
        </cf-key-value-list-row>
      </cf-key-value-list>
    </section>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Contact</h2>
      <cf-key-value-list variant="bordered">
        <cf-key-value-list-row label="Technical contact">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Dana
            Ortiz</span><a class="cf-link" href="#contact">Change<span class="cf-visually-hidden-text">
            technical contact</span></a>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Email address">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>dana.ortiz@example.test</span><a class="cf-link" href="#email">Change<span class="cf-visually-hidden-text">
            email address</span></a>
          </div>
        </cf-key-value-list-row>
      </cf-key-value-list>
    </section>
    <cf-form>
      <form novalidate class="cf-stack">
        <cf-checkbox
          name="declared"
          label="I confirm that the details are correct and the budget is approved."
          required
        ></cf-checkbox>
        <div class="cf-cluster">
          <cf-button type="submit">Submit request</cf-button>
        </div>
      </form>
    </cf-form>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ps={name:`An answer is missing, and the box was not selected`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <div class="cf-cluster">
      <cf-button variant="tertiary" icon-start="arrow-left" href="#contact">Back</cf-button>
    </div>
    <div class="cf-stack">
      <p class="cf-eyebrow-label">Project request</p>
      <cf-progress-bar
        label="Request progress"
        value="100"
        value-text="100 percent complete"
      ></cf-progress-bar>
      <h1 class="cf-page-title">Check your answers</h1>
    </div>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Contact</h2>
      <cf-key-value-list variant="bordered">
        <cf-key-value-list-row label="Technical contact">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Dana
            Ortiz</span><a class="cf-link" href="#contact-2">Change<span class="cf-visually-hidden-text">
            technical contact</span></a>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Email address">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Not
            provided</span><a class="cf-link" href="#email-2">Add<span class="cf-visually-hidden-text">
            email address</span></a>
          </div>
        </cf-key-value-list-row>
      </cf-key-value-list>
    </section>
    <cf-form>
      <form novalidate class="cf-stack">
        <cf-checkbox
          name="declared"
          label="I confirm that the details are correct and the budget is approved."
          required
          error="Confirm that the details are correct to submit the request"
        ></cf-checkbox>
        <div class="cf-cluster">
          <cf-button type="submit">Submit request</cf-button>
        </div>
      </form>
    </cf-form>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ms=[`Sample1`,`Sample2`],fs.parameters={...fs.parameters,docs:{...fs.parameters?.docs,source:{originalSource:`{
  "name": "Every answer, each with a link to change it",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <div class=\\"cf-cluster\\">\\n      <cf-button variant=\\"tertiary\\" icon-start=\\"arrow-left\\" href=\\"#contact\\">Back</cf-button>\\n    </div>\\n    <div class=\\"cf-stack\\">\\n      <p class=\\"cf-eyebrow-label\\">Project request</p>\\n      <cf-progress-bar\\n        label=\\"Request progress\\"\\n        value=\\"100\\"\\n        value-text=\\"100 percent complete\\"\\n      ></cf-progress-bar>\\n      <h1 class=\\"cf-page-title\\">Check your answers before you submit</h1>\\n    </div>\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Project</h2>\\n      <cf-key-value-list variant=\\"bordered\\">\\n        <cf-key-value-list-row label=\\"Project name\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>records-storefront-prod</span><a class=\\"cf-link\\" href=\\"#name\\">Change<span class=\\"cf-visually-hidden-text\\">\\n            project name</span></a>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Environment\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Production</span><a class=\\"cf-link\\" href=\\"#environment\\">Change<span class=\\"cf-visually-hidden-text\\">\\n            environment</span></a>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Monthly budget\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>$12,000</span><a class=\\"cf-link\\" href=\\"#budget\\">Change<span class=\\"cf-visually-hidden-text\\">\\n            monthly budget</span></a>\\n          </div>\\n        </cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </section>\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Contact</h2>\\n      <cf-key-value-list variant=\\"bordered\\">\\n        <cf-key-value-list-row label=\\"Technical contact\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Dana\\n            Ortiz</span><a class=\\"cf-link\\" href=\\"#contact\\">Change<span class=\\"cf-visually-hidden-text\\">\\n            technical contact</span></a>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Email address\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>dana.ortiz@example.test</span><a class=\\"cf-link\\" href=\\"#email\\">Change<span class=\\"cf-visually-hidden-text\\">\\n            email address</span></a>\\n          </div>\\n        </cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </section>\\n    <cf-form>\\n      <form novalidate class=\\"cf-stack\\">\\n        <cf-checkbox\\n          name=\\"declared\\"\\n          label=\\"I confirm that the details are correct and the budget is approved.\\"\\n          required\\n        ></cf-checkbox>\\n        <div class=\\"cf-cluster\\">\\n          <cf-button type=\\"submit\\">Submit request</cf-button>\\n        </div>\\n      </form>\\n    </cf-form>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...fs.parameters?.docs?.source}}},ps.parameters={...ps.parameters,docs:{...ps.parameters?.docs,source:{originalSource:`{
  "name": "An answer is missing, and the box was not selected",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <div class=\\"cf-cluster\\">\\n      <cf-button variant=\\"tertiary\\" icon-start=\\"arrow-left\\" href=\\"#contact\\">Back</cf-button>\\n    </div>\\n    <div class=\\"cf-stack\\">\\n      <p class=\\"cf-eyebrow-label\\">Project request</p>\\n      <cf-progress-bar\\n        label=\\"Request progress\\"\\n        value=\\"100\\"\\n        value-text=\\"100 percent complete\\"\\n      ></cf-progress-bar>\\n      <h1 class=\\"cf-page-title\\">Check your answers</h1>\\n    </div>\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Contact</h2>\\n      <cf-key-value-list variant=\\"bordered\\">\\n        <cf-key-value-list-row label=\\"Technical contact\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Dana\\n            Ortiz</span><a class=\\"cf-link\\" href=\\"#contact-2\\">Change<span class=\\"cf-visually-hidden-text\\">\\n            technical contact</span></a>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Email address\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Not\\n            provided</span><a class=\\"cf-link\\" href=\\"#email-2\\">Add<span class=\\"cf-visually-hidden-text\\">\\n            email address</span></a>\\n          </div>\\n        </cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </section>\\n    <cf-form>\\n      <form novalidate class=\\"cf-stack\\">\\n        <cf-checkbox\\n          name=\\"declared\\"\\n          label=\\"I confirm that the details are correct and the budget is approved.\\"\\n          required\\n          error=\\"Confirm that the details are correct to submit the request\\"\\n        ></cf-checkbox>\\n        <div class=\\"cf-cluster\\">\\n          <cf-button type=\\"submit\\">Submit request</cf-button>\\n        </div>\\n      </form>\\n    </cf-form>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ps.parameters?.docs?.source}}}})))()}var gs=t({Sample1:()=>ec,Sample2:()=>tc,Sample3:()=>nc,__namedExportsOrder:()=>rc,default:()=>_s}),_s,ec,tc,nc,rc;function ic(){return(ic=e((()=>{n(),_s={render:r,title:`Examples/Forms/Page feedback`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:'A question at the end of a page, "Was this page helpful?", with Yes and No, then a place for a comment, then thanks. The question is a [`label-text`](?path=/docs/components-text-styles-label-text--docs) above a [`button-group`](?path=/docs/components-actions-button-group--docs) that keeps one choice. After No, the page shows a [`textarea`](?path=/docs/components-inputs-textarea--docs) and a button under it. After the reader sends, an [`inline-message`](?path=/docs/components-feedback-inline-message--docs) takes the place of all of it and a screen reader says it. The page listens for `change` on the group, shows the next part, and sends the answer and the comment.'}},confection:{guidance:``,components:{},events:[]}}},ec={name:`The question`,args:{innerHTML:`<cf-card>
  <div class="cf-stack">
    <span class="cf-label-text">Was this page helpful?</span>
    <cf-button-group label="Was this page helpful?" selection="single">
      <cf-button value="yes">Yes</cf-button>
      <cf-button value="no">No</cf-button>
    </cf-button-group>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},tc={name:`After No: a place for a comment`,args:{innerHTML:`<cf-card>
  <div class="cf-stack">
    <span class="cf-label-text">Did this guide answer your question?</span>
    <cf-button-group
      label="Did this guide answer your question?"
      selection="single"
      value="no"
    >
      <cf-button value="yes">Yes</cf-button>
      <cf-button value="no">No</cf-button>
    </cf-button-group>
    <hr class="cf-divider">
    <cf-textarea
      name="comment"
      label="How can we improve this page?"
      optional
      hint="Do not include personal information such as your password or payment card number."
      rows="3"
      maxlength="500"
    ></cf-textarea>
    <div class="cf-cluster">
      <cf-button>Send feedback</cf-button>
      <cf-button variant="tertiary">Skip</cf-button>
    </div>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},nc={name:`After sending`,args:{innerHTML:`<cf-card>
  <cf-inline-message variant="success" live="status">Thank you for your feedback.</cf-inline-message>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rc=[`Sample1`,`Sample2`,`Sample3`],ec.parameters={...ec.parameters,docs:{...ec.parameters?.docs,source:{originalSource:`{
  "name": "The question",
  "args": {
    "innerHTML": "<cf-card>\\n  <div class=\\"cf-stack\\">\\n    <span class=\\"cf-label-text\\">Was this page helpful?</span>\\n    <cf-button-group label=\\"Was this page helpful?\\" selection=\\"single\\">\\n      <cf-button value=\\"yes\\">Yes</cf-button>\\n      <cf-button value=\\"no\\">No</cf-button>\\n    </cf-button-group>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ec.parameters?.docs?.source}}},tc.parameters={...tc.parameters,docs:{...tc.parameters?.docs,source:{originalSource:`{
  "name": "After No: a place for a comment",
  "args": {
    "innerHTML": "<cf-card>\\n  <div class=\\"cf-stack\\">\\n    <span class=\\"cf-label-text\\">Did this guide answer your question?</span>\\n    <cf-button-group\\n      label=\\"Did this guide answer your question?\\"\\n      selection=\\"single\\"\\n      value=\\"no\\"\\n    >\\n      <cf-button value=\\"yes\\">Yes</cf-button>\\n      <cf-button value=\\"no\\">No</cf-button>\\n    </cf-button-group>\\n    <hr class=\\"cf-divider\\">\\n    <cf-textarea\\n      name=\\"comment\\"\\n      label=\\"How can we improve this page?\\"\\n      optional\\n      hint=\\"Do not include personal information such as your password or payment card number.\\"\\n      rows=\\"3\\"\\n      maxlength=\\"500\\"\\n    ></cf-textarea>\\n    <div class=\\"cf-cluster\\">\\n      <cf-button>Send feedback</cf-button>\\n      <cf-button variant=\\"tertiary\\">Skip</cf-button>\\n    </div>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...tc.parameters?.docs?.source}}},nc.parameters={...nc.parameters,docs:{...nc.parameters?.docs,source:{originalSource:`{
  "name": "After sending",
  "args": {
    "innerHTML": "<cf-card>\\n  <cf-inline-message variant=\\"success\\" live=\\"status\\">Thank you for your feedback.</cf-inline-message>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...nc.parameters?.docs?.source}}}})))()}var ac=t({Sample1:()=>sc,Sample2:()=>cc,__namedExportsOrder:()=>lc,default:()=>oc}),oc,sc,cc,lc;function uc(){return(uc=e((()=>{n(),oc={render:r,title:`Examples/Forms/Task list`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The tasks of one piece of work that a reader may do in any order and over several days, with the state of each and what is left before it can be submitted. A sentence and a [`progress-bar`](?path=/docs/components-feedback-progress-bar--docs) give the count. Each group of tasks is a [`table`](?path=/docs/components-data-display-table--docs): a link to the task, a note, and a status pill. A task that waits on others has no link, and its note says what to complete first. A [`callout`](?path=/docs/components-callouts-callout--docs) at the end holds the button, which the page enables when every task is complete."}},confection:{guidance:``,components:{},events:[]}}},sc={name:`Some tasks wait on others`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <cf-progress-bar
      label="You have completed 1 of 4 tasks"
      value="1"
      max="4"
      value-text="1 of 4"
    ></cf-progress-bar>
    <cf-table data-inner="prepare" caption="1. Prepare the request" stacked></cf-table>
    <cf-table data-inner="set-up" caption="2. Set up the project" stacked></cf-table>
    <cf-callout variant="neutral" heading="Submit the request">
      <p>Complete all 4 tasks to submit the request. 3 tasks remain.</p>
      <cf-button slot="actions" disabled>Submit request</cf-button>
    </cf-callout>
  </div>
</div>`,innerSettings:{prepare:{columns:[{label:`Task`},{label:`Note`},{label:`Status`}],rows:[[{text:`Name the project owner`,href:`#owner`},``,{text:`Completed`,tone:`success`}],[{text:`Add the cost center`,href:`#cost-center`},`Ask the Finance team if you do not know it.`,{text:`In progress`,tone:`info`}]]},"set-up":{columns:[{label:`Task`},{label:`Note`},{label:`Status`}],rows:[[{text:`Choose the network`,href:`#network`},``,{text:`Not started`,tone:`neutral`}],[`Add team access`,`Complete the owner and the cost center first.`,`Cannot start yet`]]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cc={name:`Every task is complete`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <cf-progress-bar
      label="You have completed 3 of 3 tasks"
      value="3"
      max="3"
      value-text="3 of 3"
      variant="success"
    ></cf-progress-bar>
    <cf-table data-inner="all-done" caption="Prepare the request" stacked></cf-table>
    <cf-callout variant="success" heading="Submit the request">
      <p>All 3 tasks are complete.</p>
      <cf-button slot="actions">Submit request</cf-button>
    </cf-callout>
  </div>
</div>`,innerSettings:{"all-done":{columns:[{label:`Task`},{label:`Note`},{label:`Status`}],rows:[[{text:`Name the project owner`,href:`#owner-2`},``,{text:`Completed`,tone:`success`}],[{text:`Add the cost center`,href:`#cost-center-2`},``,{text:`Completed`,tone:`success`}],[{text:`Choose the network`,href:`#network-2`},``,{text:`Completed`,tone:`success`}]]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},lc=[`Sample1`,`Sample2`],sc.parameters={...sc.parameters,docs:{...sc.parameters?.docs,source:{originalSource:`{
  "name": "Some tasks wait on others",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <cf-progress-bar\\n      label=\\"You have completed 1 of 4 tasks\\"\\n      value=\\"1\\"\\n      max=\\"4\\"\\n      value-text=\\"1 of 4\\"\\n    ></cf-progress-bar>\\n    <cf-table data-inner=\\"prepare\\" caption=\\"1. Prepare the request\\" stacked></cf-table>\\n    <cf-table data-inner=\\"set-up\\" caption=\\"2. Set up the project\\" stacked></cf-table>\\n    <cf-callout variant=\\"neutral\\" heading=\\"Submit the request\\">\\n      <p>Complete all 4 tasks to submit the request. 3 tasks remain.</p>\\n      <cf-button slot=\\"actions\\" disabled>Submit request</cf-button>\\n    </cf-callout>\\n  </div>\\n</div>",
    "innerSettings": {
      "prepare": {
        "columns": [
          {
            "label": "Task"
          },
          {
            "label": "Note"
          },
          {
            "label": "Status"
          }
        ],
        "rows": [
          [
            {
              "text": "Name the project owner",
              "href": "#owner"
            },
            "",
            {
              "text": "Completed",
              "tone": "success"
            }
          ],
          [
            {
              "text": "Add the cost center",
              "href": "#cost-center"
            },
            "Ask the Finance team if you do not know it.",
            {
              "text": "In progress",
              "tone": "info"
            }
          ]
        ]
      },
      "set-up": {
        "columns": [
          {
            "label": "Task"
          },
          {
            "label": "Note"
          },
          {
            "label": "Status"
          }
        ],
        "rows": [
          [
            {
              "text": "Choose the network",
              "href": "#network"
            },
            "",
            {
              "text": "Not started",
              "tone": "neutral"
            }
          ],
          [
            "Add team access",
            "Complete the owner and the cost center first.",
            "Cannot start yet"
          ]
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
}`,...sc.parameters?.docs?.source}}},cc.parameters={...cc.parameters,docs:{...cc.parameters?.docs,source:{originalSource:`{
  "name": "Every task is complete",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <cf-progress-bar\\n      label=\\"You have completed 3 of 3 tasks\\"\\n      value=\\"3\\"\\n      max=\\"3\\"\\n      value-text=\\"3 of 3\\"\\n      variant=\\"success\\"\\n    ></cf-progress-bar>\\n    <cf-table data-inner=\\"all-done\\" caption=\\"Prepare the request\\" stacked></cf-table>\\n    <cf-callout variant=\\"success\\" heading=\\"Submit the request\\">\\n      <p>All 3 tasks are complete.</p>\\n      <cf-button slot=\\"actions\\">Submit request</cf-button>\\n    </cf-callout>\\n  </div>\\n</div>",
    "innerSettings": {
      "all-done": {
        "columns": [
          {
            "label": "Task"
          },
          {
            "label": "Note"
          },
          {
            "label": "Status"
          }
        ],
        "rows": [
          [
            {
              "text": "Name the project owner",
              "href": "#owner-2"
            },
            "",
            {
              "text": "Completed",
              "tone": "success"
            }
          ],
          [
            {
              "text": "Add the cost center",
              "href": "#cost-center-2"
            },
            "",
            {
              "text": "Completed",
              "tone": "success"
            }
          ],
          [
            {
              "text": "Choose the network",
              "href": "#network-2"
            },
            "",
            {
              "text": "Completed",
              "tone": "success"
            }
          ]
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
}`,...cc.parameters?.docs?.source}}}})))()}var dc=t({Sample1:()=>pc,Sample2:()=>mc,__namedExportsOrder:()=>hc,default:()=>fc}),fc,pc,mc,hc;function gc(){return(gc=e((()=>{n(),fc={render:r,title:`Examples/Navigation/Settings menu`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:'A few settings that a person changes often, behind one icon in a header or a toolbar. It is a [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs) with `show="icon"`: settings that go on and off are checkboxes, one choice out of a few is a group of radios, and the last item goes to the page with every setting. The page listens for [`cf-select`](?path=/docs/components-inputs-select--docs) and applies each choice.'}},confection:{guidance:``,components:{},events:[]}}},pc={name:`With a label, small, closed`,args:{label:`View settings`,iconStart:`sliders`,size:`sm`,align:`end`,items:[{label:`Compact rows`,value:`compact`,type:`checkbox`,checked:!0,heading:`Display`},{label:`Show weekends`,value:`weekends`,type:`checkbox`},{label:`Light`,value:`light`,type:`radio`,heading:`Theme`,divider:!0},{label:`Dark`,value:`dark`,type:`radio`},{label:`Same as the device`,value:`system`,type:`radio`,checked:!0},{label:`Language`,divider:!0,items:[{label:`English`,value:`en`,type:`radio`,checked:!0},{label:`Spanish`,value:`es`,type:`radio`}]},{label:`All settings`,value:`all`,divider:!0}],innerHTML:``},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},mc={name:`Behind the settings icon, open`,args:{label:`Settings`,show:`icon`,iconStart:`settings`,variant:`tertiary`,open:!0,items:[{label:`Compact rows`,value:`compact`,type:`checkbox`,checked:!0,heading:`Display`},{label:`Show weekends`,value:`weekends`,type:`checkbox`},{label:`Light`,value:`light`,type:`radio`,heading:`Theme`,divider:!0},{label:`Dark`,value:`dark`,type:`radio`},{label:`Same as the device`,value:`system`,type:`radio`,checked:!0},{label:`Language`,divider:!0,items:[{label:`English`,value:`en`,type:`radio`,checked:!0},{label:`Spanish`,value:`es`,type:`radio`}]},{label:`All settings`,value:`all`,divider:!0}],innerHTML:``},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},hc=[`Sample1`,`Sample2`],pc.parameters={...pc.parameters,docs:{...pc.parameters?.docs,source:{originalSource:`{
  "name": "With a label, small, closed",
  "args": {
    "label": "View settings",
    "iconStart": "sliders",
    "size": "sm",
    "align": "end",
    "items": [
      {
        "label": "Compact rows",
        "value": "compact",
        "type": "checkbox",
        "checked": true,
        "heading": "Display"
      },
      {
        "label": "Show weekends",
        "value": "weekends",
        "type": "checkbox"
      },
      {
        "label": "Light",
        "value": "light",
        "type": "radio",
        "heading": "Theme",
        "divider": true
      },
      {
        "label": "Dark",
        "value": "dark",
        "type": "radio"
      },
      {
        "label": "Same as the device",
        "value": "system",
        "type": "radio",
        "checked": true
      },
      {
        "label": "Language",
        "divider": true,
        "items": [
          {
            "label": "English",
            "value": "en",
            "type": "radio",
            "checked": true
          },
          {
            "label": "Spanish",
            "value": "es",
            "type": "radio"
          }
        ]
      },
      {
        "label": "All settings",
        "value": "all",
        "divider": true
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...pc.parameters?.docs?.source}}},mc.parameters={...mc.parameters,docs:{...mc.parameters?.docs,source:{originalSource:`{
  "name": "Behind the settings icon, open",
  "args": {
    "label": "Settings",
    "show": "icon",
    "iconStart": "settings",
    "variant": "tertiary",
    "open": true,
    "items": [
      {
        "label": "Compact rows",
        "value": "compact",
        "type": "checkbox",
        "checked": true,
        "heading": "Display"
      },
      {
        "label": "Show weekends",
        "value": "weekends",
        "type": "checkbox"
      },
      {
        "label": "Light",
        "value": "light",
        "type": "radio",
        "heading": "Theme",
        "divider": true
      },
      {
        "label": "Dark",
        "value": "dark",
        "type": "radio"
      },
      {
        "label": "Same as the device",
        "value": "system",
        "type": "radio",
        "checked": true
      },
      {
        "label": "Language",
        "divider": true,
        "items": [
          {
            "label": "English",
            "value": "en",
            "type": "radio",
            "checked": true
          },
          {
            "label": "Spanish",
            "value": "es",
            "type": "radio"
          }
        ]
      },
      {
        "label": "All settings",
        "value": "all",
        "divider": true
      }
    ],
    "innerHTML": ""
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...mc.parameters?.docs?.source}}}})))()}var _c=t({Sample1:()=>tl,Sample2:()=>nl,Sample3:()=>rl,__namedExportsOrder:()=>il,default:()=>el}),el,tl,nl,rl,il;function al(){return(al=e((()=>{n(),el={render:r,title:`Examples/Navigation/User menu`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:'The menu of the person who is signed in, for the end of a header. It is a [`dropdown-menu`](?path=/docs/components-navigation-dropdown-menu--docs): an [`avatar`](?path=/docs/components-media-avatar--docs) and the name stand in its `trigger` slot, `variant="plain"` leaves only them to see, and the name and the account stand above the items in the `header` slot. The page listens for [`cf-select`](?path=/docs/components-inputs-select--docs) and signs the person out when the value is `sign-out`.'}},confection:{guidance:``,components:{},events:[]}}},tl={name:`As a button with a frame, closed`,args:{variant:`secondary`,items:[{label:`Profile`,value:`profile`,icon:`person`},{label:`Settings`,value:`settings`,icon:`settings`},{label:`Help`,value:`help`,icon:`help`},{label:`Sign out`,value:`sign-out`,icon:`log-out`,divider:!0}],innerHTML:`<span slot="trigger" class="cf-cluster">
  <cf-avatar name="Alex Morgan" size="sm" decorative></cf-avatar>
  <span>Alex Morgan</span>
</span>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},nl={name:`Only the avatar, with a label that names the menu, closed`,args:{variant:`plain`,label:`Account of Jordan Rivera`,items:[{label:`Profile`,value:`profile`,icon:`person`},{label:`Settings`,value:`settings`,icon:`settings`},{label:`Help`,value:`help`,icon:`help`},{label:`Sign out`,value:`sign-out`,icon:`log-out`,divider:!0}],innerHTML:`<cf-avatar slot="trigger" name="Jordan Rivera" decorative></cf-avatar>
<div slot="header" class="cf-stack cf-stack--tight">
  <span class="cf-label-text cf-label-text--lg">Jordan Rivera</span>
  <span class="cf-helper-text">Records team</span>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rl={name:`An avatar and the name open the menu, with the name and the account above the items`,args:{variant:`plain`,open:!0,items:[{label:`Profile`,value:`profile`,icon:`person`},{label:`Settings`,value:`settings`,icon:`settings`},{label:`Help`,value:`help`,icon:`help`},{label:`Sign out`,value:`sign-out`,icon:`log-out`,divider:!0}],innerHTML:`<span slot="trigger" class="cf-cluster">
  <cf-avatar name="Jordan Rivera" size="sm" decorative></cf-avatar>
  <span class="cf-label-text">Jordan Rivera</span>
</span>
<div slot="header" class="cf-stack cf-stack--tight">
  <span class="cf-label-text cf-label-text--lg">Jordan Rivera</span>
  <span class="cf-helper-text">Records team</span>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},il=[`Sample1`,`Sample2`,`Sample3`],tl.parameters={...tl.parameters,docs:{...tl.parameters?.docs,source:{originalSource:`{
  "name": "As a button with a frame, closed",
  "args": {
    "variant": "secondary",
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
    "innerHTML": "<span slot=\\"trigger\\" class=\\"cf-cluster\\">\\n  <cf-avatar name=\\"Alex Morgan\\" size=\\"sm\\" decorative></cf-avatar>\\n  <span>Alex Morgan</span>\\n</span>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...tl.parameters?.docs?.source}}},nl.parameters={...nl.parameters,docs:{...nl.parameters?.docs,source:{originalSource:`{
  "name": "Only the avatar, with a label that names the menu, closed",
  "args": {
    "variant": "plain",
    "label": "Account of Jordan Rivera",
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
    "innerHTML": "<cf-avatar slot=\\"trigger\\" name=\\"Jordan Rivera\\" decorative></cf-avatar>\\n<div slot=\\"header\\" class=\\"cf-stack cf-stack--tight\\">\\n  <span class=\\"cf-label-text cf-label-text--lg\\">Jordan Rivera</span>\\n  <span class=\\"cf-helper-text\\">Records team</span>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...nl.parameters?.docs?.source}}},rl.parameters={...rl.parameters,docs:{...rl.parameters?.docs,source:{originalSource:`{
  "name": "An avatar and the name open the menu, with the name and the account above the items",
  "args": {
    "variant": "plain",
    "open": true,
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
    "innerHTML": "<span slot=\\"trigger\\" class=\\"cf-cluster\\">\\n  <cf-avatar name=\\"Jordan Rivera\\" size=\\"sm\\" decorative></cf-avatar>\\n  <span class=\\"cf-label-text\\">Jordan Rivera</span>\\n</span>\\n<div slot=\\"header\\" class=\\"cf-stack cf-stack--tight\\">\\n  <span class=\\"cf-label-text cf-label-text--lg\\">Jordan Rivera</span>\\n  <span class=\\"cf-helper-text\\">Records team</span>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...rl.parameters?.docs?.source}}}})))()}var ol=t({Sample1:()=>cl,Sample2:()=>ll,__namedExportsOrder:()=>ul,default:()=>sl}),sl,cl,ll,ul;function dl(){return(dl=e((()=>{n(),sl={render:r,title:`Examples/Pages/Access page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A page that tells a reader who can use a system and how to ask for access. The top is the breadcrumb, an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), the [`page-title`](?path=/docs/components-text-styles-page-title--docs), a [`lead-paragraph`](?path=/docs/components-text-styles-lead-paragraph--docs), and a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs) with the button and the date of the last review. Under a [`divider`](?path=/docs/components-content-divider--docs), a [`grid`](?path=/docs/components-layout-primitives-grid--docs) with a narrow side column holds the [`in-page-navigation`](?path=/docs/components-navigation-in-page-navigation--docs) beside the sections. Each section is a [`section-heading`](?path=/docs/components-text-styles-section-heading--docs) with an id, which the navigation links to, and any content under it: a list, a [`process-list`](?path=/docs/components-content-process-list--docs), a [`callout`](?path=/docs/components-callouts-callout--docs), a [`key-value-list`](?path=/docs/components-content-key-value-list--docs). Any page that explains one thing in sections is built the same way."}},confection:{guidance:``,components:{},events:[]}}},cl={name:`With the list of sections at the side`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <cf-breadcrumb>
      <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item>
      <cf-breadcrumb-item href="#guides">Guides</cf-breadcrumb-item>
      <cf-breadcrumb-item>Who can use the storefront project</cf-breadcrumb-item>
    </cf-breadcrumb>
    <div class="cf-stack">
      <p class="cf-eyebrow-label">Cloud platform</p>
      <h1 class="cf-page-title">Who can use the storefront project</h1>
      <p class="cf-lead-paragraph">
        Employees and contractors can get access to a project through its access
        group. Access always goes to a group and never to an individual account.
      </p>
      <div class="cf-cluster">
        <cf-button icon-start="lock" href="#request">Request access</cf-button>
        <span class="cf-caption-text">
          Rules last reviewed October 20, 2026
        </span>
      </div>
    </div>
    <hr class="cf-divider">
    <div class="cf-grid cf-grid--side-start cf-grid--side-narrow cf-grid--loose">
      <cf-in-page-navigation data-inner="sections" sticky></cf-in-page-navigation>
      <div class="cf-stack cf-stack--loose">
        <section class="cf-stack">
          <h2 id="access-before" class="cf-section-heading">Before you ask</h2>
          <cf-unordered-list>
            <li>A company sign-in. Contractors need a sponsor.</li>
            <li>Your manager agrees that you need the access.</li>
            <li>The annual security awareness training is complete.</li>
          </cf-unordered-list>
        </section>
        <section class="cf-stack">
          <h2 id="access-how" class="cf-section-heading">
            How to request access
          </h2>
          <cf-process-list>
            <cf-process-list-step heading="Find the access group for the project.">
              The Access tab of the project names the viewer, contributor, and
              owner groups.
            </cf-process-list-step>
            <cf-process-list-step heading="Select Request access.">
              Choose the group for the level you need.
            </cf-process-list-step>
            <cf-process-list-step heading="Wait for approval.">
              Members of the project owner group approve or return the request.
            </cf-process-list-step>
          </cf-process-list>
          <cf-callout heading="How long it takes">
            <p>
              Most requests finish within 3 business days. Access ends after 90
              days unless the owner renews it.
            </p>
          </cf-callout>
        </section>
        <section class="cf-stack">
          <h2 id="access-help" class="cf-section-heading">Get help</h2>
          <cf-key-value-list variant="bordered">
            <cf-key-value-list-row label="Contact">The platform support team</cf-key-value-list-row>
            <cf-key-value-list-row label="Office hours">
              Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC
            </cf-key-value-list-row>
            <cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row>
          </cf-key-value-list>
        </section>
      </div>
    </div>
  </div>
</div>`,innerSettings:{sections:{items:[{id:`access-before`,label:`Before you ask`},{id:`access-how`,label:`How to request access`},{id:`access-help`,label:`Get help`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ll={name:`A short page, with no list of sections`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <div class="cf-stack">
      <h1 class="cf-page-title">Who can use the budget alerts</h1>
      <p class="cf-lead-paragraph">
        Project owner groups and budget analysts receive the alerts.
      </p>
      <span class="cf-caption-text">Rules last reviewed November 3, 2026</span>
    </div>
    <hr class="cf-divider">
    <section class="cf-stack">
      <h2 class="cf-section-heading">Before you ask</h2>
      <cf-unordered-list>
        <li>A company sign-in. Contractors need a sponsor.</li>
        <li>Your manager agrees that you need the access.</li>
        <li>The annual security awareness training is complete.</li>
      </cf-unordered-list>
    </section>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Get help</h2>
      <cf-key-value-list variant="bordered">
        <cf-key-value-list-row label="Contact">The platform support team</cf-key-value-list-row>
        <cf-key-value-list-row label="Office hours">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>
        <cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row>
      </cf-key-value-list>
    </section>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ul=[`Sample1`,`Sample2`],cl.parameters={...cl.parameters,docs:{...cl.parameters?.docs,source:{originalSource:`{
  "name": "With the list of sections at the side",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <cf-breadcrumb>\\n      <cf-breadcrumb-item href=\\"#home\\">Home</cf-breadcrumb-item>\\n      <cf-breadcrumb-item href=\\"#guides\\">Guides</cf-breadcrumb-item>\\n      <cf-breadcrumb-item>Who can use the storefront project</cf-breadcrumb-item>\\n    </cf-breadcrumb>\\n    <div class=\\"cf-stack\\">\\n      <p class=\\"cf-eyebrow-label\\">Cloud platform</p>\\n      <h1 class=\\"cf-page-title\\">Who can use the storefront project</h1>\\n      <p class=\\"cf-lead-paragraph\\">\\n        Employees and contractors can get access to a project through its access\\n        group. Access always goes to a group and never to an individual account.\\n      </p>\\n      <div class=\\"cf-cluster\\">\\n        <cf-button icon-start=\\"lock\\" href=\\"#request\\">Request access</cf-button>\\n        <span class=\\"cf-caption-text\\">\\n          Rules last reviewed October 20, 2026\\n        </span>\\n      </div>\\n    </div>\\n    <hr class=\\"cf-divider\\">\\n    <div class=\\"cf-grid cf-grid--side-start cf-grid--side-narrow cf-grid--loose\\">\\n      <cf-in-page-navigation data-inner=\\"sections\\" sticky></cf-in-page-navigation>\\n      <div class=\\"cf-stack cf-stack--loose\\">\\n        <section class=\\"cf-stack\\">\\n          <h2 id=\\"access-before\\" class=\\"cf-section-heading\\">Before you ask</h2>\\n          <cf-unordered-list>\\n            <li>A company sign-in. Contractors need a sponsor.</li>\\n            <li>Your manager agrees that you need the access.</li>\\n            <li>The annual security awareness training is complete.</li>\\n          </cf-unordered-list>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 id=\\"access-how\\" class=\\"cf-section-heading\\">\\n            How to request access\\n          </h2>\\n          <cf-process-list>\\n            <cf-process-list-step heading=\\"Find the access group for the project.\\">\\n              The Access tab of the project names the viewer, contributor, and\\n              owner groups.\\n            </cf-process-list-step>\\n            <cf-process-list-step heading=\\"Select Request access.\\">\\n              Choose the group for the level you need.\\n            </cf-process-list-step>\\n            <cf-process-list-step heading=\\"Wait for approval.\\">\\n              Members of the project owner group approve or return the request.\\n            </cf-process-list-step>\\n          </cf-process-list>\\n          <cf-callout heading=\\"How long it takes\\">\\n            <p>\\n              Most requests finish within 3 business days. Access ends after 90\\n              days unless the owner renews it.\\n            </p>\\n          </cf-callout>\\n        </section>\\n        <section class=\\"cf-stack\\">\\n          <h2 id=\\"access-help\\" class=\\"cf-section-heading\\">Get help</h2>\\n          <cf-key-value-list variant=\\"bordered\\">\\n            <cf-key-value-list-row label=\\"Contact\\">The platform support team</cf-key-value-list-row>\\n            <cf-key-value-list-row label=\\"Office hours\\">\\n              Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC\\n            </cf-key-value-list-row>\\n            <cf-key-value-list-row label=\\"Response time\\">Within 1 business day</cf-key-value-list-row>\\n          </cf-key-value-list>\\n        </section>\\n      </div>\\n    </div>\\n  </div>\\n</div>",
    "innerSettings": {
      "sections": {
        "items": [
          {
            "id": "access-before",
            "label": "Before you ask"
          },
          {
            "id": "access-how",
            "label": "How to request access"
          },
          {
            "id": "access-help",
            "label": "Get help"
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
}`,...cl.parameters?.docs?.source}}},ll.parameters={...ll.parameters,docs:{...ll.parameters?.docs,source:{originalSource:`{
  "name": "A short page, with no list of sections",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <div class=\\"cf-stack\\">\\n      <h1 class=\\"cf-page-title\\">Who can use the budget alerts</h1>\\n      <p class=\\"cf-lead-paragraph\\">\\n        Project owner groups and budget analysts receive the alerts.\\n      </p>\\n      <span class=\\"cf-caption-text\\">Rules last reviewed November 3, 2026</span>\\n    </div>\\n    <hr class=\\"cf-divider\\">\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Before you ask</h2>\\n      <cf-unordered-list>\\n        <li>A company sign-in. Contractors need a sponsor.</li>\\n        <li>Your manager agrees that you need the access.</li>\\n        <li>The annual security awareness training is complete.</li>\\n      </cf-unordered-list>\\n    </section>\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Get help</h2>\\n      <cf-key-value-list variant=\\"bordered\\">\\n        <cf-key-value-list-row label=\\"Contact\\">The platform support team</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Office hours\\">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Response time\\">Within 1 business day</cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </section>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ll.parameters?.docs?.source}}}})))()}var fl=t({Sample1:()=>ml,Sample2:()=>hl,__namedExportsOrder:()=>gl,default:()=>pl}),pl,ml,hl,gl;function _l(){return(_l=e((()=>{n(),pl={render:r,title:`Examples/Pages/Confirmation page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The page after a reader submits a form: that it worked, the reference number, and what happens next. The [`page-title`](?path=/docs/components-text-styles-page-title--docs) says what is done. A strong [`callout`](?path=/docs/components-callouts-callout--docs) in the color of success holds the reference number and where the confirmation went. The steps that follow are an [`ordered-list`](?path=/docs/components-content-ordered-list--docs) under a [`section-heading`](?path=/docs/components-text-styles-section-heading--docs), and the ways onward are a [`link-list`](?path=/docs/components-content-link-list--docs) under a [`divider`](?path=/docs/components-content-divider--docs). Say every step with who does it and how long it takes."}},confection:{guidance:``,components:{},events:[]}}},ml={name:`With the reference number and the next steps`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <h1 class="cf-page-title">Request submitted</h1>
    <cf-callout
      variant="success"
      strong
      heading="Your reference number is REQ-2026-04817"
    >
      <p>We sent a confirmation to dana.ortiz@example.test.</p>
    </cf-callout>
    <section class="cf-stack">
      <h2 class="cf-section-heading">What happens next</h2>
      <cf-ordered-list>
        <li>
          The platform support team reviews your request within 2 business days.
          A reviewer may email you with questions.
        </li>
        <li>The security officer approves the production environment.</li>
        <li>
          The team creates the project and adds your group. This takes up to 3
          business days after approval.
        </li>
        <li>You receive an email with the project ID.</li>
      </cf-ordered-list>
    </section>
    <hr class="cf-divider">
    <cf-link-list>
      <cf-link-list-item href="#requests">View your requests</cf-link-list-item>
      <cf-link-list-item href="#new">Start another request</cf-link-list-item>
    </cf-link-list>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},hl={name:`Short, with one way onward`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <h1 class="cf-page-title">Budget alert saved</h1>
    <cf-callout variant="success" strong heading="The alert is on">
      <p>
        Project owners receive an email at 50, 90 and 100 percent of the monthly
        budget.
      </p>
    </cf-callout>
    <div class="cf-cluster">
      <cf-button variant="secondary" href="#alerts">Back to budget alerts</cf-button>
    </div>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},gl=[`Sample1`,`Sample2`],ml.parameters={...ml.parameters,docs:{...ml.parameters?.docs,source:{originalSource:`{
  "name": "With the reference number and the next steps",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <h1 class=\\"cf-page-title\\">Request submitted</h1>\\n    <cf-callout\\n      variant=\\"success\\"\\n      strong\\n      heading=\\"Your reference number is REQ-2026-04817\\"\\n    >\\n      <p>We sent a confirmation to dana.ortiz@example.test.</p>\\n    </cf-callout>\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">What happens next</h2>\\n      <cf-ordered-list>\\n        <li>\\n          The platform support team reviews your request within 2 business days.\\n          A reviewer may email you with questions.\\n        </li>\\n        <li>The security officer approves the production environment.</li>\\n        <li>\\n          The team creates the project and adds your group. This takes up to 3\\n          business days after approval.\\n        </li>\\n        <li>You receive an email with the project ID.</li>\\n      </cf-ordered-list>\\n    </section>\\n    <hr class=\\"cf-divider\\">\\n    <cf-link-list>\\n      <cf-link-list-item href=\\"#requests\\">View your requests</cf-link-list-item>\\n      <cf-link-list-item href=\\"#new\\">Start another request</cf-link-list-item>\\n    </cf-link-list>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ml.parameters?.docs?.source}}},hl.parameters={...hl.parameters,docs:{...hl.parameters?.docs,source:{originalSource:`{
  "name": "Short, with one way onward",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <h1 class=\\"cf-page-title\\">Budget alert saved</h1>\\n    <cf-callout variant=\\"success\\" strong heading=\\"The alert is on\\">\\n      <p>\\n        Project owners receive an email at 50, 90 and 100 percent of the monthly\\n        budget.\\n      </p>\\n    </cf-callout>\\n    <div class=\\"cf-cluster\\">\\n      <cf-button variant=\\"secondary\\" href=\\"#alerts\\">Back to budget alerts</cf-button>\\n    </div>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...hl.parameters?.docs?.source}}}})))()}var eu=t({Sample1:()=>nu,Sample2:()=>ru,__namedExportsOrder:()=>iu,default:()=>tu}),tu,nu,ru,iu;function au(){return(au=e((()=>{n(),tu={render:r,title:`Examples/Pages/Status page`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A page that says whether each service works now, what is wrong, and how the last 90 days went. The answer comes first, as a strong [`callout`](?path=/docs/components-callouts-callout--docs) in the color of the state. Under it, a [`grid`](?path=/docs/components-layout-primitives-grid--docs) holds the open incidents and the planned work as [`card`](?path=/docs/components-cards-card--docs)s, each with a [`status`](?path=/docs/components-status-status--docs) pill. The services are a [`key-value-list`](?path=/docs/components-content-key-value-list--docs) with a [`status`](?path=/docs/components-status-status--docs) pill on each row. The history is a [`status-strip`](?path=/docs/components-data-visualization-status-strip--docs) of the days and a [`table`](?path=/docs/components-data-display-table--docs) of the numbers. Use the same words for a state everywhere on the page."}},confection:{guidance:``,components:{},events:[]}}},nu={name:`Everything works, and work is planned`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <div class="cf-stack">
      <p class="cf-eyebrow-label">Cloud platform</p>
      <h1 class="cf-page-title">Service status</h1>
      <p class="cf-body-text">
        Checked at <time datetime="2026-10-30T14:30:00Z">14:30 UTC</time>.
        Checks run every 5 minutes.
      </p>
    </div>
    <cf-callout variant="success" strong heading="All systems are operational">
      <p>No incidents are open. Planned maintenance is listed below.</p>
    </cf-callout>
    <div class="cf-grid cf-grid--cols-2 cf-grid--loose">
      <section class="cf-stack">
        <h2 class="cf-section-heading">Active incidents</h2>
        <p class="cf-body-text">No active incidents.</p>
      </section>
      <section class="cf-stack">
        <h2 class="cf-section-heading">Planned maintenance</h2>
        <cf-card
          heading="Portal database upgrade"
          meta="Saturday, November 14, 2026, 6:00 to 9:00 a.m. UTC"
        >
          <p>
            The portal and the request form are unavailable. Running workloads
            are not affected.
          </p>
          <div slot="footer" class="cf-cluster cf-cluster--between">
            <cf-status form="pill" state="maintenance" label="Scheduled"></cf-status>
            <a class="cf-link" href="#notice">Read the maintenance notice</a>
          </div>
        </cf-card>
      </section>
    </div>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Services</h2>
      <cf-key-value-list variant="bordered">
        <cf-key-value-list-row label="Project requests">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Create and manage projects.</span>
            <cf-status form="pill" state="operational"></cf-status>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Approvals">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Review and approve requests.</span>
            <cf-status form="pill" state="operational"></cf-status>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Containers hosting">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Run containers for applications.</span>
            <cf-status form="pill" state="operational"></cf-status>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Cloud VPN">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Connect projects to on-premises networks.</span>
            <cf-status form="pill" state="operational"></cf-status>
          </div>
        </cf-key-value-list-row>
      </cf-key-value-list>
    </section>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Past 90 days</h2>
      <cf-status-strip
        data-inner="days"
        label="Project requests, status for the past 90 days"
      ></cf-status-strip>
      <cf-table
        data-inner="history"
        stacked
        caption="Uptime and incidents by service, past 90 days"
        label="Past 90 days, scrollable"
      ></cf-table>
      <a class="cf-link" href="#incident-history">
        View every incident from the past 90 days
      </a>
    </section>
  </div>
</div>`,innerSettings:{days:{data:[{date:`2026-08-02`,status:`operational`,note:``},{date:`2026-08-03`,status:`operational`,note:``},{date:`2026-08-04`,status:`operational`,note:``},{date:`2026-08-05`,status:`operational`,note:``},{date:`2026-08-06`,status:`operational`,note:``},{date:`2026-08-07`,status:`operational`,note:``},{date:`2026-08-08`,status:`operational`,note:``},{date:`2026-08-09`,status:`operational`,note:``},{date:`2026-08-10`,status:`operational`,note:``},{date:`2026-08-11`,status:`operational`,note:``},{date:`2026-08-12`,status:`operational`,note:``},{date:`2026-08-13`,status:`operational`,note:``},{date:`2026-08-14`,status:`operational`,note:``},{date:`2026-08-15`,status:`operational`,note:``},{date:`2026-08-16`,status:`operational`,note:``},{date:`2026-08-17`,status:`operational`,note:``},{date:`2026-08-18`,status:`degraded`,note:`Slow starts for new projects, 09:40 to 11:05 UTC.`},{date:`2026-08-19`,status:`operational`,note:``},{date:`2026-08-20`,status:`operational`,note:``},{date:`2026-08-21`,status:`operational`,note:``},{date:`2026-08-22`,status:`operational`,note:``},{date:`2026-08-23`,status:`operational`,note:``},{date:`2026-08-24`,status:`operational`,note:``},{date:`2026-08-25`,status:`operational`,note:``},{date:`2026-08-26`,status:`operational`,note:``},{date:`2026-08-27`,status:`operational`,note:``},{date:`2026-08-28`,status:`operational`,note:``},{date:`2026-08-29`,status:`operational`,note:``},{date:`2026-08-30`,status:`operational`,note:``},{date:`2026-08-31`,status:`operational`,note:``},{date:`2026-09-01`,status:`operational`,note:``},{date:`2026-09-02`,status:`operational`,note:``},{date:`2026-09-03`,status:`operational`,note:``},{date:`2026-09-04`,status:`operational`,note:``},{date:`2026-09-05`,status:`operational`,note:``},{date:`2026-09-06`,status:`operational`,note:``},{date:`2026-09-07`,status:`operational`,note:``},{date:`2026-09-08`,status:`outage`,note:`Regional network fault, 02:10 to 04:25 UTC.`},{date:`2026-09-09`,status:`operational`,note:``},{date:`2026-09-10`,status:`operational`,note:``},{date:`2026-09-11`,status:`operational`,note:``},{date:`2026-09-12`,status:`operational`,note:``},{date:`2026-09-13`,status:`operational`,note:``},{date:`2026-09-14`,status:`operational`,note:``},{date:`2026-09-15`,status:`operational`,note:``},{date:`2026-09-16`,status:`operational`,note:``},{date:`2026-09-17`,status:`operational`,note:``},{date:`2026-09-18`,status:`operational`,note:``},{date:`2026-09-19`,status:`operational`,note:``},{date:`2026-09-20`,status:`operational`,note:``},{date:`2026-09-21`,status:`operational`,note:``},{date:`2026-09-22`,status:`operational`,note:``},{date:`2026-09-23`,status:`operational`,note:``},{date:`2026-09-24`,status:`operational`,note:``},{date:`2026-09-25`,status:`operational`,note:``},{date:`2026-09-26`,status:`operational`,note:``},{date:`2026-09-27`,status:`operational`,note:``},{date:`2026-09-28`,status:`operational`,note:``},{date:`2026-09-29`,status:`operational`,note:``},{date:`2026-09-30`,status:`operational`,note:``},{date:`2026-10-01`,status:`operational`,note:``},{date:`2026-10-02`,status:`operational`,note:``},{date:`2026-10-03`,status:`operational`,note:``},{date:`2026-10-04`,status:`operational`,note:``},{date:`2026-10-05`,status:`operational`,note:``},{date:`2026-10-06`,status:`operational`,note:``},{date:`2026-10-07`,status:`operational`,note:``},{date:`2026-10-08`,status:`operational`,note:``},{date:`2026-10-09`,status:`operational`,note:``},{date:`2026-10-10`,status:`operational`,note:``},{date:`2026-10-11`,status:`operational`,note:``},{date:`2026-10-12`,status:`operational`,note:``},{date:`2026-10-13`,status:`operational`,note:``},{date:`2026-10-14`,status:`degraded`,note:`Elevated error rate, 14:05 to 15:20 UTC.`},{date:`2026-10-15`,status:`operational`,note:``},{date:`2026-10-16`,status:`operational`,note:``},{date:`2026-10-17`,status:`operational`,note:``},{date:`2026-10-18`,status:`operational`,note:``},{date:`2026-10-19`,status:`operational`,note:``},{date:`2026-10-20`,status:`operational`,note:``},{date:`2026-10-21`,status:`operational`,note:``},{date:`2026-10-22`,status:`operational`,note:``},{date:`2026-10-23`,status:`operational`,note:``},{date:`2026-10-24`,status:`operational`,note:``},{date:`2026-10-25`,status:`operational`,note:``},{date:`2026-10-26`,status:`operational`,note:``},{date:`2026-10-27`,status:`operational`,note:``},{date:`2026-10-28`,status:`operational`,note:``},{date:`2026-10-29`,status:`operational`,note:``},{date:`2026-10-30`,status:`operational`,note:``}]},history:{columns:[{label:`Service`},{label:`Uptime`,numeric:!0},{label:`Incidents`,numeric:!0}],rows:[[`Project requests`,`99.71%`,`3`],[`Approvals`,`99.93%`,`1`],[`Containers hosting`,`99.88%`,`2`],[`Cloud VPN`,`99.97%`,`1`]]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ru={name:`One service is down`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-stack cf-stack--loose">
    <div class="cf-stack">
      <p class="cf-eyebrow-label">Cloud platform</p>
      <h1 class="cf-page-title">Service status</h1>
      <p class="cf-body-text">
        Checked at <time datetime="2026-10-30T14:35:00Z">14:35 UTC</time>.
        Checks run every 5 minutes.
      </p>
    </div>
    <cf-callout variant="error" strong heading="Project requests are down">
      <p>
        1 service is down and 1 service is degraded. Running workloads are not
        affected.
      </p>
    </cf-callout>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Active incidents</h2>
      <cf-card heading="Project requests are failing" meta="Since 14:05 UTC">
        <p>
          You cannot create or change projects. Engineers are rolling back a
          database change. Next update by 15:15 UTC.
        </p>
        <div slot="footer" class="cf-cluster cf-cluster--between">
          <cf-status form="pill" tone="warning" label="Identified"></cf-status>
          <a class="cf-link" href="#incident">Read the incident notice</a>
        </div>
      </cf-card>
    </section>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Services</h2>
      <cf-key-value-list variant="bordered">
        <cf-key-value-list-row label="Project requests">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Create and manage projects.</span>
            <cf-status form="pill" state="outage"></cf-status>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Approvals">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Review and approve requests.</span>
            <cf-status form="pill" state="degraded"></cf-status>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Containers hosting">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Run containers for applications.</span>
            <cf-status form="pill" state="operational"></cf-status>
          </div>
        </cf-key-value-list-row>
        <cf-key-value-list-row label="Cloud VPN">
          <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
            <span>Connect projects to on-premises networks.</span>
            <cf-status form="pill" state="operational"></cf-status>
          </div>
        </cf-key-value-list-row>
      </cf-key-value-list>
    </section>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},iu=[`Sample1`,`Sample2`],nu.parameters={...nu.parameters,docs:{...nu.parameters?.docs,source:{originalSource:`{
  "name": "Everything works, and work is planned",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <div class=\\"cf-stack\\">\\n      <p class=\\"cf-eyebrow-label\\">Cloud platform</p>\\n      <h1 class=\\"cf-page-title\\">Service status</h1>\\n      <p class=\\"cf-body-text\\">\\n        Checked at <time datetime=\\"2026-10-30T14:30:00Z\\">14:30 UTC</time>.\\n        Checks run every 5 minutes.\\n      </p>\\n    </div>\\n    <cf-callout variant=\\"success\\" strong heading=\\"All systems are operational\\">\\n      <p>No incidents are open. Planned maintenance is listed below.</p>\\n    </cf-callout>\\n    <div class=\\"cf-grid cf-grid--cols-2 cf-grid--loose\\">\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-section-heading\\">Active incidents</h2>\\n        <p class=\\"cf-body-text\\">No active incidents.</p>\\n      </section>\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-section-heading\\">Planned maintenance</h2>\\n        <cf-card\\n          heading=\\"Portal database upgrade\\"\\n          meta=\\"Saturday, November 14, 2026, 6:00 to 9:00 a.m. UTC\\"\\n        >\\n          <p>\\n            The portal and the request form are unavailable. Running workloads\\n            are not affected.\\n          </p>\\n          <div slot=\\"footer\\" class=\\"cf-cluster cf-cluster--between\\">\\n            <cf-status form=\\"pill\\" state=\\"maintenance\\" label=\\"Scheduled\\"></cf-status>\\n            <a class=\\"cf-link\\" href=\\"#notice\\">Read the maintenance notice</a>\\n          </div>\\n        </cf-card>\\n      </section>\\n    </div>\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Services</h2>\\n      <cf-key-value-list variant=\\"bordered\\">\\n        <cf-key-value-list-row label=\\"Project requests\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Create and manage projects.</span>\\n            <cf-status form=\\"pill\\" state=\\"operational\\"></cf-status>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Approvals\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Review and approve requests.</span>\\n            <cf-status form=\\"pill\\" state=\\"operational\\"></cf-status>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Containers hosting\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Run containers for applications.</span>\\n            <cf-status form=\\"pill\\" state=\\"operational\\"></cf-status>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Cloud VPN\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Connect projects to on-premises networks.</span>\\n            <cf-status form=\\"pill\\" state=\\"operational\\"></cf-status>\\n          </div>\\n        </cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </section>\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Past 90 days</h2>\\n      <cf-status-strip\\n        data-inner=\\"days\\"\\n        label=\\"Project requests, status for the past 90 days\\"\\n      ></cf-status-strip>\\n      <cf-table\\n        data-inner=\\"history\\"\\n        stacked\\n        caption=\\"Uptime and incidents by service, past 90 days\\"\\n        label=\\"Past 90 days, scrollable\\"\\n      ></cf-table>\\n      <a class=\\"cf-link\\" href=\\"#incident-history\\">\\n        View every incident from the past 90 days\\n      </a>\\n    </section>\\n  </div>\\n</div>",
    "innerSettings": {
      "days": {
        "data": [
          {
            "date": "2026-08-02",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-03",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-04",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-05",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-06",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-07",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-08",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-09",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-10",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-11",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-12",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-13",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-14",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-15",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-16",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-17",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-18",
            "status": "degraded",
            "note": "Slow starts for new projects, 09:40 to 11:05 UTC."
          },
          {
            "date": "2026-08-19",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-20",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-21",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-22",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-23",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-24",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-25",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-26",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-27",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-28",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-29",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-30",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-08-31",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-01",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-02",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-03",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-04",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-05",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-06",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-07",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-08",
            "status": "outage",
            "note": "Regional network fault, 02:10 to 04:25 UTC."
          },
          {
            "date": "2026-09-09",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-10",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-11",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-12",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-13",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-14",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-15",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-16",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-17",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-18",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-19",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-20",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-21",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-22",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-23",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-24",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-25",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-26",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-27",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-28",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-29",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-09-30",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-01",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-02",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-03",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-04",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-05",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-06",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-07",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-08",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-09",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-10",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-11",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-12",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-13",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-14",
            "status": "degraded",
            "note": "Elevated error rate, 14:05 to 15:20 UTC."
          },
          {
            "date": "2026-10-15",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-16",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-17",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-18",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-19",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-20",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-21",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-22",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-23",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-24",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-25",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-26",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-27",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-28",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-29",
            "status": "operational",
            "note": ""
          },
          {
            "date": "2026-10-30",
            "status": "operational",
            "note": ""
          }
        ]
      },
      "history": {
        "columns": [
          {
            "label": "Service"
          },
          {
            "label": "Uptime",
            "numeric": true
          },
          {
            "label": "Incidents",
            "numeric": true
          }
        ],
        "rows": [
          [
            "Project requests",
            "99.71%",
            "3"
          ],
          [
            "Approvals",
            "99.93%",
            "1"
          ],
          [
            "Containers hosting",
            "99.88%",
            "2"
          ],
          [
            "Cloud VPN",
            "99.97%",
            "1"
          ]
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
}`,...nu.parameters?.docs?.source}}},ru.parameters={...ru.parameters,docs:{...ru.parameters?.docs,source:{originalSource:`{
  "name": "One service is down",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-stack cf-stack--loose\\">\\n    <div class=\\"cf-stack\\">\\n      <p class=\\"cf-eyebrow-label\\">Cloud platform</p>\\n      <h1 class=\\"cf-page-title\\">Service status</h1>\\n      <p class=\\"cf-body-text\\">\\n        Checked at <time datetime=\\"2026-10-30T14:35:00Z\\">14:35 UTC</time>.\\n        Checks run every 5 minutes.\\n      </p>\\n    </div>\\n    <cf-callout variant=\\"error\\" strong heading=\\"Project requests are down\\">\\n      <p>\\n        1 service is down and 1 service is degraded. Running workloads are not\\n        affected.\\n      </p>\\n    </cf-callout>\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Active incidents</h2>\\n      <cf-card heading=\\"Project requests are failing\\" meta=\\"Since 14:05 UTC\\">\\n        <p>\\n          You cannot create or change projects. Engineers are rolling back a\\n          database change. Next update by 15:15 UTC.\\n        </p>\\n        <div slot=\\"footer\\" class=\\"cf-cluster cf-cluster--between\\">\\n          <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Identified\\"></cf-status>\\n          <a class=\\"cf-link\\" href=\\"#incident\\">Read the incident notice</a>\\n        </div>\\n      </cf-card>\\n    </section>\\n    <section class=\\"cf-stack\\">\\n      <h2 class=\\"cf-section-heading\\">Services</h2>\\n      <cf-key-value-list variant=\\"bordered\\">\\n        <cf-key-value-list-row label=\\"Project requests\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Create and manage projects.</span>\\n            <cf-status form=\\"pill\\" state=\\"outage\\"></cf-status>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Approvals\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Review and approve requests.</span>\\n            <cf-status form=\\"pill\\" state=\\"degraded\\"></cf-status>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Containers hosting\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Run containers for applications.</span>\\n            <cf-status form=\\"pill\\" state=\\"operational\\"></cf-status>\\n          </div>\\n        </cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Cloud VPN\\">\\n          <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n            <span>Connect projects to on-premises networks.</span>\\n            <cf-status form=\\"pill\\" state=\\"operational\\"></cf-status>\\n          </div>\\n        </cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </section>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ru.parameters?.docs?.source}}}})))()}var ou=t({Sample1:()=>cu,Sample2:()=>lu,Sample3:()=>uu,__namedExportsOrder:()=>du,default:()=>su}),su,cu,lu,uu,du;function fu(){return(fu=e((()=>{n(),su={render:r,title:`Examples/Screens/Approval request`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A request on its way from submission through review to a decision: where it stands, who acts next and by when, and what happened so far. A [`card`](?path=/docs/components-cards-card--docs) holds the number with a [`status`](?path=/docs/components-status-status--docs) pill, the stages as a horizontal [`timeline`](?path=/docs/components-data-display-timeline--docs), a [`callout`](?path=/docs/components-callouts-callout--docs) for the next step, and the actions of the requester. The history is a second [`timeline`](?path=/docs/components-data-display-timeline--docs), newest first. The details of the request stand in a [`card`](?path=/docs/components-cards-card--docs) in the side column of a [`grid`](?path=/docs/components-layout-primitives-grid--docs). The page sets the status of each stage and shows the buttons that fit the state; confirm a withdrawal with a `dialog`."}},confection:{guidance:``,components:{},events:[]}}},cu={name:`In review, with the history and the details`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-grid cf-grid--side-end cf-grid--loose">
    <div class="cf-stack cf-stack--loose">
      <cf-card>
        <div class="cf-stack">
          <div class="cf-cluster">
            <span class="cf-caption-text">REQ-2026-0412</span>
            <cf-status form="pill" tone="info" label="In review"></cf-status>
          </div>
          <cf-timeline orientation="horizontal" label="Stages of the request">
            <cf-timeline-event heading="Request" status="success">Submitted October 30, 2026</cf-timeline-event>
            <cf-timeline-event heading="Review" status="info">Marcus Bell is reviewing</cf-timeline-event>
            <cf-timeline-event heading="Decision" status="upcoming">Due November 3, 2026</cf-timeline-event>
            <cf-timeline-event heading="Notification" status="upcoming">
              Email to dana.ortiz.records@example.test
            </cf-timeline-event>
          </cf-timeline>
          <cf-callout variant="neutral" icon="clock" heading="Next step">
            <p>Marcus Bell, platform support team, reviews this request.</p>
            <p>
              <strong>By Tuesday, November 3, 2026</strong>
            </p>
          </cf-callout>
          <div class="cf-cluster">
            <cf-button variant="tertiary">Withdraw request</cf-button>
          </div>
        </div>
      </cf-card>
      <section class="cf-stack">
        <h2 class="cf-section-heading">Activity</h2>
        <cf-timeline label="Activity">
          <cf-timeline-event
            heading="The platform support team assigned Marcus Bell as reviewer."
            time="October 30, 2026"
            datetime="2026-10-30"
          ></cf-timeline-event>
          <cf-timeline-event
            heading="Dana Ortiz submitted the request."
            time="October 30, 2026"
            datetime="2026-10-30"
          ></cf-timeline-event>
          <cf-timeline-event
            heading="Dana Ortiz saved a draft."
            time="October 29, 2026"
            datetime="2026-10-29"
          ></cf-timeline-event>
        </cf-timeline>
      </section>
    </div>
    <cf-card variant="subtle" heading="Request details" heading-level="2">
      <cf-key-value-list layout="stacked">
        <cf-key-value-list-row label="Workload">Storefront platform</cf-key-value-list-row>
        <cf-key-value-list-row label="Environment">Test</cf-key-value-list-row>
        <cf-key-value-list-row label="Monthly budget">$12,000</cf-key-value-list-row>
      </cf-key-value-list>
    </cf-card>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},lu={name:`Returned to the requester`,args:{innerHTML:`<cf-card>
  <div class="cf-stack">
    <div class="cf-cluster">
      <span class="cf-caption-text">REQ-2026-0412</span>
      <cf-status form="pill" tone="warning" label="Returned"></cf-status>
    </div>
    <cf-timeline orientation="horizontal" label="Stages of the request">
      <cf-timeline-event heading="Request" status="success">Submitted October 30, 2026</cf-timeline-event>
      <cf-timeline-event heading="Review" status="success">Reviewed by Marcus Bell</cf-timeline-event>
      <cf-timeline-event heading="Decision" status="warning">Returned November 2, 2026</cf-timeline-event>
      <cf-timeline-event heading="Notification" status="success">Emailed November 2, 2026</cf-timeline-event>
    </cf-timeline>
    <cf-callout variant="neutral" icon="clock" heading="Next step">
      <p>Dana Ortiz edits the request and submits it again.</p>
      <p>
        <strong>By Monday, November 16, 2026</strong>
      </p>
    </cf-callout>
    <div class="cf-cluster">
      <cf-button>Edit and resubmit</cf-button>
    </div>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},uu={name:`A draft`,args:{innerHTML:`<cf-card>
  <div class="cf-stack">
    <div class="cf-cluster">
      <span class="cf-caption-text">REQ-2026-0413</span>
      <cf-status form="pill" tone="neutral" label="Draft"></cf-status>
    </div>
    <cf-timeline orientation="horizontal" label="Stages of the request">
      <cf-timeline-event heading="Request" status="info">Draft saved October 29, 2026</cf-timeline-event>
      <cf-timeline-event heading="Review" status="upcoming">Starts when you submit</cf-timeline-event>
      <cf-timeline-event heading="Decision" status="upcoming">Within 2 business days of submission</cf-timeline-event>
      <cf-timeline-event heading="Notification" status="upcoming">
        Email to dana.ortiz.records@example.test
      </cf-timeline-event>
    </cf-timeline>
    <div class="cf-cluster">
      <cf-button>Submit for approval</cf-button>
      <cf-button variant="tertiary">Delete draft</cf-button>
    </div>
  </div>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},du=[`Sample1`,`Sample2`,`Sample3`],cu.parameters={...cu.parameters,docs:{...cu.parameters?.docs,source:{originalSource:`{
  "name": "In review, with the history and the details",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-grid cf-grid--side-end cf-grid--loose\\">\\n    <div class=\\"cf-stack cf-stack--loose\\">\\n      <cf-card>\\n        <div class=\\"cf-stack\\">\\n          <div class=\\"cf-cluster\\">\\n            <span class=\\"cf-caption-text\\">REQ-2026-0412</span>\\n            <cf-status form=\\"pill\\" tone=\\"info\\" label=\\"In review\\"></cf-status>\\n          </div>\\n          <cf-timeline orientation=\\"horizontal\\" label=\\"Stages of the request\\">\\n            <cf-timeline-event heading=\\"Request\\" status=\\"success\\">Submitted October 30, 2026</cf-timeline-event>\\n            <cf-timeline-event heading=\\"Review\\" status=\\"info\\">Marcus Bell is reviewing</cf-timeline-event>\\n            <cf-timeline-event heading=\\"Decision\\" status=\\"upcoming\\">Due November 3, 2026</cf-timeline-event>\\n            <cf-timeline-event heading=\\"Notification\\" status=\\"upcoming\\">\\n              Email to dana.ortiz.records@example.test\\n            </cf-timeline-event>\\n          </cf-timeline>\\n          <cf-callout variant=\\"neutral\\" icon=\\"clock\\" heading=\\"Next step\\">\\n            <p>Marcus Bell, platform support team, reviews this request.</p>\\n            <p>\\n              <strong>By Tuesday, November 3, 2026</strong>\\n            </p>\\n          </cf-callout>\\n          <div class=\\"cf-cluster\\">\\n            <cf-button variant=\\"tertiary\\">Withdraw request</cf-button>\\n          </div>\\n        </div>\\n      </cf-card>\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-section-heading\\">Activity</h2>\\n        <cf-timeline label=\\"Activity\\">\\n          <cf-timeline-event\\n            heading=\\"The platform support team assigned Marcus Bell as reviewer.\\"\\n            time=\\"October 30, 2026\\"\\n            datetime=\\"2026-10-30\\"\\n          ></cf-timeline-event>\\n          <cf-timeline-event\\n            heading=\\"Dana Ortiz submitted the request.\\"\\n            time=\\"October 30, 2026\\"\\n            datetime=\\"2026-10-30\\"\\n          ></cf-timeline-event>\\n          <cf-timeline-event\\n            heading=\\"Dana Ortiz saved a draft.\\"\\n            time=\\"October 29, 2026\\"\\n            datetime=\\"2026-10-29\\"\\n          ></cf-timeline-event>\\n        </cf-timeline>\\n      </section>\\n    </div>\\n    <cf-card variant=\\"subtle\\" heading=\\"Request details\\" heading-level=\\"2\\">\\n      <cf-key-value-list layout=\\"stacked\\">\\n        <cf-key-value-list-row label=\\"Workload\\">Storefront platform</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Environment\\">Test</cf-key-value-list-row>\\n        <cf-key-value-list-row label=\\"Monthly budget\\">$12,000</cf-key-value-list-row>\\n      </cf-key-value-list>\\n    </cf-card>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...cu.parameters?.docs?.source}}},lu.parameters={...lu.parameters,docs:{...lu.parameters?.docs,source:{originalSource:`{
  "name": "Returned to the requester",
  "args": {
    "innerHTML": "<cf-card>\\n  <div class=\\"cf-stack\\">\\n    <div class=\\"cf-cluster\\">\\n      <span class=\\"cf-caption-text\\">REQ-2026-0412</span>\\n      <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Returned\\"></cf-status>\\n    </div>\\n    <cf-timeline orientation=\\"horizontal\\" label=\\"Stages of the request\\">\\n      <cf-timeline-event heading=\\"Request\\" status=\\"success\\">Submitted October 30, 2026</cf-timeline-event>\\n      <cf-timeline-event heading=\\"Review\\" status=\\"success\\">Reviewed by Marcus Bell</cf-timeline-event>\\n      <cf-timeline-event heading=\\"Decision\\" status=\\"warning\\">Returned November 2, 2026</cf-timeline-event>\\n      <cf-timeline-event heading=\\"Notification\\" status=\\"success\\">Emailed November 2, 2026</cf-timeline-event>\\n    </cf-timeline>\\n    <cf-callout variant=\\"neutral\\" icon=\\"clock\\" heading=\\"Next step\\">\\n      <p>Dana Ortiz edits the request and submits it again.</p>\\n      <p>\\n        <strong>By Monday, November 16, 2026</strong>\\n      </p>\\n    </cf-callout>\\n    <div class=\\"cf-cluster\\">\\n      <cf-button>Edit and resubmit</cf-button>\\n    </div>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...lu.parameters?.docs?.source}}},uu.parameters={...uu.parameters,docs:{...uu.parameters?.docs,source:{originalSource:`{
  "name": "A draft",
  "args": {
    "innerHTML": "<cf-card>\\n  <div class=\\"cf-stack\\">\\n    <div class=\\"cf-cluster\\">\\n      <span class=\\"cf-caption-text\\">REQ-2026-0413</span>\\n      <cf-status form=\\"pill\\" tone=\\"neutral\\" label=\\"Draft\\"></cf-status>\\n    </div>\\n    <cf-timeline orientation=\\"horizontal\\" label=\\"Stages of the request\\">\\n      <cf-timeline-event heading=\\"Request\\" status=\\"info\\">Draft saved October 29, 2026</cf-timeline-event>\\n      <cf-timeline-event heading=\\"Review\\" status=\\"upcoming\\">Starts when you submit</cf-timeline-event>\\n      <cf-timeline-event heading=\\"Decision\\" status=\\"upcoming\\">Within 2 business days of submission</cf-timeline-event>\\n      <cf-timeline-event heading=\\"Notification\\" status=\\"upcoming\\">\\n        Email to dana.ortiz.records@example.test\\n      </cf-timeline-event>\\n    </cf-timeline>\\n    <div class=\\"cf-cluster\\">\\n      <cf-button>Submit for approval</cf-button>\\n      <cf-button variant=\\"tertiary\\">Delete draft</cf-button>\\n    </div>\\n  </div>\\n</cf-card>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...uu.parameters?.docs?.source}}}})))()}var pu=t({Sample1:()=>hu,Sample2:()=>gu,__namedExportsOrder:()=>_u,default:()=>mu}),mu,hu,gu,_u;function ed(){return(ed=e((()=>{n(),mu={render:r,title:`Examples/Screens/Dashboard`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The state of one thing at a glance: a few key figures, then cards that each answer one question and link to the report behind it. The top is a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs) of the [`page-title`](?path=/docs/components-text-styles-page-title--docs) and the controls of the page. The key figures are a [`metric-strip`](?path=/docs/components-data-display-metric-strip--docs). The cards stand in [`grid`](?path=/docs/components-layout-primitives-grid--docs)s with a side column, so that a wide card and a narrow one share a row. Each [`card`](?path=/docs/components-cards-card--docs) says in its `meta` when its data was updated, opens with the one sentence the reader needs, and ends with a link in its footer."}},confection:{guidance:``,components:{},events:[]}}},hu={name:`Key figures and four cards`,args:{innerHTML:`<div class="cf-stack cf-stack--loose">
  <header class="cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight">
      <p class="cf-eyebrow-label">Platform team</p>
      <h1 class="cf-page-title">Platform overview, October 2026</h1>
    </div>
    <cf-button variant="secondary" icon-start="download">Export</cf-button>
  </header>
  <cf-metric-strip period="October 2026, compared with the month before">
    <cf-stat-block
      label="Active projects"
      value="1,284"
      delta="47"
      direction="increase"
      sentiment="positive"
      context="vs. September"
    ></cf-stat-block>
    <cf-stat-block
      label="Monthly cloud spend"
      value="$412K"
      delta="$9K"
      direction="decrease"
      sentiment="positive"
      context="vs. September"
    ></cf-stat-block>
    <cf-stat-block
      label="Open security findings"
      value="47"
      delta="3"
      direction="increase"
      sentiment="negative"
      context="vs. September"
    ></cf-stat-block>
    <cf-stat-block label="Projects over budget" value="4"></cf-stat-block>
  </cf-metric-strip>
  <div class="cf-grid cf-grid--side-end">
    <cf-card
      heading="Spend by team"
      heading-level="2"
      meta="Updated October 30, 2026, 6:00 a.m. UTC"
    >
      <div class="cf-stack">
        <p class="cf-body-text">
          <strong>Operations team is $4,750 over its October budget.</strong>
        </p>
        <cf-table
          data-inner="spend"
          label="Spend by team, October 2026"
          compact
        ></cf-table>
      </div>
      <a slot="footer" class="cf-link" href="#report">View the cost report</a>
    </cf-card>
    <cf-card
      heading="Open security findings"
      heading-level="2"
      meta="Updated October 30, 2026, 6:12 a.m. UTC"
    >
      <div class="cf-stack">
        <p class="cf-body-text">
          <strong>13 of 47 open findings are critical or high.</strong>
        </p>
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
          variant="default"
          size="sm"
        ></cf-progress-bar>
        <cf-progress-bar
          label="Low"
          value="13"
          max="47"
          value-text="13 findings"
          variant="default"
          size="sm"
        ></cf-progress-bar>
      </div>
      <a slot="footer" class="cf-link" href="#report">Review findings</a>
    </cf-card>
  </div>
  <div class="cf-grid cf-grid--side-start">
    <cf-card
      heading="Project requests"
      heading-level="2"
      meta="Updated October 30, 2026, 7:45 a.m. UTC"
    >
      <div class="cf-stack">
        <p class="cf-body-text">
          <strong>9 requests wait for approval.</strong>
        </p>
        <div class="cf-grid cf-grid--cols-2">
          <cf-stat-block label="Waiting for approval" value="9"></cf-stat-block>
          <cf-stat-block label="Approved in October" value="63"></cf-stat-block>
          <cf-stat-block label="Declined in October" value="2"></cf-stat-block>
          <cf-stat-block label="Days to approve" value="1.8"></cf-stat-block>
        </div>
      </div>
      <a slot="footer" class="cf-link" href="#report">Open the queue</a>
    </cf-card>
    <cf-card
      heading="Landing zone compliance"
      heading-level="2"
      meta="Updated October 30, 2026, 5:30 a.m. UTC"
    >
      <div class="cf-stack">
        <p class="cf-body-text">
          <strong>
            103 of 1,284 projects miss at least 1 baseline control.
          </strong>
        </p>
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
      </div>
      <a slot="footer" class="cf-link" href="#report">
        See which controls fail
      </a>
    </cf-card>
  </div>
</div>`,innerSettings:{spend:{columns:[{label:`Team`},{label:`Spend`,numeric:!0},{label:`Budget`,numeric:!0},{label:`Status`}],rows:[[`Data team`,`$98,430`,`$105,000`,{text:`Near the limit`,tone:`warning`}],[`Operations team`,`$82,750`,`$78,000`,{text:`Over budget`,tone:`error`}],[`Records team`,`$74,200`,`$90,000`,{text:`On track`,tone:`success`}],[`Storefront team`,`$61,980`,`$80,000`,{text:`On track`,tone:`success`}]]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},gu={name:`Two cards without key figures`,args:{innerHTML:`<div class="cf-stack cf-stack--loose">
  <header class="cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight">
      <p class="cf-eyebrow-label">Platform team</p>
      <h1 class="cf-page-title">Security overview, October 2026</h1>
    </div>
  </header>
  <div class="cf-grid cf-grid--cols-2">
    <cf-card
      heading="Open security findings"
      heading-level="2"
      meta="Updated October 30, 2026, 6:12 a.m. UTC"
    >
      <div class="cf-stack">
        <p class="cf-body-text">
          <strong>13 of 47 open findings are critical or high.</strong>
        </p>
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
          variant="default"
          size="sm"
        ></cf-progress-bar>
        <cf-progress-bar
          label="Low"
          value="13"
          max="47"
          value-text="13 findings"
          variant="default"
          size="sm"
        ></cf-progress-bar>
      </div>
      <a slot="footer" class="cf-link" href="#report">Review findings</a>
    </cf-card>
    <cf-card
      heading="Access reviews"
      heading-level="2"
      meta="Updated October 30, 2026, 6:30 a.m. UTC"
    >
      <div class="cf-stack">
        <p class="cf-body-text">
          <strong>
            2 of 19 business units have not finished the review of October.
          </strong>
        </p>
        <cf-progress-bar
          label="Reviews finished"
          value="17"
          max="19"
          value-text="17 of 19"
          variant="default"
          size="sm"
        ></cf-progress-bar>
      </div>
      <a slot="footer" class="cf-link" href="#report">See the reviews</a>
    </cf-card>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},_u=[`Sample1`,`Sample2`],hu.parameters={...hu.parameters,docs:{...hu.parameters?.docs,source:{originalSource:`{
  "name": "Key figures and four cards",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--loose\\">\\n  <header class=\\"cf-cluster cf-cluster--between\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-eyebrow-label\\">Platform team</p>\\n      <h1 class=\\"cf-page-title\\">Platform overview, October 2026</h1>\\n    </div>\\n    <cf-button variant=\\"secondary\\" icon-start=\\"download\\">Export</cf-button>\\n  </header>\\n  <cf-metric-strip period=\\"October 2026, compared with the month before\\">\\n    <cf-stat-block\\n      label=\\"Active projects\\"\\n      value=\\"1,284\\"\\n      delta=\\"47\\"\\n      direction=\\"increase\\"\\n      sentiment=\\"positive\\"\\n      context=\\"vs. September\\"\\n    ></cf-stat-block>\\n    <cf-stat-block\\n      label=\\"Monthly cloud spend\\"\\n      value=\\"$412K\\"\\n      delta=\\"$9K\\"\\n      direction=\\"decrease\\"\\n      sentiment=\\"positive\\"\\n      context=\\"vs. September\\"\\n    ></cf-stat-block>\\n    <cf-stat-block\\n      label=\\"Open security findings\\"\\n      value=\\"47\\"\\n      delta=\\"3\\"\\n      direction=\\"increase\\"\\n      sentiment=\\"negative\\"\\n      context=\\"vs. September\\"\\n    ></cf-stat-block>\\n    <cf-stat-block label=\\"Projects over budget\\" value=\\"4\\"></cf-stat-block>\\n  </cf-metric-strip>\\n  <div class=\\"cf-grid cf-grid--side-end\\">\\n    <cf-card\\n      heading=\\"Spend by team\\"\\n      heading-level=\\"2\\"\\n      meta=\\"Updated October 30, 2026, 6:00 a.m. UTC\\"\\n    >\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-body-text\\">\\n          <strong>Operations team is $4,750 over its October budget.</strong>\\n        </p>\\n        <cf-table\\n          data-inner=\\"spend\\"\\n          label=\\"Spend by team, October 2026\\"\\n          compact\\n        ></cf-table>\\n      </div>\\n      <a slot=\\"footer\\" class=\\"cf-link\\" href=\\"#report\\">View the cost report</a>\\n    </cf-card>\\n    <cf-card\\n      heading=\\"Open security findings\\"\\n      heading-level=\\"2\\"\\n      meta=\\"Updated October 30, 2026, 6:12 a.m. UTC\\"\\n    >\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-body-text\\">\\n          <strong>13 of 47 open findings are critical or high.</strong>\\n        </p>\\n        <cf-progress-bar\\n          label=\\"Critical\\"\\n          value=\\"2\\"\\n          max=\\"47\\"\\n          value-text=\\"2 findings\\"\\n          variant=\\"error\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n        <cf-progress-bar\\n          label=\\"High\\"\\n          value=\\"11\\"\\n          max=\\"47\\"\\n          value-text=\\"11 findings\\"\\n          variant=\\"error\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n        <cf-progress-bar\\n          label=\\"Medium\\"\\n          value=\\"21\\"\\n          max=\\"47\\"\\n          value-text=\\"21 findings\\"\\n          variant=\\"default\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n        <cf-progress-bar\\n          label=\\"Low\\"\\n          value=\\"13\\"\\n          max=\\"47\\"\\n          value-text=\\"13 findings\\"\\n          variant=\\"default\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n      </div>\\n      <a slot=\\"footer\\" class=\\"cf-link\\" href=\\"#report\\">Review findings</a>\\n    </cf-card>\\n  </div>\\n  <div class=\\"cf-grid cf-grid--side-start\\">\\n    <cf-card\\n      heading=\\"Project requests\\"\\n      heading-level=\\"2\\"\\n      meta=\\"Updated October 30, 2026, 7:45 a.m. UTC\\"\\n    >\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-body-text\\">\\n          <strong>9 requests wait for approval.</strong>\\n        </p>\\n        <div class=\\"cf-grid cf-grid--cols-2\\">\\n          <cf-stat-block label=\\"Waiting for approval\\" value=\\"9\\"></cf-stat-block>\\n          <cf-stat-block label=\\"Approved in October\\" value=\\"63\\"></cf-stat-block>\\n          <cf-stat-block label=\\"Declined in October\\" value=\\"2\\"></cf-stat-block>\\n          <cf-stat-block label=\\"Days to approve\\" value=\\"1.8\\"></cf-stat-block>\\n        </div>\\n      </div>\\n      <a slot=\\"footer\\" class=\\"cf-link\\" href=\\"#report\\">Open the queue</a>\\n    </cf-card>\\n    <cf-card\\n      heading=\\"Landing zone compliance\\"\\n      heading-level=\\"2\\"\\n      meta=\\"Updated October 30, 2026, 5:30 a.m. UTC\\"\\n    >\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-body-text\\">\\n          <strong>\\n            103 of 1,284 projects miss at least 1 baseline control.\\n          </strong>\\n        </p>\\n        <cf-progress-bar\\n          label=\\"Audit logging enabled\\"\\n          value=\\"1262\\"\\n          max=\\"1284\\"\\n          value-text=\\"1,262 of 1,284\\"\\n          variant=\\"success\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n        <cf-progress-bar\\n          label=\\"Organization policies applied\\"\\n          value=\\"1219\\"\\n          max=\\"1284\\"\\n          value-text=\\"1,219 of 1,284\\"\\n          variant=\\"success\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n        <cf-progress-bar\\n          label=\\"Network baseline met\\"\\n          value=\\"1181\\"\\n          max=\\"1284\\"\\n          value-text=\\"1,181 of 1,284\\"\\n          variant=\\"success\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n      </div>\\n      <a slot=\\"footer\\" class=\\"cf-link\\" href=\\"#report\\">\\n        See which controls fail\\n      </a>\\n    </cf-card>\\n  </div>\\n</div>",
    "innerSettings": {
      "spend": {
        "columns": [
          {
            "label": "Team"
          },
          {
            "label": "Spend",
            "numeric": true
          },
          {
            "label": "Budget",
            "numeric": true
          },
          {
            "label": "Status"
          }
        ],
        "rows": [
          [
            "Data team",
            "$98,430",
            "$105,000",
            {
              "text": "Near the limit",
              "tone": "warning"
            }
          ],
          [
            "Operations team",
            "$82,750",
            "$78,000",
            {
              "text": "Over budget",
              "tone": "error"
            }
          ],
          [
            "Records team",
            "$74,200",
            "$90,000",
            {
              "text": "On track",
              "tone": "success"
            }
          ],
          [
            "Storefront team",
            "$61,980",
            "$80,000",
            {
              "text": "On track",
              "tone": "success"
            }
          ]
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
}`,...hu.parameters?.docs?.source}}},gu.parameters={...gu.parameters,docs:{...gu.parameters?.docs,source:{originalSource:`{
  "name": "Two cards without key figures",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--loose\\">\\n  <header class=\\"cf-cluster cf-cluster--between\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <p class=\\"cf-eyebrow-label\\">Platform team</p>\\n      <h1 class=\\"cf-page-title\\">Security overview, October 2026</h1>\\n    </div>\\n  </header>\\n  <div class=\\"cf-grid cf-grid--cols-2\\">\\n    <cf-card\\n      heading=\\"Open security findings\\"\\n      heading-level=\\"2\\"\\n      meta=\\"Updated October 30, 2026, 6:12 a.m. UTC\\"\\n    >\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-body-text\\">\\n          <strong>13 of 47 open findings are critical or high.</strong>\\n        </p>\\n        <cf-progress-bar\\n          label=\\"Critical\\"\\n          value=\\"2\\"\\n          max=\\"47\\"\\n          value-text=\\"2 findings\\"\\n          variant=\\"error\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n        <cf-progress-bar\\n          label=\\"High\\"\\n          value=\\"11\\"\\n          max=\\"47\\"\\n          value-text=\\"11 findings\\"\\n          variant=\\"error\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n        <cf-progress-bar\\n          label=\\"Medium\\"\\n          value=\\"21\\"\\n          max=\\"47\\"\\n          value-text=\\"21 findings\\"\\n          variant=\\"default\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n        <cf-progress-bar\\n          label=\\"Low\\"\\n          value=\\"13\\"\\n          max=\\"47\\"\\n          value-text=\\"13 findings\\"\\n          variant=\\"default\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n      </div>\\n      <a slot=\\"footer\\" class=\\"cf-link\\" href=\\"#report\\">Review findings</a>\\n    </cf-card>\\n    <cf-card\\n      heading=\\"Access reviews\\"\\n      heading-level=\\"2\\"\\n      meta=\\"Updated October 30, 2026, 6:30 a.m. UTC\\"\\n    >\\n      <div class=\\"cf-stack\\">\\n        <p class=\\"cf-body-text\\">\\n          <strong>\\n            2 of 19 business units have not finished the review of October.\\n          </strong>\\n        </p>\\n        <cf-progress-bar\\n          label=\\"Reviews finished\\"\\n          value=\\"17\\"\\n          max=\\"19\\"\\n          value-text=\\"17 of 19\\"\\n          variant=\\"default\\"\\n          size=\\"sm\\"\\n        ></cf-progress-bar>\\n      </div>\\n      <a slot=\\"footer\\" class=\\"cf-link\\" href=\\"#report\\">See the reviews</a>\\n    </cf-card>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...gu.parameters?.docs?.source}}}})))()}var td=t({Sample1:()=>rd,Sample2:()=>id,__namedExportsOrder:()=>ad,default:()=>nd}),nd,rd,id,ad;function od(){return(od=e((()=>{n(),nd={render:r,title:`Examples/Screens/Review decision`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The screen where a reviewer reads a request and its evidence, records one decision with a reason, and submits it. A [`grid`](?path=/docs/components-layout-primitives-grid--docs) with a side column holds the request and the checks as two [`key-value-list`](?path=/docs/components-content-key-value-list--docs)s, each check with a [`status`](?path=/docs/components-status-status--docs) pill, beside a [`card`](?path=/docs/components-cards-card--docs) with the form: a [`radio-group`](?path=/docs/components-inputs-radio-group--docs), a [`textarea`](?path=/docs/components-inputs-textarea--docs) and a button. After the decision, a [`callout`](?path=/docs/components-callouts-callout--docs) takes the place of the card and says what happens next. The page keeps the choice and the reason, and swaps the card for the callout."}},confection:{guidance:``,components:{},events:[]}}},rd={name:`The request and its evidence beside the decision`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-grid cf-grid--side-end cf-grid--loose">
    <div class="cf-stack cf-stack--loose">
      <section class="cf-stack">
        <h2 class="cf-section-heading">Request summary</h2>
        <cf-key-value-list variant="bordered">
          <cf-key-value-list-row label="Request">REQ-2026-0412</cf-key-value-list-row>
          <cf-key-value-list-row label="Asks for">A new Test project, storefront-test</cf-key-value-list-row>
          <cf-key-value-list-row label="Requested by">Dana Ortiz</cf-key-value-list-row>
          <cf-key-value-list-row label="Monthly budget">$12,000</cf-key-value-list-row>
          <cf-key-value-list-row label="Submitted">October 30, 2026</cf-key-value-list-row>
        </cf-key-value-list>
      </section>
      <section class="cf-stack">
        <h2 class="cf-section-heading">Evidence</h2>
        <cf-key-value-list variant="bordered">
          <cf-key-value-list-row label="Budget code">
            <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
              <span>Code 2410-REC-8812 is active for fiscal year 2027.</span>
              <cf-status form="pill" tone="success" label="Passed"></cf-status>
            </div>
          </cf-key-value-list-row>
          <cf-key-value-list-row label="Project name">
            <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
              <span>storefront-test follows the naming standard.</span>
              <cf-status form="pill" tone="success" label="Passed"></cf-status>
            </div>
          </cf-key-value-list-row>
          <cf-key-value-list-row label="Finance approval">
            <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
              <span>Signed by Priya Nair, October 29, 2026.</span>
              <cf-status form="pill" tone="success" label="Attached"></cf-status>
            </div>
          </cf-key-value-list-row>
          <cf-key-value-list-row label="Network exposure">
            <div class="cf-cluster cf-cluster--between cf-cluster--nowrap">
              <span>
                1 service requests a public address. The policy allows this only
                with an exception.
              </span>
              <cf-status form="pill" tone="warning" label="Needs attention"></cf-status>
            </div>
          </cf-key-value-list-row>
        </cf-key-value-list>
      </section>
    </div>
    <cf-card heading="Your decision" heading-level="2">
      <cf-form>
        <form novalidate class="cf-stack">
          <cf-radio-group
            data-inner="decision"
            name="decision"
            label="Decision"
            required
          ></cf-radio-group>
          <cf-textarea
            name="reason"
            label="Reason for the requester"
            hint="Say what must change."
            rows="4"
          ></cf-textarea>
          <div class="cf-cluster">
            <cf-button type="submit">Submit decision</cf-button>
          </div>
        </form>
      </cf-form>
    </cf-card>
  </div>
</div>`,innerSettings:{decision:{options:[{value:`approve`,label:`Approve`,hint:`The platform team creates the project within 2 business days.`},{value:`return`,label:`Return for changes`,hint:`The requester edits the request and submits it again.`},{value:`reject`,label:`Reject`,hint:`The request is closed.`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},id={name:`After the decision`,args:{innerHTML:`<div class="cf-container cf-container--flush">
  <div class="cf-grid cf-grid--side-end cf-grid--loose">
    <div class="cf-stack cf-stack--loose">
      <section class="cf-stack">
        <h2 class="cf-section-heading">Request summary</h2>
        <cf-key-value-list variant="bordered">
          <cf-key-value-list-row label="Request">REQ-2026-0412</cf-key-value-list-row>
          <cf-key-value-list-row label="Asks for">A new Test project, storefront-test</cf-key-value-list-row>
          <cf-key-value-list-row label="Requested by">Dana Ortiz</cf-key-value-list-row>
          <cf-key-value-list-row label="Monthly budget">$12,000</cf-key-value-list-row>
          <cf-key-value-list-row label="Submitted">October 30, 2026</cf-key-value-list-row>
        </cf-key-value-list>
      </section>
    </div>
    <cf-callout
      variant="warning"
      heading="Request REQ-2026-0412 is returned"
      live
    >
      <p>
        Dana Ortiz receives an email with your reason and can submit the request
        again by Monday, November 16, 2026.
      </p>
      <cf-button slot="actions" variant="secondary" href="#approvals">Back to approvals</cf-button>
    </cf-callout>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ad=[`Sample1`,`Sample2`],rd.parameters={...rd.parameters,docs:{...rd.parameters?.docs,source:{originalSource:`{
  "name": "The request and its evidence beside the decision",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-grid cf-grid--side-end cf-grid--loose\\">\\n    <div class=\\"cf-stack cf-stack--loose\\">\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-section-heading\\">Request summary</h2>\\n        <cf-key-value-list variant=\\"bordered\\">\\n          <cf-key-value-list-row label=\\"Request\\">REQ-2026-0412</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Asks for\\">A new Test project, storefront-test</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Requested by\\">Dana Ortiz</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Monthly budget\\">$12,000</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Submitted\\">October 30, 2026</cf-key-value-list-row>\\n        </cf-key-value-list>\\n      </section>\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-section-heading\\">Evidence</h2>\\n        <cf-key-value-list variant=\\"bordered\\">\\n          <cf-key-value-list-row label=\\"Budget code\\">\\n            <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n              <span>Code 2410-REC-8812 is active for fiscal year 2027.</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"Passed\\"></cf-status>\\n            </div>\\n          </cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Project name\\">\\n            <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n              <span>storefront-test follows the naming standard.</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"Passed\\"></cf-status>\\n            </div>\\n          </cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Finance approval\\">\\n            <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n              <span>Signed by Priya Nair, October 29, 2026.</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"Attached\\"></cf-status>\\n            </div>\\n          </cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Network exposure\\">\\n            <div class=\\"cf-cluster cf-cluster--between cf-cluster--nowrap\\">\\n              <span>\\n                1 service requests a public address. The policy allows this only\\n                with an exception.\\n              </span>\\n              <cf-status form=\\"pill\\" tone=\\"warning\\" label=\\"Needs attention\\"></cf-status>\\n            </div>\\n          </cf-key-value-list-row>\\n        </cf-key-value-list>\\n      </section>\\n    </div>\\n    <cf-card heading=\\"Your decision\\" heading-level=\\"2\\">\\n      <cf-form>\\n        <form novalidate class=\\"cf-stack\\">\\n          <cf-radio-group\\n            data-inner=\\"decision\\"\\n            name=\\"decision\\"\\n            label=\\"Decision\\"\\n            required\\n          ></cf-radio-group>\\n          <cf-textarea\\n            name=\\"reason\\"\\n            label=\\"Reason for the requester\\"\\n            hint=\\"Say what must change.\\"\\n            rows=\\"4\\"\\n          ></cf-textarea>\\n          <div class=\\"cf-cluster\\">\\n            <cf-button type=\\"submit\\">Submit decision</cf-button>\\n          </div>\\n        </form>\\n      </cf-form>\\n    </cf-card>\\n  </div>\\n</div>",
    "innerSettings": {
      "decision": {
        "options": [
          {
            "value": "approve",
            "label": "Approve",
            "hint": "The platform team creates the project within 2 business days."
          },
          {
            "value": "return",
            "label": "Return for changes",
            "hint": "The requester edits the request and submits it again."
          },
          {
            "value": "reject",
            "label": "Reject",
            "hint": "The request is closed."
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
}`,...rd.parameters?.docs?.source}}},id.parameters={...id.parameters,docs:{...id.parameters?.docs,source:{originalSource:`{
  "name": "After the decision",
  "args": {
    "innerHTML": "<div class=\\"cf-container cf-container--flush\\">\\n  <div class=\\"cf-grid cf-grid--side-end cf-grid--loose\\">\\n    <div class=\\"cf-stack cf-stack--loose\\">\\n      <section class=\\"cf-stack\\">\\n        <h2 class=\\"cf-section-heading\\">Request summary</h2>\\n        <cf-key-value-list variant=\\"bordered\\">\\n          <cf-key-value-list-row label=\\"Request\\">REQ-2026-0412</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Asks for\\">A new Test project, storefront-test</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Requested by\\">Dana Ortiz</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Monthly budget\\">$12,000</cf-key-value-list-row>\\n          <cf-key-value-list-row label=\\"Submitted\\">October 30, 2026</cf-key-value-list-row>\\n        </cf-key-value-list>\\n      </section>\\n    </div>\\n    <cf-callout\\n      variant=\\"warning\\"\\n      heading=\\"Request REQ-2026-0412 is returned\\"\\n      live\\n    >\\n      <p>\\n        Dana Ortiz receives an email with your reason and can submit the request\\n        again by Monday, November 16, 2026.\\n      </p>\\n      <cf-button slot=\\"actions\\" variant=\\"secondary\\" href=\\"#approvals\\">Back to approvals</cf-button>\\n    </cf-callout>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...id.parameters?.docs?.source}}}})))()}var sd=t({Sample1:()=>ld,Sample2:()=>ud,Sample3:()=>dd,__namedExportsOrder:()=>fd,default:()=>cd}),cd,ld,ud,dd,fd;function pd(){return(pd=e((()=>{n(),cd={render:r,title:`Examples/Screens/Settings screen`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The settings of one thing in groups, with a menu at the side and one group showing at a time. It is [`tabs`](?path=/docs/components-navigation-tabs--docs) with the tabs down the side: each panel has a label and an icon, and choosing a tab shows its group. A group opens with a [`section-heading`](?path=/docs/components-text-styles-section-heading--docs) and a line of [`caption-text`](?path=/docs/components-text-styles-caption-text--docs). A setting that saves at once is a [`switch`](?path=/docs/components-inputs-switch--docs). Settings that save together stand in a [`form`](?path=/docs/components-inputs-form--docs) with its buttons under a [`divider`](?path=/docs/components-content-divider--docs) and an [`inline-message`](?path=/docs/components-feedback-inline-message--docs) that says whether there are unsaved changes. An action that cannot be undone is a row with its consequence in words and a secondary button, and the page asks again in a dialog."}},confection:{guidance:``,components:{},events:[]}}},ld={name:`Switches that save at once`,args:{innerHTML:`<cf-tabs orientation="vertical" label="Project settings" selected="0">
  <cf-tabs-panel label="Notifications" icon-start="bell">
    <div class="cf-stack">
      <header class="cf-stack cf-stack--tight">
        <h2 class="cf-section-heading">Notifications</h2>
        <p class="cf-caption-text">Each switch saves when you change it.</p>
      </header>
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
    </div>
  </cf-tabs-panel>
  <cf-tabs-panel label="Budget alerts" icon-start="chart">
    <cf-form>
      <form novalidate class="cf-stack">
        <header class="cf-stack cf-stack--tight">
          <h2 class="cf-section-heading">Budget alerts</h2>
          <p class="cf-caption-text">
            The platform team sends an alert to these addresses when spend
            reaches the threshold in a month.
          </p>
        </header>
        <cf-text-input
          name="budget"
          label="Monthly budget"
          prefix-text="$"
          inputmode="numeric"
          width="md"
          hint="In whole dollars."
          value="60000"
        ></cf-text-input>
        <cf-select
          name="threshold"
          label="Send an alert when spend reaches"
          data-inner="threshold"
          value="90"
        ></cf-select>
        <cf-text-input
          name="to"
          label="Send alerts to"
          hint="Use a group address."
          value="storefront-owners@example.test"
        ></cf-text-input>
        <hr class="cf-divider">
        <div class="cf-cluster">
          <cf-button type="submit">Save budget alerts</cf-button>
          <cf-button variant="tertiary">Cancel</cf-button>
          <cf-inline-message plain live="status">You have unsaved changes.</cf-inline-message>
        </div>
      </form>
    </cf-form>
  </cf-tabs-panel>
  <cf-tabs-panel label="Project defaults" icon-start="settings">
    <cf-form>
      <form novalidate class="cf-stack">
        <header class="cf-stack cf-stack--tight">
          <h2 class="cf-section-heading">Project defaults</h2>
          <p class="cf-caption-text">
            New resources start with these settings.
          </p>
        </header>
        <cf-select
          name="region"
          label="Default region"
          data-inner="region"
          value="region-one"
        ></cf-select>
        <cf-checkbox
          name="approval"
          label="Require approval before changes to production"
          hint="A project owner approves each change before it applies."
          checked
        ></cf-checkbox>
        <hr class="cf-divider">
        <div class="cf-cluster">
          <cf-button type="submit">Save project defaults</cf-button>
          <cf-button variant="tertiary">Cancel</cf-button>
          <cf-inline-message variant="success" plain live="status">Project defaults saved.</cf-inline-message>
        </div>
      </form>
    </cf-form>
  </cf-tabs-panel>
  <cf-tabs-panel label="Irreversible actions" icon-start="warning">
    <div class="cf-stack">
      <header class="cf-stack cf-stack--tight">
        <h2 class="cf-section-heading">Irreversible actions</h2>
        <p class="cf-caption-text">
          These actions affect every user of the project. Only project owners
          can use them.
        </p>
      </header>
      <div class="cf-cluster cf-cluster--between">
        <div class="cf-stack cf-stack--tight">
          <strong>Archive this project</strong><span class="cf-caption-text">The
          project becomes read only. You can restore it within 90 days.</span>
        </div>
        <cf-button variant="secondary" icon-start="document">Archive project</cf-button>
      </div>
      <hr class="cf-divider">
      <div class="cf-cluster cf-cluster--between">
        <div class="cf-stack cf-stack--tight">
          <strong>Delete this project</strong><span class="cf-caption-text">The
          project and all of its resources are removed after 30 days.</span>
        </div>
        <cf-button variant="secondary" icon-start="trash">Delete project</cf-button>
      </div>
    </div>
  </cf-tabs-panel>
</cf-tabs>`,innerSettings:{threshold:{options:[{value:`50`,label:`50 percent of the budget`},{value:`80`,label:`80 percent of the budget`},{value:`90`,label:`90 percent of the budget`},{value:`100`,label:`100 percent of the budget`}]},region:{options:[{value:`region-one`,label:`Region one`},{value:`region-two`,label:`Region two`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ud={name:`A form with unsaved changes`,args:{innerHTML:`<cf-tabs orientation="vertical" label="Project settings" selected="1">
  <cf-tabs-panel label="Notifications" icon-start="bell">
    <div class="cf-stack">
      <header class="cf-stack cf-stack--tight">
        <h2 class="cf-section-heading">Notifications</h2>
        <p class="cf-caption-text">Each switch saves when you change it.</p>
      </header>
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
    </div>
  </cf-tabs-panel>
  <cf-tabs-panel label="Budget alerts" icon-start="chart">
    <cf-form>
      <form novalidate class="cf-stack">
        <header class="cf-stack cf-stack--tight">
          <h2 class="cf-section-heading">Budget alerts</h2>
          <p class="cf-caption-text">
            The platform team sends an alert to these addresses when spend
            reaches the threshold in a month.
          </p>
        </header>
        <cf-text-input
          name="budget"
          label="Monthly budget"
          prefix-text="$"
          inputmode="numeric"
          width="md"
          hint="In whole dollars."
          value="60000"
        ></cf-text-input>
        <cf-select
          name="threshold"
          label="Send an alert when spend reaches"
          data-inner="threshold"
          value="90"
        ></cf-select>
        <cf-text-input
          name="to"
          label="Send alerts to"
          hint="Use a group address."
          value="storefront-owners@example.test"
        ></cf-text-input>
        <hr class="cf-divider">
        <div class="cf-cluster">
          <cf-button type="submit">Save budget alerts</cf-button>
          <cf-button variant="tertiary">Cancel</cf-button>
          <cf-inline-message plain live="status">You have unsaved changes.</cf-inline-message>
        </div>
      </form>
    </cf-form>
  </cf-tabs-panel>
  <cf-tabs-panel label="Project defaults" icon-start="settings">
    <cf-form>
      <form novalidate class="cf-stack">
        <header class="cf-stack cf-stack--tight">
          <h2 class="cf-section-heading">Project defaults</h2>
          <p class="cf-caption-text">
            New resources start with these settings.
          </p>
        </header>
        <cf-select
          name="region"
          label="Default region"
          data-inner="region"
          value="region-one"
        ></cf-select>
        <cf-checkbox
          name="approval"
          label="Require approval before changes to production"
          hint="A project owner approves each change before it applies."
          checked
        ></cf-checkbox>
        <hr class="cf-divider">
        <div class="cf-cluster">
          <cf-button type="submit">Save project defaults</cf-button>
          <cf-button variant="tertiary">Cancel</cf-button>
          <cf-inline-message variant="success" plain live="status">Project defaults saved.</cf-inline-message>
        </div>
      </form>
    </cf-form>
  </cf-tabs-panel>
  <cf-tabs-panel label="Irreversible actions" icon-start="warning">
    <div class="cf-stack">
      <header class="cf-stack cf-stack--tight">
        <h2 class="cf-section-heading">Irreversible actions</h2>
        <p class="cf-caption-text">
          These actions affect every user of the project. Only project owners
          can use them.
        </p>
      </header>
      <div class="cf-cluster cf-cluster--between">
        <div class="cf-stack cf-stack--tight">
          <strong>Archive this project</strong><span class="cf-caption-text">The
          project becomes read only. You can restore it within 90 days.</span>
        </div>
        <cf-button variant="secondary" icon-start="document">Archive project</cf-button>
      </div>
      <hr class="cf-divider">
      <div class="cf-cluster cf-cluster--between">
        <div class="cf-stack cf-stack--tight">
          <strong>Delete this project</strong><span class="cf-caption-text">The
          project and all of its resources are removed after 30 days.</span>
        </div>
        <cf-button variant="secondary" icon-start="trash">Delete project</cf-button>
      </div>
    </div>
  </cf-tabs-panel>
</cf-tabs>`,innerSettings:{threshold:{options:[{value:`50`,label:`50 percent of the budget`},{value:`80`,label:`80 percent of the budget`},{value:`90`,label:`90 percent of the budget`},{value:`100`,label:`100 percent of the budget`}]},region:{options:[{value:`region-one`,label:`Region one`},{value:`region-two`,label:`Region two`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dd={name:`Actions that cannot be undone`,args:{innerHTML:`<cf-tabs orientation="vertical" label="Project settings" selected="3">
  <cf-tabs-panel label="Notifications" icon-start="bell">
    <div class="cf-stack">
      <header class="cf-stack cf-stack--tight">
        <h2 class="cf-section-heading">Notifications</h2>
        <p class="cf-caption-text">Each switch saves when you change it.</p>
      </header>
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
    </div>
  </cf-tabs-panel>
  <cf-tabs-panel label="Budget alerts" icon-start="chart">
    <cf-form>
      <form novalidate class="cf-stack">
        <header class="cf-stack cf-stack--tight">
          <h2 class="cf-section-heading">Budget alerts</h2>
          <p class="cf-caption-text">
            The platform team sends an alert to these addresses when spend
            reaches the threshold in a month.
          </p>
        </header>
        <cf-text-input
          name="budget"
          label="Monthly budget"
          prefix-text="$"
          inputmode="numeric"
          width="md"
          hint="In whole dollars."
          value="60000"
        ></cf-text-input>
        <cf-select
          name="threshold"
          label="Send an alert when spend reaches"
          data-inner="threshold"
          value="90"
        ></cf-select>
        <cf-text-input
          name="to"
          label="Send alerts to"
          hint="Use a group address."
          value="storefront-owners@example.test"
        ></cf-text-input>
        <hr class="cf-divider">
        <div class="cf-cluster">
          <cf-button type="submit">Save budget alerts</cf-button>
          <cf-button variant="tertiary">Cancel</cf-button>
          <cf-inline-message plain live="status">You have unsaved changes.</cf-inline-message>
        </div>
      </form>
    </cf-form>
  </cf-tabs-panel>
  <cf-tabs-panel label="Project defaults" icon-start="settings">
    <cf-form>
      <form novalidate class="cf-stack">
        <header class="cf-stack cf-stack--tight">
          <h2 class="cf-section-heading">Project defaults</h2>
          <p class="cf-caption-text">
            New resources start with these settings.
          </p>
        </header>
        <cf-select
          name="region"
          label="Default region"
          data-inner="region"
          value="region-one"
        ></cf-select>
        <cf-checkbox
          name="approval"
          label="Require approval before changes to production"
          hint="A project owner approves each change before it applies."
          checked
        ></cf-checkbox>
        <hr class="cf-divider">
        <div class="cf-cluster">
          <cf-button type="submit">Save project defaults</cf-button>
          <cf-button variant="tertiary">Cancel</cf-button>
          <cf-inline-message variant="success" plain live="status">Project defaults saved.</cf-inline-message>
        </div>
      </form>
    </cf-form>
  </cf-tabs-panel>
  <cf-tabs-panel label="Irreversible actions" icon-start="warning">
    <div class="cf-stack">
      <header class="cf-stack cf-stack--tight">
        <h2 class="cf-section-heading">Irreversible actions</h2>
        <p class="cf-caption-text">
          These actions affect every user of the project. Only project owners
          can use them.
        </p>
      </header>
      <div class="cf-cluster cf-cluster--between">
        <div class="cf-stack cf-stack--tight">
          <strong>Archive this project</strong><span class="cf-caption-text">The
          project becomes read only. You can restore it within 90 days.</span>
        </div>
        <cf-button variant="secondary" icon-start="document">Archive project</cf-button>
      </div>
      <hr class="cf-divider">
      <div class="cf-cluster cf-cluster--between">
        <div class="cf-stack cf-stack--tight">
          <strong>Delete this project</strong><span class="cf-caption-text">The
          project and all of its resources are removed after 30 days.</span>
        </div>
        <cf-button variant="secondary" icon-start="trash">Delete project</cf-button>
      </div>
    </div>
  </cf-tabs-panel>
</cf-tabs>`,innerSettings:{threshold:{options:[{value:`50`,label:`50 percent of the budget`},{value:`80`,label:`80 percent of the budget`},{value:`90`,label:`90 percent of the budget`},{value:`100`,label:`100 percent of the budget`}]},region:{options:[{value:`region-one`,label:`Region one`},{value:`region-two`,label:`Region two`}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},fd=[`Sample1`,`Sample2`,`Sample3`],ld.parameters={...ld.parameters,docs:{...ld.parameters?.docs,source:{originalSource:`{
  "name": "Switches that save at once",
  "args": {
    "innerHTML": "<cf-tabs orientation=\\"vertical\\" label=\\"Project settings\\" selected=\\"0\\">\\n  <cf-tabs-panel label=\\"Notifications\\" icon-start=\\"bell\\">\\n    <div class=\\"cf-stack\\">\\n      <header class=\\"cf-stack cf-stack--tight\\">\\n        <h2 class=\\"cf-section-heading\\">Notifications</h2>\\n        <p class=\\"cf-caption-text\\">Each switch saves when you change it.</p>\\n      </header>\\n      <cf-switch\\n        label=\\"Email me when a budget threshold is reached\\"\\n        hint=\\"Sent once for each threshold.\\"\\n        show-state\\n        checked\\n      ></cf-switch>\\n      <cf-switch\\n        label=\\"Email me about new critical security findings\\"\\n        hint=\\"Sent within 1 hour of the finding.\\"\\n        show-state\\n        checked\\n      ></cf-switch>\\n      <cf-switch\\n        label=\\"Send me a weekly cost summary\\"\\n        hint=\\"Sent on Mondays at 7 a.m. UTC.\\"\\n        show-state\\n      ></cf-switch>\\n    </div>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Budget alerts\\" icon-start=\\"chart\\">\\n    <cf-form>\\n      <form novalidate class=\\"cf-stack\\">\\n        <header class=\\"cf-stack cf-stack--tight\\">\\n          <h2 class=\\"cf-section-heading\\">Budget alerts</h2>\\n          <p class=\\"cf-caption-text\\">\\n            The platform team sends an alert to these addresses when spend\\n            reaches the threshold in a month.\\n          </p>\\n        </header>\\n        <cf-text-input\\n          name=\\"budget\\"\\n          label=\\"Monthly budget\\"\\n          prefix-text=\\"$\\"\\n          inputmode=\\"numeric\\"\\n          width=\\"md\\"\\n          hint=\\"In whole dollars.\\"\\n          value=\\"60000\\"\\n        ></cf-text-input>\\n        <cf-select\\n          name=\\"threshold\\"\\n          label=\\"Send an alert when spend reaches\\"\\n          data-inner=\\"threshold\\"\\n          value=\\"90\\"\\n        ></cf-select>\\n        <cf-text-input\\n          name=\\"to\\"\\n          label=\\"Send alerts to\\"\\n          hint=\\"Use a group address.\\"\\n          value=\\"storefront-owners@example.test\\"\\n        ></cf-text-input>\\n        <hr class=\\"cf-divider\\">\\n        <div class=\\"cf-cluster\\">\\n          <cf-button type=\\"submit\\">Save budget alerts</cf-button>\\n          <cf-button variant=\\"tertiary\\">Cancel</cf-button>\\n          <cf-inline-message plain live=\\"status\\">You have unsaved changes.</cf-inline-message>\\n        </div>\\n      </form>\\n    </cf-form>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Project defaults\\" icon-start=\\"settings\\">\\n    <cf-form>\\n      <form novalidate class=\\"cf-stack\\">\\n        <header class=\\"cf-stack cf-stack--tight\\">\\n          <h2 class=\\"cf-section-heading\\">Project defaults</h2>\\n          <p class=\\"cf-caption-text\\">\\n            New resources start with these settings.\\n          </p>\\n        </header>\\n        <cf-select\\n          name=\\"region\\"\\n          label=\\"Default region\\"\\n          data-inner=\\"region\\"\\n          value=\\"region-one\\"\\n        ></cf-select>\\n        <cf-checkbox\\n          name=\\"approval\\"\\n          label=\\"Require approval before changes to production\\"\\n          hint=\\"A project owner approves each change before it applies.\\"\\n          checked\\n        ></cf-checkbox>\\n        <hr class=\\"cf-divider\\">\\n        <div class=\\"cf-cluster\\">\\n          <cf-button type=\\"submit\\">Save project defaults</cf-button>\\n          <cf-button variant=\\"tertiary\\">Cancel</cf-button>\\n          <cf-inline-message variant=\\"success\\" plain live=\\"status\\">Project defaults saved.</cf-inline-message>\\n        </div>\\n      </form>\\n    </cf-form>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Irreversible actions\\" icon-start=\\"warning\\">\\n    <div class=\\"cf-stack\\">\\n      <header class=\\"cf-stack cf-stack--tight\\">\\n        <h2 class=\\"cf-section-heading\\">Irreversible actions</h2>\\n        <p class=\\"cf-caption-text\\">\\n          These actions affect every user of the project. Only project owners\\n          can use them.\\n        </p>\\n      </header>\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <strong>Archive this project</strong><span class=\\"cf-caption-text\\">The\\n          project becomes read only. You can restore it within 90 days.</span>\\n        </div>\\n        <cf-button variant=\\"secondary\\" icon-start=\\"document\\">Archive project</cf-button>\\n      </div>\\n      <hr class=\\"cf-divider\\">\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <strong>Delete this project</strong><span class=\\"cf-caption-text\\">The\\n          project and all of its resources are removed after 30 days.</span>\\n        </div>\\n        <cf-button variant=\\"secondary\\" icon-start=\\"trash\\">Delete project</cf-button>\\n      </div>\\n    </div>\\n  </cf-tabs-panel>\\n</cf-tabs>",
    "innerSettings": {
      "threshold": {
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
      "region": {
        "options": [
          {
            "value": "region-one",
            "label": "Region one"
          },
          {
            "value": "region-two",
            "label": "Region two"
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
}`,...ld.parameters?.docs?.source}}},ud.parameters={...ud.parameters,docs:{...ud.parameters?.docs,source:{originalSource:`{
  "name": "A form with unsaved changes",
  "args": {
    "innerHTML": "<cf-tabs orientation=\\"vertical\\" label=\\"Project settings\\" selected=\\"1\\">\\n  <cf-tabs-panel label=\\"Notifications\\" icon-start=\\"bell\\">\\n    <div class=\\"cf-stack\\">\\n      <header class=\\"cf-stack cf-stack--tight\\">\\n        <h2 class=\\"cf-section-heading\\">Notifications</h2>\\n        <p class=\\"cf-caption-text\\">Each switch saves when you change it.</p>\\n      </header>\\n      <cf-switch\\n        label=\\"Email me when a budget threshold is reached\\"\\n        hint=\\"Sent once for each threshold.\\"\\n        show-state\\n        checked\\n      ></cf-switch>\\n      <cf-switch\\n        label=\\"Email me about new critical security findings\\"\\n        hint=\\"Sent within 1 hour of the finding.\\"\\n        show-state\\n        checked\\n      ></cf-switch>\\n      <cf-switch\\n        label=\\"Send me a weekly cost summary\\"\\n        hint=\\"Sent on Mondays at 7 a.m. UTC.\\"\\n        show-state\\n      ></cf-switch>\\n    </div>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Budget alerts\\" icon-start=\\"chart\\">\\n    <cf-form>\\n      <form novalidate class=\\"cf-stack\\">\\n        <header class=\\"cf-stack cf-stack--tight\\">\\n          <h2 class=\\"cf-section-heading\\">Budget alerts</h2>\\n          <p class=\\"cf-caption-text\\">\\n            The platform team sends an alert to these addresses when spend\\n            reaches the threshold in a month.\\n          </p>\\n        </header>\\n        <cf-text-input\\n          name=\\"budget\\"\\n          label=\\"Monthly budget\\"\\n          prefix-text=\\"$\\"\\n          inputmode=\\"numeric\\"\\n          width=\\"md\\"\\n          hint=\\"In whole dollars.\\"\\n          value=\\"60000\\"\\n        ></cf-text-input>\\n        <cf-select\\n          name=\\"threshold\\"\\n          label=\\"Send an alert when spend reaches\\"\\n          data-inner=\\"threshold\\"\\n          value=\\"90\\"\\n        ></cf-select>\\n        <cf-text-input\\n          name=\\"to\\"\\n          label=\\"Send alerts to\\"\\n          hint=\\"Use a group address.\\"\\n          value=\\"storefront-owners@example.test\\"\\n        ></cf-text-input>\\n        <hr class=\\"cf-divider\\">\\n        <div class=\\"cf-cluster\\">\\n          <cf-button type=\\"submit\\">Save budget alerts</cf-button>\\n          <cf-button variant=\\"tertiary\\">Cancel</cf-button>\\n          <cf-inline-message plain live=\\"status\\">You have unsaved changes.</cf-inline-message>\\n        </div>\\n      </form>\\n    </cf-form>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Project defaults\\" icon-start=\\"settings\\">\\n    <cf-form>\\n      <form novalidate class=\\"cf-stack\\">\\n        <header class=\\"cf-stack cf-stack--tight\\">\\n          <h2 class=\\"cf-section-heading\\">Project defaults</h2>\\n          <p class=\\"cf-caption-text\\">\\n            New resources start with these settings.\\n          </p>\\n        </header>\\n        <cf-select\\n          name=\\"region\\"\\n          label=\\"Default region\\"\\n          data-inner=\\"region\\"\\n          value=\\"region-one\\"\\n        ></cf-select>\\n        <cf-checkbox\\n          name=\\"approval\\"\\n          label=\\"Require approval before changes to production\\"\\n          hint=\\"A project owner approves each change before it applies.\\"\\n          checked\\n        ></cf-checkbox>\\n        <hr class=\\"cf-divider\\">\\n        <div class=\\"cf-cluster\\">\\n          <cf-button type=\\"submit\\">Save project defaults</cf-button>\\n          <cf-button variant=\\"tertiary\\">Cancel</cf-button>\\n          <cf-inline-message variant=\\"success\\" plain live=\\"status\\">Project defaults saved.</cf-inline-message>\\n        </div>\\n      </form>\\n    </cf-form>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Irreversible actions\\" icon-start=\\"warning\\">\\n    <div class=\\"cf-stack\\">\\n      <header class=\\"cf-stack cf-stack--tight\\">\\n        <h2 class=\\"cf-section-heading\\">Irreversible actions</h2>\\n        <p class=\\"cf-caption-text\\">\\n          These actions affect every user of the project. Only project owners\\n          can use them.\\n        </p>\\n      </header>\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <strong>Archive this project</strong><span class=\\"cf-caption-text\\">The\\n          project becomes read only. You can restore it within 90 days.</span>\\n        </div>\\n        <cf-button variant=\\"secondary\\" icon-start=\\"document\\">Archive project</cf-button>\\n      </div>\\n      <hr class=\\"cf-divider\\">\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <strong>Delete this project</strong><span class=\\"cf-caption-text\\">The\\n          project and all of its resources are removed after 30 days.</span>\\n        </div>\\n        <cf-button variant=\\"secondary\\" icon-start=\\"trash\\">Delete project</cf-button>\\n      </div>\\n    </div>\\n  </cf-tabs-panel>\\n</cf-tabs>",
    "innerSettings": {
      "threshold": {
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
      "region": {
        "options": [
          {
            "value": "region-one",
            "label": "Region one"
          },
          {
            "value": "region-two",
            "label": "Region two"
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
}`,...ud.parameters?.docs?.source}}},dd.parameters={...dd.parameters,docs:{...dd.parameters?.docs,source:{originalSource:`{
  "name": "Actions that cannot be undone",
  "args": {
    "innerHTML": "<cf-tabs orientation=\\"vertical\\" label=\\"Project settings\\" selected=\\"3\\">\\n  <cf-tabs-panel label=\\"Notifications\\" icon-start=\\"bell\\">\\n    <div class=\\"cf-stack\\">\\n      <header class=\\"cf-stack cf-stack--tight\\">\\n        <h2 class=\\"cf-section-heading\\">Notifications</h2>\\n        <p class=\\"cf-caption-text\\">Each switch saves when you change it.</p>\\n      </header>\\n      <cf-switch\\n        label=\\"Email me when a budget threshold is reached\\"\\n        hint=\\"Sent once for each threshold.\\"\\n        show-state\\n        checked\\n      ></cf-switch>\\n      <cf-switch\\n        label=\\"Email me about new critical security findings\\"\\n        hint=\\"Sent within 1 hour of the finding.\\"\\n        show-state\\n        checked\\n      ></cf-switch>\\n      <cf-switch\\n        label=\\"Send me a weekly cost summary\\"\\n        hint=\\"Sent on Mondays at 7 a.m. UTC.\\"\\n        show-state\\n      ></cf-switch>\\n    </div>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Budget alerts\\" icon-start=\\"chart\\">\\n    <cf-form>\\n      <form novalidate class=\\"cf-stack\\">\\n        <header class=\\"cf-stack cf-stack--tight\\">\\n          <h2 class=\\"cf-section-heading\\">Budget alerts</h2>\\n          <p class=\\"cf-caption-text\\">\\n            The platform team sends an alert to these addresses when spend\\n            reaches the threshold in a month.\\n          </p>\\n        </header>\\n        <cf-text-input\\n          name=\\"budget\\"\\n          label=\\"Monthly budget\\"\\n          prefix-text=\\"$\\"\\n          inputmode=\\"numeric\\"\\n          width=\\"md\\"\\n          hint=\\"In whole dollars.\\"\\n          value=\\"60000\\"\\n        ></cf-text-input>\\n        <cf-select\\n          name=\\"threshold\\"\\n          label=\\"Send an alert when spend reaches\\"\\n          data-inner=\\"threshold\\"\\n          value=\\"90\\"\\n        ></cf-select>\\n        <cf-text-input\\n          name=\\"to\\"\\n          label=\\"Send alerts to\\"\\n          hint=\\"Use a group address.\\"\\n          value=\\"storefront-owners@example.test\\"\\n        ></cf-text-input>\\n        <hr class=\\"cf-divider\\">\\n        <div class=\\"cf-cluster\\">\\n          <cf-button type=\\"submit\\">Save budget alerts</cf-button>\\n          <cf-button variant=\\"tertiary\\">Cancel</cf-button>\\n          <cf-inline-message plain live=\\"status\\">You have unsaved changes.</cf-inline-message>\\n        </div>\\n      </form>\\n    </cf-form>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Project defaults\\" icon-start=\\"settings\\">\\n    <cf-form>\\n      <form novalidate class=\\"cf-stack\\">\\n        <header class=\\"cf-stack cf-stack--tight\\">\\n          <h2 class=\\"cf-section-heading\\">Project defaults</h2>\\n          <p class=\\"cf-caption-text\\">\\n            New resources start with these settings.\\n          </p>\\n        </header>\\n        <cf-select\\n          name=\\"region\\"\\n          label=\\"Default region\\"\\n          data-inner=\\"region\\"\\n          value=\\"region-one\\"\\n        ></cf-select>\\n        <cf-checkbox\\n          name=\\"approval\\"\\n          label=\\"Require approval before changes to production\\"\\n          hint=\\"A project owner approves each change before it applies.\\"\\n          checked\\n        ></cf-checkbox>\\n        <hr class=\\"cf-divider\\">\\n        <div class=\\"cf-cluster\\">\\n          <cf-button type=\\"submit\\">Save project defaults</cf-button>\\n          <cf-button variant=\\"tertiary\\">Cancel</cf-button>\\n          <cf-inline-message variant=\\"success\\" plain live=\\"status\\">Project defaults saved.</cf-inline-message>\\n        </div>\\n      </form>\\n    </cf-form>\\n  </cf-tabs-panel>\\n  <cf-tabs-panel label=\\"Irreversible actions\\" icon-start=\\"warning\\">\\n    <div class=\\"cf-stack\\">\\n      <header class=\\"cf-stack cf-stack--tight\\">\\n        <h2 class=\\"cf-section-heading\\">Irreversible actions</h2>\\n        <p class=\\"cf-caption-text\\">\\n          These actions affect every user of the project. Only project owners\\n          can use them.\\n        </p>\\n      </header>\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <strong>Archive this project</strong><span class=\\"cf-caption-text\\">The\\n          project becomes read only. You can restore it within 90 days.</span>\\n        </div>\\n        <cf-button variant=\\"secondary\\" icon-start=\\"document\\">Archive project</cf-button>\\n      </div>\\n      <hr class=\\"cf-divider\\">\\n      <div class=\\"cf-cluster cf-cluster--between\\">\\n        <div class=\\"cf-stack cf-stack--tight\\">\\n          <strong>Delete this project</strong><span class=\\"cf-caption-text\\">The\\n          project and all of its resources are removed after 30 days.</span>\\n        </div>\\n        <cf-button variant=\\"secondary\\" icon-start=\\"trash\\">Delete project</cf-button>\\n      </div>\\n    </div>\\n  </cf-tabs-panel>\\n</cf-tabs>",
    "innerSettings": {
      "threshold": {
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
      "region": {
        "options": [
          {
            "value": "region-one",
            "label": "Region one"
          },
          {
            "value": "region-two",
            "label": "Region two"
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
}`,...dd.parameters?.docs?.source}}}})))()}var md=t({Sample1:()=>gd,Sample2:()=>_d,__namedExportsOrder:()=>ef,default:()=>hd}),hd,gd,_d,ef;function tf(){return(tf=e((()=>{n(),hd={render:r,title:`Examples/Slides/Agenda slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The parts of a talk in order, each with its time, and what the talk is for. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with an [`ordered-list`](?path=/docs/components-content-ordered-list--docs), where each row is a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs) of the title and its time, and a plain [`callout`](?path=/docs/components-callouts-callout--docs) with the decision. The current part carries a [`status`](?path=/docs/components-status-status--docs) pill. Show it again between two parts with the current row marked."}},confection:{guidance:``,components:{},events:[]}}},gd={name:`Before the first part`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="agenda-start">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="agenda-start">Agenda</h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-ordered-list variant="spaced">
      <li>
        <div class="cf-cluster cf-cluster--between">
          <span>Where cloud adoption
          stands</span><span class="cf-caption-text">10 min</span>
        </div>
      </li>
      <li>
        <div class="cf-cluster cf-cluster--between">
          <span>The new landing zone</span><span class="cf-caption-text">10
          min</span>
        </div>
      </li>
      <li>
        <div class="cf-cluster cf-cluster--between">
          <span>Migration plan for the
          storefront</span><span class="cf-caption-text">15 min</span>
        </div>
      </li>
      <li>
        <div class="cf-cluster cf-cluster--between">
          <span>Decisions needed</span><span class="cf-caption-text">10
          min</span>
        </div>
      </li>
    </cf-ordered-list>
    <cf-callout variant="neutral" plain>Decision needed: approve the migration budget for 2027, $1,250,000.</cf-callout>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">2</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},_d={name:`Between two parts, with the current one marked`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="agenda-second">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="agenda-second">Agenda</h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-ordered-list variant="spaced">
      <li>
        <div class="cf-cluster cf-cluster--between">
          <span>Where cloud adoption
          stands</span><span class="cf-caption-text">10 min</span>
        </div>
      </li>
      <li aria-current="step">
        <div class="cf-cluster cf-cluster--between">
          <span>
            <strong>The new landing zone</strong>
            <cf-status form="pill" tone="info" label="Current section"></cf-status>
          </span>
          <span class="cf-caption-text">10 min</span>
        </div>
      </li>
      <li>
        <div class="cf-cluster cf-cluster--between">
          <span>Migration plan for the
          storefront</span><span class="cf-caption-text">15 min</span>
        </div>
      </li>
      <li>
        <div class="cf-cluster cf-cluster--between">
          <span>Decisions needed</span><span class="cf-caption-text">10
          min</span>
        </div>
      </li>
    </cf-ordered-list>
    <cf-callout variant="neutral" plain>Decision needed: approve the migration budget for 2027, $1,250,000.</cf-callout>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">6</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ef=[`Sample1`,`Sample2`],gd.parameters={...gd.parameters,docs:{...gd.parameters?.docs,source:{originalSource:`{
  "name": "Before the first part",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"agenda-start\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"agenda-start\\">Agenda</h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-ordered-list variant=\\"spaced\\">\\n      <li>\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <span>Where cloud adoption\\n          stands</span><span class=\\"cf-caption-text\\">10 min</span>\\n        </div>\\n      </li>\\n      <li>\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <span>The new landing zone</span><span class=\\"cf-caption-text\\">10\\n          min</span>\\n        </div>\\n      </li>\\n      <li>\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <span>Migration plan for the\\n          storefront</span><span class=\\"cf-caption-text\\">15 min</span>\\n        </div>\\n      </li>\\n      <li>\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <span>Decisions needed</span><span class=\\"cf-caption-text\\">10\\n          min</span>\\n        </div>\\n      </li>\\n    </cf-ordered-list>\\n    <cf-callout variant=\\"neutral\\" plain>Decision needed: approve the migration budget for 2027, $1,250,000.</cf-callout>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">2</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...gd.parameters?.docs?.source}}},_d.parameters={..._d.parameters,docs:{..._d.parameters?.docs,source:{originalSource:`{
  "name": "Between two parts, with the current one marked",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"agenda-second\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"agenda-second\\">Agenda</h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-ordered-list variant=\\"spaced\\">\\n      <li>\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <span>Where cloud adoption\\n          stands</span><span class=\\"cf-caption-text\\">10 min</span>\\n        </div>\\n      </li>\\n      <li aria-current=\\"step\\">\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <span>\\n            <strong>The new landing zone</strong>\\n            <cf-status form=\\"pill\\" tone=\\"info\\" label=\\"Current section\\"></cf-status>\\n          </span>\\n          <span class=\\"cf-caption-text\\">10 min</span>\\n        </div>\\n      </li>\\n      <li>\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <span>Migration plan for the\\n          storefront</span><span class=\\"cf-caption-text\\">15 min</span>\\n        </div>\\n      </li>\\n      <li>\\n        <div class=\\"cf-cluster cf-cluster--between\\">\\n          <span>Decisions needed</span><span class=\\"cf-caption-text\\">10\\n          min</span>\\n        </div>\\n      </li>\\n    </cf-ordered-list>\\n    <cf-callout variant=\\"neutral\\" plain>Decision needed: approve the migration budget for 2027, $1,250,000.</cf-callout>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">6</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,..._d.parameters?.docs?.source}}}})))()}var nf=t({Sample1:()=>af,Sample2:()=>of,__namedExportsOrder:()=>sf,default:()=>rf}),rf,af,of,sf;function cf(){return(cf=e((()=>{n(),rf={render:r,title:`Examples/Slides/Appendix slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"Detail that somebody may ask for, after the last slide of the talk. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with an eyebrow that says it is an appendix, and a compact [`table`](?path=/docs/components-data-display-table--docs) or a [`key-value-list`](?path=/docs/components-content-key-value-list--docs) of terms."}},confection:{guidance:``,components:{},events:[]}}},af={name:`The numbers behind a chart`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="appendix-months">
  <header class="cf-slide-frame__header">
    <p class="cf-eyebrow-label">Appendix A</p>
    <h2 class="cf-slide-frame__title" id="appendix-months">
      Production workloads by month, June to October
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-table compact data-inner="months" label="Production workloads by month"></cf-table>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">
      <strong>Source:</strong> Platform records, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">14</p>
  </footer>
</section>`,innerSettings:{months:{columns:[{label:`Month, 2026`},{label:`In production`,numeric:!0},{label:`Added in the month`,numeric:!0},{label:`Teams`,numeric:!0}],rows:[[`June`,`29`,`7`,`11`],[`July`,`34`,`5`,`13`],[`August`,`38`,`4`,`15`],[`September`,`43`,`5`,`17`],[`October`,`47`,`4`,`19`]]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},of={name:`The terms of the talk`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="appendix-terms">
  <header class="cf-slide-frame__header">
    <p class="cf-eyebrow-label">Appendix B</p>
    <h2 class="cf-slide-frame__title" id="appendix-terms">
      Terms used in this talk
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-key-value-list>
      <cf-key-value-list-row label="Landing zone">
        The projects and rules that every workload starts with
      </cf-key-value-list-row>
      <cf-key-value-list-row label="Cutover">The moment when users move to the new system</cf-key-value-list-row>
      <cf-key-value-list-row label="Guardrail">
        A rule of the organization that no project can turn off
      </cf-key-value-list-row>
    </cf-key-value-list>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">15</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},sf=[`Sample1`,`Sample2`],af.parameters={...af.parameters,docs:{...af.parameters?.docs,source:{originalSource:`{
  "name": "The numbers behind a chart",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"appendix-months\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-eyebrow-label\\">Appendix A</p>\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"appendix-months\\">\\n      Production workloads by month, June to October\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-table compact data-inner=\\"months\\" label=\\"Production workloads by month\\"></cf-table>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Platform records, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">14</p>\\n  </footer>\\n</section>",
    "innerSettings": {
      "months": {
        "columns": [
          {
            "label": "Month, 2026"
          },
          {
            "label": "In production",
            "numeric": true
          },
          {
            "label": "Added in the month",
            "numeric": true
          },
          {
            "label": "Teams",
            "numeric": true
          }
        ],
        "rows": [
          [
            "June",
            "29",
            "7",
            "11"
          ],
          [
            "July",
            "34",
            "5",
            "13"
          ],
          [
            "August",
            "38",
            "4",
            "15"
          ],
          [
            "September",
            "43",
            "5",
            "17"
          ],
          [
            "October",
            "47",
            "4",
            "19"
          ]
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
}`,...af.parameters?.docs?.source}}},of.parameters={...of.parameters,docs:{...of.parameters?.docs,source:{originalSource:`{
  "name": "The terms of the talk",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"appendix-terms\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-eyebrow-label\\">Appendix B</p>\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"appendix-terms\\">\\n      Terms used in this talk\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-key-value-list>\\n      <cf-key-value-list-row label=\\"Landing zone\\">\\n        The projects and rules that every workload starts with\\n      </cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Cutover\\">The moment when users move to the new system</cf-key-value-list-row>\\n      <cf-key-value-list-row label=\\"Guardrail\\">\\n        A rule of the organization that no project can turn off\\n      </cf-key-value-list-row>\\n    </cf-key-value-list>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">15</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...of.parameters?.docs?.source}}}})))()}var lf=t({Sample1:()=>df,__namedExportsOrder:()=>ff,default:()=>uf}),uf,df,ff;function pf(){return(pf=e((()=>{n(),uf={render:r,title:`Examples/Slides/Architecture slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"A drawing of at most 9 parts that proves the title, with its steps in words. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a [`diagram-canvas`](?path=/docs/components-canvases-diagram-canvas--docs) over an [`ordered-list`](?path=/docs/components-content-ordered-list--docs), and the numbers in the list are the steps on the connectors."}},confection:{guidance:``,components:{},events:[]}}},df={name:`A drawing and its steps`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="architecture-path">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="architecture-path">
      Staff reach the service through one protected path
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-diagram-canvas label="Staff go through a VPN gateway and the shared network to the booking service, which keeps its data in a database.">
      <cf-diagram-node id="slide-staff" shape="stack" label="Staff"></cf-diagram-node>
      <cf-diagram-group label="Cloud" color="1">
        <cf-diagram-node id="slide-gateway" label="VPN gateway"></cf-diagram-node>
        <cf-diagram-node id="slide-service" label="Booking service"></cf-diagram-node>
        <cf-diagram-node id="slide-data" shape="cylinder" label="Bookings"></cf-diagram-node>
      </cf-diagram-group>
      <cf-connector from="slide-staff" to="slide-gateway" step="1"></cf-connector>
      <cf-connector from="slide-gateway" to="slide-service" step="2"></cf-connector>
      <cf-connector from="slide-service" to="slide-data" arrows="both" step="3"></cf-connector>
    </cf-diagram-canvas>
    <cf-ordered-list>
      <li>Staff sign in and connect over the VPN.</li>
      <li>The gateway lets them reach the booking service and nothing else.</li>
      <li>The service reads and writes bookings. No other project can.</li>
    </cf-ordered-list>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">
      <strong>Source:</strong> Architecture sheet, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">10</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ff=[`Sample1`],df.parameters={...df.parameters,docs:{...df.parameters?.docs,source:{originalSource:`{
  "name": "A drawing and its steps",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"architecture-path\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"architecture-path\\">\\n      Staff reach the service through one protected path\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-diagram-canvas label=\\"Staff go through a VPN gateway and the shared network to the booking service, which keeps its data in a database.\\">\\n      <cf-diagram-node id=\\"slide-staff\\" shape=\\"stack\\" label=\\"Staff\\"></cf-diagram-node>\\n      <cf-diagram-group label=\\"Cloud\\" color=\\"1\\">\\n        <cf-diagram-node id=\\"slide-gateway\\" label=\\"VPN gateway\\"></cf-diagram-node>\\n        <cf-diagram-node id=\\"slide-service\\" label=\\"Booking service\\"></cf-diagram-node>\\n        <cf-diagram-node id=\\"slide-data\\" shape=\\"cylinder\\" label=\\"Bookings\\"></cf-diagram-node>\\n      </cf-diagram-group>\\n      <cf-connector from=\\"slide-staff\\" to=\\"slide-gateway\\" step=\\"1\\"></cf-connector>\\n      <cf-connector from=\\"slide-gateway\\" to=\\"slide-service\\" step=\\"2\\"></cf-connector>\\n      <cf-connector from=\\"slide-service\\" to=\\"slide-data\\" arrows=\\"both\\" step=\\"3\\"></cf-connector>\\n    </cf-diagram-canvas>\\n    <cf-ordered-list>\\n      <li>Staff sign in and connect over the VPN.</li>\\n      <li>The gateway lets them reach the booking service and nothing else.</li>\\n      <li>The service reads and writes bookings. No other project can.</li>\\n    </cf-ordered-list>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Architecture sheet, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">10</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...df.parameters?.docs?.source}}}})))()}var mf=t({Sample1:()=>gf,Sample2:()=>_f,__namedExportsOrder:()=>ep,default:()=>hf}),hf,gf,_f,ep;function tp(){return(tp=e((()=>{n(),hf={render:r,title:`Examples/Slides/Capability map slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"What a platform or a team can do, in groups, with the state of each thing. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a [`grid`](?path=/docs/components-layout-primitives-grid--docs) of [`card`](?path=/docs/components-cards-card--docs)s, one for each group. A card holds a plain [`unordered-list`](?path=/docs/components-content-unordered-list--docs), and each row is a [`cluster`](?path=/docs/components-layout-primitives-cluster--docs) of the name and a [`status`](?path=/docs/components-status-status--docs) pill, so the state is in words. The title gives the count that the map proves."}},confection:{guidance:``,components:{},events:[]}}},gf={name:`Four groups`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="capability-four">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="capability-four">
      7 of 12 platform capabilities are in production
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <div class="cf-grid cf-grid--cols-2">
      <cf-card heading="Identity and access">
        <cf-unordered-list variant="plain">
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Workforce sign-on</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Group-based access</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Just-in-time access</span>
              <cf-status form="pill" tone="neutral" label="Planned"></cf-status>
            </div>
          </li>
        </cf-unordered-list>
      </cf-card>
      <cf-card heading="Network">
        <cf-unordered-list variant="plain">
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Shared network</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>VPN to on-premises</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Private service links</span>
              <cf-status form="pill" tone="info" label="Building"></cf-status>
            </div>
          </li>
        </cf-unordered-list>
      </cf-card>
      <cf-card heading="Security and compliance">
        <cf-unordered-list variant="plain">
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Organization policy</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Threat detection</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Image signing</span>
              <cf-status form="pill" tone="neutral" label="Planned"></cf-status>
            </div>
          </li>
        </cf-unordered-list>
      </cf-card>
      <cf-card heading="Cost and operations">
        <cf-unordered-list variant="plain">
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Budget enforcement</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Cost anomaly alerts</span>
              <cf-status form="pill" tone="info" label="Building"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Chargeback reports</span>
              <cf-status form="pill" tone="neutral" label="Planned"></cf-status>
            </div>
          </li>
        </cf-unordered-list>
      </cf-card>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">7</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},_f={name:`Two groups`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="capability-two">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="capability-two">
      The network is ready; access reviews are not
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <div class="cf-grid cf-grid--cols-2">
      <cf-card heading="Identity and access">
        <cf-unordered-list variant="plain">
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Workforce sign-on</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Access reviews</span>
              <cf-status form="pill" tone="info" label="Building"></cf-status>
            </div>
          </li>
        </cf-unordered-list>
      </cf-card>
      <cf-card heading="Network">
        <cf-unordered-list variant="plain">
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>Shared network</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
          <li>
            <div class="cf-cluster cf-cluster--between">
              <span>VPN to on-premises</span>
              <cf-status form="pill" tone="success" label="In production"></cf-status>
            </div>
          </li>
        </cf-unordered-list>
      </cf-card>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">8</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ep=[`Sample1`,`Sample2`],gf.parameters={...gf.parameters,docs:{...gf.parameters?.docs,source:{originalSource:`{
  "name": "Four groups",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"capability-four\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"capability-four\\">\\n      7 of 12 platform capabilities are in production\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <div class=\\"cf-grid cf-grid--cols-2\\">\\n      <cf-card heading=\\"Identity and access\\">\\n        <cf-unordered-list variant=\\"plain\\">\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Workforce sign-on</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Group-based access</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Just-in-time access</span>\\n              <cf-status form=\\"pill\\" tone=\\"neutral\\" label=\\"Planned\\"></cf-status>\\n            </div>\\n          </li>\\n        </cf-unordered-list>\\n      </cf-card>\\n      <cf-card heading=\\"Network\\">\\n        <cf-unordered-list variant=\\"plain\\">\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Shared network</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>VPN to on-premises</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Private service links</span>\\n              <cf-status form=\\"pill\\" tone=\\"info\\" label=\\"Building\\"></cf-status>\\n            </div>\\n          </li>\\n        </cf-unordered-list>\\n      </cf-card>\\n      <cf-card heading=\\"Security and compliance\\">\\n        <cf-unordered-list variant=\\"plain\\">\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Organization policy</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Threat detection</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Image signing</span>\\n              <cf-status form=\\"pill\\" tone=\\"neutral\\" label=\\"Planned\\"></cf-status>\\n            </div>\\n          </li>\\n        </cf-unordered-list>\\n      </cf-card>\\n      <cf-card heading=\\"Cost and operations\\">\\n        <cf-unordered-list variant=\\"plain\\">\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Budget enforcement</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Cost anomaly alerts</span>\\n              <cf-status form=\\"pill\\" tone=\\"info\\" label=\\"Building\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Chargeback reports</span>\\n              <cf-status form=\\"pill\\" tone=\\"neutral\\" label=\\"Planned\\"></cf-status>\\n            </div>\\n          </li>\\n        </cf-unordered-list>\\n      </cf-card>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">7</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...gf.parameters?.docs?.source}}},_f.parameters={..._f.parameters,docs:{..._f.parameters?.docs,source:{originalSource:`{
  "name": "Two groups",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"capability-two\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"capability-two\\">\\n      The network is ready; access reviews are not\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <div class=\\"cf-grid cf-grid--cols-2\\">\\n      <cf-card heading=\\"Identity and access\\">\\n        <cf-unordered-list variant=\\"plain\\">\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Workforce sign-on</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Access reviews</span>\\n              <cf-status form=\\"pill\\" tone=\\"info\\" label=\\"Building\\"></cf-status>\\n            </div>\\n          </li>\\n        </cf-unordered-list>\\n      </cf-card>\\n      <cf-card heading=\\"Network\\">\\n        <cf-unordered-list variant=\\"plain\\">\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>Shared network</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n          <li>\\n            <div class=\\"cf-cluster cf-cluster--between\\">\\n              <span>VPN to on-premises</span>\\n              <cf-status form=\\"pill\\" tone=\\"success\\" label=\\"In production\\"></cf-status>\\n            </div>\\n          </li>\\n        </cf-unordered-list>\\n      </cf-card>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">8</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,..._f.parameters?.docs?.source}}}})))()}var np=t({Sample1:()=>ip,__namedExportsOrder:()=>ap,default:()=>rp}),rp,ip,ap;function op(){return(op=e((()=>{n(),rp={render:r,title:`Examples/Slides/Chart slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"One chart under a title that states what it shows. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a chart, here a [`bar-chart`](?path=/docs/components-data-visualization-bar-chart--docs), a plain [`callout`](?path=/docs/components-callouts-callout--docs) that names the cause, and the source in [`caption-text`](?path=/docs/components-text-styles-caption-text--docs)."}},confection:{guidance:``,components:{},events:[]}}},ip={name:`A chart, its cause and its source`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="chart-workloads">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="chart-workloads">
      Production workloads grew from 6 to 47 in ten months
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-bar-chart
      data-inner="workloads"
      label="Workloads in production by month, 2026"
      hide-table
      category-label="Month, 2026"
      value-label="Workloads in production"
      summary="Production workloads grew every month, from 6 in January to 47 in October."
    ></cf-bar-chart>
    <cf-callout variant="neutral" plain>The permits team moved 12 workloads in June and July.</cf-callout>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">
      <strong>Source:</strong> Platform records, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">5</p>
  </footer>
</section>`,innerSettings:{workloads:{data:[{label:`Jan`,value:6},{label:`Feb`,value:9},{label:`Mar`,value:13},{label:`Apr`,value:18},{label:`May`,value:22},{label:`Jun`,value:29},{label:`Jul`,value:34},{label:`Aug`,value:38},{label:`Sep`,value:43},{label:`Oct`,value:47}]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ap=[`Sample1`],ip.parameters={...ip.parameters,docs:{...ip.parameters?.docs,source:{originalSource:`{
  "name": "A chart, its cause and its source",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"chart-workloads\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"chart-workloads\\">\\n      Production workloads grew from 6 to 47 in ten months\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-bar-chart\\n      data-inner=\\"workloads\\"\\n      label=\\"Workloads in production by month, 2026\\"\\n      hide-table\\n      category-label=\\"Month, 2026\\"\\n      value-label=\\"Workloads in production\\"\\n      summary=\\"Production workloads grew every month, from 6 in January to 47 in October.\\"\\n    ></cf-bar-chart>\\n    <cf-callout variant=\\"neutral\\" plain>The permits team moved 12 workloads in June and July.</cf-callout>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Platform records, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">5</p>\\n  </footer>\\n</section>",
    "innerSettings": {
      "workloads": {
        "data": [
          {
            "label": "Jan",
            "value": 6
          },
          {
            "label": "Feb",
            "value": 9
          },
          {
            "label": "Mar",
            "value": 13
          },
          {
            "label": "Apr",
            "value": 18
          },
          {
            "label": "May",
            "value": 22
          },
          {
            "label": "Jun",
            "value": 29
          },
          {
            "label": "Jul",
            "value": 34
          },
          {
            "label": "Aug",
            "value": 38
          },
          {
            "label": "Sep",
            "value": 43
          },
          {
            "label": "Oct",
            "value": 47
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
}`,...ip.parameters?.docs?.source}}}})))()}var sp=t({Sample1:()=>lp,Sample2:()=>up,__namedExportsOrder:()=>dp,default:()=>cp}),cp,lp,up,dp;function fp(){return(fp=e((()=>{n(),cp={render:r,title:`Examples/Slides/Closing slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The last slide of a talk: what to remember and who does what next. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a [`grid`](?path=/docs/components-layout-primitives-grid--docs) of two columns. The first holds the takeaways as an [`unordered-list`](?path=/docs/components-content-unordered-list--docs) under an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs). The second holds the next steps, each a [`card`](?path=/docs/components-cards-card--docs) with a [`key-value-list`](?path=/docs/components-content-key-value-list--docs) of its owner and its date. The title is the decision the talk asks for."}},confection:{guidance:``,components:{},events:[]}}},lp={name:`Takeaways and next steps`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="closing-plan">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="closing-plan">
      Approve the 2027 migration plan for 3 more business units
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <div class="cf-grid cf-grid--cols-2">
      <section class="cf-stack">
        <p class="cf-eyebrow-label">Takeaways</p>
        <cf-unordered-list>
          <li>47 workloads run in production in the landing zone.</li>
          <li>7 of 19 business units have moved a system.</li>
          <li>Spend is at 88 percent of the annual budget.</li>
        </cf-unordered-list>
      </section>
      <section class="cf-stack">
        <p class="cf-eyebrow-label">Next steps</p>
        <cf-card heading="Sign the records team cutover plan">
          <cf-key-value-list>
            <cf-key-value-list-row label="Owner">Records team director</cf-key-value-list-row>
            <cf-key-value-list-row label="Date">November 20, 2026</cf-key-value-list-row>
          </cf-key-value-list>
        </cf-card>
        <cf-card heading="Close the 4 critical findings">
          <cf-key-value-list>
            <cf-key-value-list-row label="Owner">Platform team</cf-key-value-list-row>
            <cf-key-value-list-row label="Date">December 4, 2026</cf-key-value-list-row>
          </cf-key-value-list>
        </cf-card>
      </section>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">18</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},up={name:`Questions and a contact`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="closing-questions">
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <h2
      class="cf-slide-frame__title cf-slide-frame__title--display-sm"
      id="closing-questions"
    >
      Questions
    </h2>
    <p class="cf-slide-frame__lead">
      Alex Morgan, Platform team. platform@example.test
    </p>
  </header>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},dp=[`Sample1`,`Sample2`],lp.parameters={...lp.parameters,docs:{...lp.parameters?.docs,source:{originalSource:`{
  "name": "Takeaways and next steps",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"closing-plan\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"closing-plan\\">\\n      Approve the 2027 migration plan for 3 more business units\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <div class=\\"cf-grid cf-grid--cols-2\\">\\n      <section class=\\"cf-stack\\">\\n        <p class=\\"cf-eyebrow-label\\">Takeaways</p>\\n        <cf-unordered-list>\\n          <li>47 workloads run in production in the landing zone.</li>\\n          <li>7 of 19 business units have moved a system.</li>\\n          <li>Spend is at 88 percent of the annual budget.</li>\\n        </cf-unordered-list>\\n      </section>\\n      <section class=\\"cf-stack\\">\\n        <p class=\\"cf-eyebrow-label\\">Next steps</p>\\n        <cf-card heading=\\"Sign the records team cutover plan\\">\\n          <cf-key-value-list>\\n            <cf-key-value-list-row label=\\"Owner\\">Records team director</cf-key-value-list-row>\\n            <cf-key-value-list-row label=\\"Date\\">November 20, 2026</cf-key-value-list-row>\\n          </cf-key-value-list>\\n        </cf-card>\\n        <cf-card heading=\\"Close the 4 critical findings\\">\\n          <cf-key-value-list>\\n            <cf-key-value-list-row label=\\"Owner\\">Platform team</cf-key-value-list-row>\\n            <cf-key-value-list-row label=\\"Date\\">December 4, 2026</cf-key-value-list-row>\\n          </cf-key-value-list>\\n        </cf-card>\\n      </section>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">18</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...lp.parameters?.docs?.source}}},up.parameters={...up.parameters,docs:{...up.parameters?.docs,source:{originalSource:`{
  "name": "Questions and a contact",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"closing-questions\\">\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <h2\\n      class=\\"cf-slide-frame__title cf-slide-frame__title--display-sm\\"\\n      id=\\"closing-questions\\"\\n    >\\n      Questions\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      Alex Morgan, Platform team. platform@example.test\\n    </p>\\n  </header>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...up.parameters?.docs?.source}}}})))()}var pp=t({Sample1:()=>hp,Sample2:()=>gp,__namedExportsOrder:()=>_p,default:()=>mp}),mp,hp,gp,_p;function em(){return(em=e((()=>{n(),mp={render:r,title:`Examples/Slides/Columns slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"Two or three things side by side that a reader compares or reads in order. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a [`grid`](?path=/docs/components-layout-primitives-grid--docs) of two or three columns in its body. A column is a heading over a list, or a [`card`](?path=/docs/components-cards-card--docs). The columns stack on a narrow window. Keep to three columns: a fourth does not read from the back of a room."}},confection:{guidance:``,components:{},events:[]}}},hp={name:`Two columns of text`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="columns-two">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="columns-two">
      Business units and the platform team each have defined responsibilities
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <div class="cf-grid cf-grid--cols-2">
      <section class="cf-stack">
        <h3 class="cf-heading cf-heading--title-sm">What business units get</h3>
        <cf-unordered-list>
          <li>A project for each environment in the business unit folder</li>
          <li>Security controls applied at the organization</li>
          <li>A shared network connected to on-premises by VPN</li>
        </cf-unordered-list>
      </section>
      <section class="cf-stack">
        <h3 class="cf-heading cf-heading--title-sm">
          What business units provide
        </h3>
        <cf-ordered-list>
          <li>A named technical owner</li>
          <li>A cost center for billing</li>
          <li>An architecture review before production</li>
        </cf-ordered-list>
      </section>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">8</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},gp={name:`Three cards in order`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="columns-three">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="columns-three">
      The landing zone has 3 layers that business units reuse
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <div class="cf-grid cf-grid--cols-3">
      <cf-card heading="1. Organization policy">
        <p class="cf-body-text">
          Security rules apply to every project before a business unit adds a
          workload.
        </p>
      </cf-card>
      <cf-card heading="2. Folders per business unit">
        <p class="cf-body-text">
          Each business unit has a folder, and each workload has a project in
          it.
        </p>
      </cf-card>
      <cf-card heading="3. Shared network and VPN">
        <p class="cf-body-text">
          Business unit networks connect to on-premises through one hub.
        </p>
      </cf-card>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">10</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},_p=[`Sample1`,`Sample2`],hp.parameters={...hp.parameters,docs:{...hp.parameters?.docs,source:{originalSource:`{
  "name": "Two columns of text",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"columns-two\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"columns-two\\">\\n      Business units and the platform team each have defined responsibilities\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <div class=\\"cf-grid cf-grid--cols-2\\">\\n      <section class=\\"cf-stack\\">\\n        <h3 class=\\"cf-heading cf-heading--title-sm\\">What business units get</h3>\\n        <cf-unordered-list>\\n          <li>A project for each environment in the business unit folder</li>\\n          <li>Security controls applied at the organization</li>\\n          <li>A shared network connected to on-premises by VPN</li>\\n        </cf-unordered-list>\\n      </section>\\n      <section class=\\"cf-stack\\">\\n        <h3 class=\\"cf-heading cf-heading--title-sm\\">\\n          What business units provide\\n        </h3>\\n        <cf-ordered-list>\\n          <li>A named technical owner</li>\\n          <li>A cost center for billing</li>\\n          <li>An architecture review before production</li>\\n        </cf-ordered-list>\\n      </section>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">8</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...hp.parameters?.docs?.source}}},gp.parameters={...gp.parameters,docs:{...gp.parameters?.docs,source:{originalSource:`{
  "name": "Three cards in order",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"columns-three\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"columns-three\\">\\n      The landing zone has 3 layers that business units reuse\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <div class=\\"cf-grid cf-grid--cols-3\\">\\n      <cf-card heading=\\"1. Organization policy\\">\\n        <p class=\\"cf-body-text\\">\\n          Security rules apply to every project before a business unit adds a\\n          workload.\\n        </p>\\n      </cf-card>\\n      <cf-card heading=\\"2. Folders per business unit\\">\\n        <p class=\\"cf-body-text\\">\\n          Each business unit has a folder, and each workload has a project in\\n          it.\\n        </p>\\n      </cf-card>\\n      <cf-card heading=\\"3. Shared network and VPN\\">\\n        <p class=\\"cf-body-text\\">\\n          Business unit networks connect to on-premises through one hub.\\n        </p>\\n      </cf-card>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">10</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...gp.parameters?.docs?.source}}}})))()}var tm=t({Sample1:()=>rm,Sample2:()=>im,__namedExportsOrder:()=>am,default:()=>nm}),nm,rm,im,am;function om(){return(om=e((()=>{n(),nm={render:r,title:`Examples/Slides/Comparison slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"Two or three options against the same criteria, with the one that is recommended. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a [`table`](?path=/docs/components-data-display-table--docs): a row for each criterion, a column for each option, and a status pill in each cell that says in words how well the option meets it. The lead names the recommended option, and its column says so in its heading. Keep to five criteria."}},confection:{guidance:``,components:{},events:[]}}},rm={name:`Three options, one recommended`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="comparison-vpn">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="comparison-vpn">
      Managed VPN meets the first-phase needs of the records team
    </h2>
    <p class="cf-slide-frame__lead">Recommended: managed VPN.</p>
  </header>
  <div class="cf-slide-frame__body">
    <cf-table data-inner="options" label="Three ways to connect, by criterion"></cf-table>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">9</p>
  </footer>
</section>`,innerSettings:{options:{columns:[{label:`Criterion`},{label:`Managed VPN (recommended)`},{label:`Dedicated link`},{label:`Partner link`}],rows:[[`Bandwidth`,{text:`Up to 3 Gbps per tunnel`,tone:`success`},{text:`10 or 100 Gbps`,tone:`success`},{text:`50 Mbps to 50 Gbps`,tone:`success`}],[`Monthly cost`,{text:`Lowest of the 3`,tone:`success`},{text:`Highest of the 3`,tone:`neutral`},{text:`Middle of the 3`,tone:`warning`}],[`Time to deliver`,{text:`Days`,tone:`success`},{text:`Months`,tone:`neutral`},{text:`Weeks`,tone:`warning`}]]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},im={name:`Two options`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="comparison-move">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="comparison-move">
      Moving the storefront as it is costs less in the first year
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-table
      data-inner="moves"
      label="Two ways to move the storefront, by criterion"
      striped
    ></cf-table>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">
      <strong>Source:</strong> Platform team estimate, October 2026.
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">11</p>
  </footer>
</section>`,innerSettings:{moves:{columns:[{label:`Criterion`},{label:`Move as it is`},{label:`Rebuild on containers`}],rows:[[`Cost in the first year`,{text:`$310,000`,tone:`success`},{text:`$540,000`,tone:`neutral`}],[`Cost per year after`,{text:`$220,000`,tone:`warning`},{text:`$150,000`,tone:`success`}],[`Ready by`,{text:`March 2027`,tone:`success`},{text:`September 2027`,tone:`warning`}]]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},am=[`Sample1`,`Sample2`],rm.parameters={...rm.parameters,docs:{...rm.parameters?.docs,source:{originalSource:`{
  "name": "Three options, one recommended",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"comparison-vpn\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"comparison-vpn\\">\\n      Managed VPN meets the first-phase needs of the records team\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">Recommended: managed VPN.</p>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-table data-inner=\\"options\\" label=\\"Three ways to connect, by criterion\\"></cf-table>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">9</p>\\n  </footer>\\n</section>",
    "innerSettings": {
      "options": {
        "columns": [
          {
            "label": "Criterion"
          },
          {
            "label": "Managed VPN (recommended)"
          },
          {
            "label": "Dedicated link"
          },
          {
            "label": "Partner link"
          }
        ],
        "rows": [
          [
            "Bandwidth",
            {
              "text": "Up to 3 Gbps per tunnel",
              "tone": "success"
            },
            {
              "text": "10 or 100 Gbps",
              "tone": "success"
            },
            {
              "text": "50 Mbps to 50 Gbps",
              "tone": "success"
            }
          ],
          [
            "Monthly cost",
            {
              "text": "Lowest of the 3",
              "tone": "success"
            },
            {
              "text": "Highest of the 3",
              "tone": "neutral"
            },
            {
              "text": "Middle of the 3",
              "tone": "warning"
            }
          ],
          [
            "Time to deliver",
            {
              "text": "Days",
              "tone": "success"
            },
            {
              "text": "Months",
              "tone": "neutral"
            },
            {
              "text": "Weeks",
              "tone": "warning"
            }
          ]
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
}`,...rm.parameters?.docs?.source}}},im.parameters={...im.parameters,docs:{...im.parameters?.docs,source:{originalSource:`{
  "name": "Two options",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"comparison-move\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"comparison-move\\">\\n      Moving the storefront as it is costs less in the first year\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-table\\n      data-inner=\\"moves\\"\\n      label=\\"Two ways to move the storefront, by criterion\\"\\n      striped\\n    ></cf-table>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Platform team estimate, October 2026.\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">11</p>\\n  </footer>\\n</section>",
    "innerSettings": {
      "moves": {
        "columns": [
          {
            "label": "Criterion"
          },
          {
            "label": "Move as it is"
          },
          {
            "label": "Rebuild on containers"
          }
        ],
        "rows": [
          [
            "Cost in the first year",
            {
              "text": "$310,000",
              "tone": "success"
            },
            {
              "text": "$540,000",
              "tone": "neutral"
            }
          ],
          [
            "Cost per year after",
            {
              "text": "$220,000",
              "tone": "warning"
            },
            {
              "text": "$150,000",
              "tone": "success"
            }
          ],
          [
            "Ready by",
            {
              "text": "March 2027",
              "tone": "success"
            },
            {
              "text": "September 2027",
              "tone": "warning"
            }
          ]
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
}`,...im.parameters?.docs?.source}}}})))()}var sm=t({Sample1:()=>lm,__namedExportsOrder:()=>um,default:()=>cm}),cm,lm,um;function dm(){return(dm=e((()=>{n(),cm={render:r,title:`Examples/Slides/Content slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"One message, and the few facts that support it. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) whose title states the message, with a lead line, an [`unordered-list`](?path=/docs/components-content-unordered-list--docs), and a plain [`callout`](?path=/docs/components-callouts-callout--docs) for what the audience should do."}},confection:{guidance:``,components:{},events:[]}}},lm={name:`A list, and what to do`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="content-findings">
  <header class="cf-slide-frame__header">
    <p class="cf-eyebrow-label">Security</p>
    <h2 class="cf-slide-frame__title" id="content-findings">
      Open critical findings fell from 13 to 4 in two months
    </h2>
    <p class="cf-slide-frame__lead">
      Fixes at the level of the organization closed most of them at once.
    </p>
  </header>
  <div class="cf-slide-frame__body">
    <cf-unordered-list spaced>
      <li>Automatic scans run on every project each night.</li>
      <li>
        7 findings closed when public storage was turned off for all teams.
      </li>
      <li>The 4 that are open belong to 2 projects, and each has an owner.</li>
    </cf-unordered-list>
    <cf-callout variant="neutral" plain>Close the last 4 findings before the cutover on December 8.</cf-callout>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">
      <strong>Source:</strong> Security scan of October 30, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">7</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},um=[`Sample1`],lm.parameters={...lm.parameters,docs:{...lm.parameters?.docs,source:{originalSource:`{
  "name": "A list, and what to do",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"content-findings\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-eyebrow-label\\">Security</p>\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"content-findings\\">\\n      Open critical findings fell from 13 to 4 in two months\\n    </h2>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      Fixes at the level of the organization closed most of them at once.\\n    </p>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-unordered-list spaced>\\n      <li>Automatic scans run on every project each night.</li>\\n      <li>\\n        7 findings closed when public storage was turned off for all teams.\\n      </li>\\n      <li>The 4 that are open belong to 2 projects, and each has an owner.</li>\\n    </cf-unordered-list>\\n    <cf-callout variant=\\"neutral\\" plain>Close the last 4 findings before the cutover on December 8.</cf-callout>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Security scan of October 30, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">7</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...lm.parameters?.docs?.source}}}})))()}var fm=t({Sample1:()=>mm,Sample2:()=>hm,__namedExportsOrder:()=>gm,default:()=>pm}),pm,mm,hm,gm;function _m(){return(_m=e((()=>{n(),pm={render:r,title:`Examples/Slides/Image slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"One picture that proves the title, with a caption that says what it shows and where it comes from. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a [`figure-and-caption`](?path=/docs/components-content-figure-and-caption--docs) in its body. For a picture beside the text, the body is a [`grid`](?path=/docs/components-layout-primitives-grid--docs) of two columns with the caption in the first and the picture in the second. The picture has a text for people who cannot see it."}},confection:{guidance:``,components:{},events:[]}}},mm={name:`A picture with its caption`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="image-portal">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="image-portal">
      The records team storefront portal runs in the landing zone
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-figure-and-caption>
      <svg
        viewBox="0 0 960 300"
        role="img"
        aria-label="Home page of the storefront portal with a banner and 3 task cards."
        style="inline-size: 100%; block-size: auto; display: block"
      >
        <rect
          width="960"
          height="300"
          style="fill: var(--cf-color-background-surface-subtle)"
        ></rect>
        <rect
          width="960"
          height="90"
          style="fill: var(--cf-color-background-brand)"
        ></rect>
        <rect
          x="60"
          y="28"
          width="360"
          height="16"
          rx="4"
          style="fill: var(--cf-color-text-on-brand)"
        ></rect>
        <rect
          x="60"
          y="56"
          width="240"
          height="10"
          rx="4"
          style="fill: var(--cf-color-text-on-brand); opacity: 0.6"
        ></rect>
        <rect
          x="60"
          y="130"
          width="250"
          height="130"
          rx="8"
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)"
        ></rect>
        <rect
          x="355"
          y="130"
          width="250"
          height="130"
          rx="8"
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)"
        ></rect>
        <rect
          x="650"
          y="130"
          width="250"
          height="130"
          rx="8"
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)"
        ></rect>
      </svg>
      <span slot="caption">
        Layout of the storefront portal home page in October 2026: a banner and
        3 task cards. Source: records team.
      </span>
    </cf-figure-and-caption>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">12</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},hm={name:`The picture beside the text`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="image-split">
  <div class="cf-slide-frame__body">
    <div class="cf-grid cf-grid--cols-2">
      <div class="cf-stack">
        <h2 class="cf-slide-frame__title" id="image-split">
          The portal served 3.1 million filers in October
        </h2>
        <p class="cf-body-text">
          Layout of the storefront portal home page in October 2026: a banner
          and 3 task cards. Source: records team.
        </p>
      </div>
      <svg
        viewBox="0 0 960 300"
        role="img"
        aria-label="Home page of the storefront portal with a banner and 3 task cards."
        style="inline-size: 100%; block-size: auto; display: block"
      >
        <rect
          width="960"
          height="300"
          style="fill: var(--cf-color-background-surface-subtle)"
        ></rect>
        <rect
          width="960"
          height="90"
          style="fill: var(--cf-color-background-brand)"
        ></rect>
        <rect
          x="60"
          y="28"
          width="360"
          height="16"
          rx="4"
          style="fill: var(--cf-color-text-on-brand)"
        ></rect>
        <rect
          x="60"
          y="56"
          width="240"
          height="10"
          rx="4"
          style="fill: var(--cf-color-text-on-brand); opacity: 0.6"
        ></rect>
        <rect
          x="60"
          y="130"
          width="250"
          height="130"
          rx="8"
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)"
        ></rect>
        <rect
          x="355"
          y="130"
          width="250"
          height="130"
          rx="8"
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)"
        ></rect>
        <rect
          x="650"
          y="130"
          width="250"
          height="130"
          rx="8"
          style="fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)"
        ></rect>
      </svg>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">16</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},gm=[`Sample1`,`Sample2`],mm.parameters={...mm.parameters,docs:{...mm.parameters?.docs,source:{originalSource:`{
  "name": "A picture with its caption",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"image-portal\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"image-portal\\">\\n      The records team storefront portal runs in the landing zone\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-figure-and-caption>\\n      <svg\\n        viewBox=\\"0 0 960 300\\"\\n        role=\\"img\\"\\n        aria-label=\\"Home page of the storefront portal with a banner and 3 task cards.\\"\\n        style=\\"inline-size: 100%; block-size: auto; display: block\\"\\n      >\\n        <rect\\n          width=\\"960\\"\\n          height=\\"300\\"\\n          style=\\"fill: var(--cf-color-background-surface-subtle)\\"\\n        ></rect>\\n        <rect\\n          width=\\"960\\"\\n          height=\\"90\\"\\n          style=\\"fill: var(--cf-color-background-brand)\\"\\n        ></rect>\\n        <rect\\n          x=\\"60\\"\\n          y=\\"28\\"\\n          width=\\"360\\"\\n          height=\\"16\\"\\n          rx=\\"4\\"\\n          style=\\"fill: var(--cf-color-text-on-brand)\\"\\n        ></rect>\\n        <rect\\n          x=\\"60\\"\\n          y=\\"56\\"\\n          width=\\"240\\"\\n          height=\\"10\\"\\n          rx=\\"4\\"\\n          style=\\"fill: var(--cf-color-text-on-brand); opacity: 0.6\\"\\n        ></rect>\\n        <rect\\n          x=\\"60\\"\\n          y=\\"130\\"\\n          width=\\"250\\"\\n          height=\\"130\\"\\n          rx=\\"8\\"\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)\\"\\n        ></rect>\\n        <rect\\n          x=\\"355\\"\\n          y=\\"130\\"\\n          width=\\"250\\"\\n          height=\\"130\\"\\n          rx=\\"8\\"\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)\\"\\n        ></rect>\\n        <rect\\n          x=\\"650\\"\\n          y=\\"130\\"\\n          width=\\"250\\"\\n          height=\\"130\\"\\n          rx=\\"8\\"\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)\\"\\n        ></rect>\\n      </svg>\\n      <span slot=\\"caption\\">\\n        Layout of the storefront portal home page in October 2026: a banner and\\n        3 task cards. Source: records team.\\n      </span>\\n    </cf-figure-and-caption>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">12</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...mm.parameters?.docs?.source}}},hm.parameters={...hm.parameters,docs:{...hm.parameters?.docs,source:{originalSource:`{
  "name": "The picture beside the text",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"image-split\\">\\n  <div class=\\"cf-slide-frame__body\\">\\n    <div class=\\"cf-grid cf-grid--cols-2\\">\\n      <div class=\\"cf-stack\\">\\n        <h2 class=\\"cf-slide-frame__title\\" id=\\"image-split\\">\\n          The portal served 3.1 million filers in October\\n        </h2>\\n        <p class=\\"cf-body-text\\">\\n          Layout of the storefront portal home page in October 2026: a banner\\n          and 3 task cards. Source: records team.\\n        </p>\\n      </div>\\n      <svg\\n        viewBox=\\"0 0 960 300\\"\\n        role=\\"img\\"\\n        aria-label=\\"Home page of the storefront portal with a banner and 3 task cards.\\"\\n        style=\\"inline-size: 100%; block-size: auto; display: block\\"\\n      >\\n        <rect\\n          width=\\"960\\"\\n          height=\\"300\\"\\n          style=\\"fill: var(--cf-color-background-surface-subtle)\\"\\n        ></rect>\\n        <rect\\n          width=\\"960\\"\\n          height=\\"90\\"\\n          style=\\"fill: var(--cf-color-background-brand)\\"\\n        ></rect>\\n        <rect\\n          x=\\"60\\"\\n          y=\\"28\\"\\n          width=\\"360\\"\\n          height=\\"16\\"\\n          rx=\\"4\\"\\n          style=\\"fill: var(--cf-color-text-on-brand)\\"\\n        ></rect>\\n        <rect\\n          x=\\"60\\"\\n          y=\\"56\\"\\n          width=\\"240\\"\\n          height=\\"10\\"\\n          rx=\\"4\\"\\n          style=\\"fill: var(--cf-color-text-on-brand); opacity: 0.6\\"\\n        ></rect>\\n        <rect\\n          x=\\"60\\"\\n          y=\\"130\\"\\n          width=\\"250\\"\\n          height=\\"130\\"\\n          rx=\\"8\\"\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)\\"\\n        ></rect>\\n        <rect\\n          x=\\"355\\"\\n          y=\\"130\\"\\n          width=\\"250\\"\\n          height=\\"130\\"\\n          rx=\\"8\\"\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)\\"\\n        ></rect>\\n        <rect\\n          x=\\"650\\"\\n          y=\\"130\\"\\n          width=\\"250\\"\\n          height=\\"130\\"\\n          rx=\\"8\\"\\n          style=\\"fill: var(--cf-color-background-surface); stroke: var(--cf-color-border-subtle)\\"\\n        ></rect>\\n      </svg>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">16</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...hm.parameters?.docs?.source}}}})))()}var eh=t({Sample1:()=>nh,Sample2:()=>rh,__namedExportsOrder:()=>ih,default:()=>th}),th,nh,rh,ih;function ah(){return(ah=e((()=>{n(),th={render:r,title:`Examples/Slides/Layer stack slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The layers of a system from the top down, with what each holds and who owns it. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a tight [`stack`](?path=/docs/components-layout-primitives-stack--docs) of subtle [`card`](?path=/docs/components-cards-card--docs)s, and each card is a [`grid`](?path=/docs/components-layout-primitives-grid--docs) of three columns: the name, what the layer holds, and its owner. The top layer is the one closest to the reader of the slide."}},confection:{guidance:``,components:{},events:[]}}},nh={name:`Five layers with their owners`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="layers-five">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="layers-five">
      5 layers separate business unit work from platform controls
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <div class="cf-stack cf-stack--tight">
      <cf-card variant="subtle">
        <div class="cf-grid cf-grid--cols-3">
          <strong>Business unit workloads</strong><span>Applications and
          data</span><span class="cf-caption-text">Business unit or
          vendor</span>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-grid cf-grid--cols-3">
          <strong>Business unit bootstrap</strong><span>Project, service account
          and sign-on mapping</span><span class="cf-caption-text">Platform
          team</span>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-grid cf-grid--cols-3">
          <strong>Shared networking</strong><span>VPN to on-premises and shared
          network hub</span><span class="cf-caption-text">Platform team</span>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-grid cf-grid--cols-3">
          <strong>Organization policy</strong><span>Folders and security
          rules</span><span class="cf-caption-text">Platform team</span>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-grid cf-grid--cols-3">
          <strong>Cloud provider</strong><span>Data centers, hardware and
          managed services</span><span class="cf-caption-text">Provider</span>
        </div>
      </cf-card>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">13</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rh={name:`Three layers`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="layers-three">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="layers-three">
      Business units own only the top layer
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <div class="cf-stack cf-stack--tight">
      <cf-card variant="subtle">
        <div class="cf-grid cf-grid--cols-3">
          <strong>Business unit workloads</strong><span>Applications and
          data</span><span class="cf-caption-text">Business unit or
          vendor</span>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-grid cf-grid--cols-3">
          <strong>Business unit bootstrap</strong><span>Project, service account
          and sign-on mapping</span><span class="cf-caption-text">Platform
          team</span>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-grid cf-grid--cols-3">
          <strong>Shared networking</strong><span>VPN to on-premises and shared
          network hub</span><span class="cf-caption-text">Platform team</span>
        </div>
      </cf-card>
    </div>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">14</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ih=[`Sample1`,`Sample2`],nh.parameters={...nh.parameters,docs:{...nh.parameters?.docs,source:{originalSource:`{
  "name": "Five layers with their owners",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"layers-five\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"layers-five\\">\\n      5 layers separate business unit work from platform controls\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-grid cf-grid--cols-3\\">\\n          <strong>Business unit workloads</strong><span>Applications and\\n          data</span><span class=\\"cf-caption-text\\">Business unit or\\n          vendor</span>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-grid cf-grid--cols-3\\">\\n          <strong>Business unit bootstrap</strong><span>Project, service account\\n          and sign-on mapping</span><span class=\\"cf-caption-text\\">Platform\\n          team</span>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-grid cf-grid--cols-3\\">\\n          <strong>Shared networking</strong><span>VPN to on-premises and shared\\n          network hub</span><span class=\\"cf-caption-text\\">Platform team</span>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-grid cf-grid--cols-3\\">\\n          <strong>Organization policy</strong><span>Folders and security\\n          rules</span><span class=\\"cf-caption-text\\">Platform team</span>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-grid cf-grid--cols-3\\">\\n          <strong>Cloud provider</strong><span>Data centers, hardware and\\n          managed services</span><span class=\\"cf-caption-text\\">Provider</span>\\n        </div>\\n      </cf-card>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">13</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...nh.parameters?.docs?.source}}},rh.parameters={...rh.parameters,docs:{...rh.parameters?.docs,source:{originalSource:`{
  "name": "Three layers",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"layers-three\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"layers-three\\">\\n      Business units own only the top layer\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <div class=\\"cf-stack cf-stack--tight\\">\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-grid cf-grid--cols-3\\">\\n          <strong>Business unit workloads</strong><span>Applications and\\n          data</span><span class=\\"cf-caption-text\\">Business unit or\\n          vendor</span>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-grid cf-grid--cols-3\\">\\n          <strong>Business unit bootstrap</strong><span>Project, service account\\n          and sign-on mapping</span><span class=\\"cf-caption-text\\">Platform\\n          team</span>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-grid cf-grid--cols-3\\">\\n          <strong>Shared networking</strong><span>VPN to on-premises and shared\\n          network hub</span><span class=\\"cf-caption-text\\">Platform team</span>\\n        </div>\\n      </cf-card>\\n    </div>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">14</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...rh.parameters?.docs?.source}}}})))()}var oh=t({Sample1:()=>ch,__namedExportsOrder:()=>lh,default:()=>sh}),sh,ch,lh;function uh(){return(uh=e((()=>{n(),sh={render:r,title:`Examples/Slides/Metrics slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The 3 to 6 figures of one period, under a title that says what they add up to. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a [`grid`](?path=/docs/components-layout-primitives-grid--docs) of cards, and each [`card`](?path=/docs/components-cards-card--docs) holds a [`big-number-block`](?path=/docs/components-slides-big-number-block--docs), which names the change and says whether it is good."}},confection:{guidance:``,components:{},events:[]}}},ch={name:`Six figures of a month`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="metrics-six">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="metrics-six">
      Cloud use grew in October, and cost less
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <div class="cf-grid cf-grid--tight cf-grid--cols-3">
      <cf-card variant="subtle">
        <div class="cf-big-number-block cf-big-number-block--compact">
          <p class="cf-big-number-block__label">Workloads in production</p>
          <p class="cf-big-number-block__value">47</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better">
            Up 4 from September
          </p>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-big-number-block cf-big-number-block--compact">
          <p class="cf-big-number-block__label">Teams on the platform</p>
          <p class="cf-big-number-block__value">19</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better">
            Up 2 from September
          </p>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-big-number-block cf-big-number-block--compact">
          <p class="cf-big-number-block__label">Monthly spend</p>
          <p class="cf-big-number-block__value">$412K</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">
            Down $38K
          </p>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-big-number-block cf-big-number-block--compact">
          <p class="cf-big-number-block__label">Open critical findings</p>
          <p class="cf-big-number-block__value">4</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better">
            Down 9 from September
          </p>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-big-number-block cf-big-number-block--compact">
          <p class="cf-big-number-block__label">Days to close a finding</p>
          <p class="cf-big-number-block__value">12</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--worse">
            Up 3 from September
          </p>
        </div>
      </cf-card>
      <cf-card variant="subtle">
        <div class="cf-big-number-block cf-big-number-block--compact">
          <p class="cf-big-number-block__label">Time without service</p>
          <p class="cf-big-number-block__value">0 min</p>
          <p class="cf-big-number-block__comparison cf-big-number-block__comparison--flat">
            No change
          </p>
        </div>
      </cf-card>
    </div>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">
      <strong>Source:</strong> Platform records, October 31, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">4</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},lh=[`Sample1`],ch.parameters={...ch.parameters,docs:{...ch.parameters?.docs,source:{originalSource:`{
  "name": "Six figures of a month",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"metrics-six\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"metrics-six\\">\\n      Cloud use grew in October, and cost less\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <div class=\\"cf-grid cf-grid--tight cf-grid--cols-3\\">\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-big-number-block cf-big-number-block--compact\\">\\n          <p class=\\"cf-big-number-block__label\\">Workloads in production</p>\\n          <p class=\\"cf-big-number-block__value\\">47</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better\\">\\n            Up 4 from September\\n          </p>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-big-number-block cf-big-number-block--compact\\">\\n          <p class=\\"cf-big-number-block__label\\">Teams on the platform</p>\\n          <p class=\\"cf-big-number-block__value\\">19</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--better\\">\\n            Up 2 from September\\n          </p>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-big-number-block cf-big-number-block--compact\\">\\n          <p class=\\"cf-big-number-block__label\\">Monthly spend</p>\\n          <p class=\\"cf-big-number-block__value\\">$412K</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better\\">\\n            Down $38K\\n          </p>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-big-number-block cf-big-number-block--compact\\">\\n          <p class=\\"cf-big-number-block__label\\">Open critical findings</p>\\n          <p class=\\"cf-big-number-block__value\\">4</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--down cf-big-number-block__comparison--better\\">\\n            Down 9 from September\\n          </p>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-big-number-block cf-big-number-block--compact\\">\\n          <p class=\\"cf-big-number-block__label\\">Days to close a finding</p>\\n          <p class=\\"cf-big-number-block__value\\">12</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--up cf-big-number-block__comparison--worse\\">\\n            Up 3 from September\\n          </p>\\n        </div>\\n      </cf-card>\\n      <cf-card variant=\\"subtle\\">\\n        <div class=\\"cf-big-number-block cf-big-number-block--compact\\">\\n          <p class=\\"cf-big-number-block__label\\">Time without service</p>\\n          <p class=\\"cf-big-number-block__value\\">0 min</p>\\n          <p class=\\"cf-big-number-block__comparison cf-big-number-block__comparison--flat\\">\\n            No change\\n          </p>\\n        </div>\\n      </cf-card>\\n    </div>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Platform records, October 31, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">4</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ch.parameters?.docs?.source}}}})))()}var dh=t({Sample1:()=>ph,Sample2:()=>mh,__namedExportsOrder:()=>hh,default:()=>fh}),fh,ph,mh,hh;function gh(){return(gh=e((()=>{n(),fh={render:r,title:`Examples/Slides/Quote slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"One statement in large type: the message of the talk, or the words of a person. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a centered header that holds a title in the display size, or a [`pull-quote`](?path=/docs/components-content-pull-quote--docs)."}},confection:{guidance:``,components:{},events:[]}}},ph={name:`The message of the talk`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="quote-message">
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <h2
      class="cf-slide-frame__title cf-slide-frame__title--display-md"
      id="quote-message"
    >
      Every workload runs inside the same guardrails
    </h2>
  </header>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">8</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},mh={name:`The words of a person`,args:{innerHTML:`<section class="cf-slide-frame" aria-label="What the records team says">
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <cf-pull-quote name="Dana Whitfield" detail="Operations lead">
      The first cutover took one weekend, and no customer noticed.
    </cf-pull-quote>
  </header>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">9</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},hh=[`Sample1`,`Sample2`],ph.parameters={...ph.parameters,docs:{...ph.parameters?.docs,source:{originalSource:`{
  "name": "The message of the talk",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"quote-message\\">\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <h2\\n      class=\\"cf-slide-frame__title cf-slide-frame__title--display-md\\"\\n      id=\\"quote-message\\"\\n    >\\n      Every workload runs inside the same guardrails\\n    </h2>\\n  </header>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">8</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ph.parameters?.docs?.source}}},mh.parameters={...mh.parameters,docs:{...mh.parameters?.docs,source:{originalSource:`{
  "name": "The words of a person",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-label=\\"What the records team says\\">\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <cf-pull-quote name=\\"Dana Whitfield\\" detail=\\"Operations lead\\">\\n      The first cutover took one weekend, and no customer noticed.\\n    </cf-pull-quote>\\n  </header>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">9</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...mh.parameters?.docs?.source}}}})))()}var _h=t({Sample1:()=>tg,Sample2:()=>ng,__namedExportsOrder:()=>rg,default:()=>eg}),eg,tg,ng,rg;function ig(){return(ig=e((()=>{n(),eg={render:r,title:`Examples/Slides/Speaker notes`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:'What the speaker says with a slide, for the printed handout and the rehearsal. The notes are a [`stack`](?path=/docs/components-layout-primitives-stack--docs) of [`body-text`](?path=/docs/components-text-styles-body-text--docs) paragraphs under an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), and a cue such as "Pause" or "Next slide" is bold at the start of its paragraph. Beside a slide they stand in a [`grid`](?path=/docs/components-layout-primitives-grid--docs) with a side column. The audience does not see the notes.'}},confection:{guidance:``,components:{},events:[]}}},tg={name:`The notes alone`,args:{innerHTML:`<section class="cf-stack" aria-label="Speaker notes">
  <p class="cf-eyebrow-label">Speaker notes</p>
  <p class="cf-body-text">
    State the title first: cloud spend fell 8 percent in October. Spend was
    $412K, down from $450K in September.
  </p>
  <p class="cf-body-text">
    <strong>Pause.</strong> The drop comes from the records team moving its
    batch jobs to a managed pipeline, which finished 40 percent faster at lower
    cost.
  </p>
  <p class="cf-body-text">
    <strong>Next slide.</strong> Open critical findings, which fell from 13 to
    4.
  </p>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},ng={name:`The notes beside their slide`,args:{innerHTML:`<div class="cf-grid cf-grid--side-end">
  <section class="cf-slide-frame" aria-labelledby="notes-spend">
    <header class="cf-slide-frame__header">
      <p class="cf-eyebrow-label">Cost</p>
      <h2 class="cf-slide-frame__title" id="notes-spend">
        Cloud spend fell 8 percent in October
      </h2>
    </header>
    <div class="cf-slide-frame__body">
      <cf-stat-block
        value="$412K"
        label="Spend in October"
        delta="8 percent"
        direction="down"
        sentiment="positive"
        context="from September"
      ></cf-stat-block>
    </div>
    <footer class="cf-slide-footer">
      <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
      <p class="cf-slide-footer__number">4</p>
    </footer>
  </section>
  <section class="cf-stack" aria-label="Speaker notes">
    <p class="cf-eyebrow-label">Speaker notes</p>
    <p class="cf-body-text">
      State the title first: cloud spend fell 8 percent in October. Spend was
      $412K, down from $450K in September.
    </p>
    <p class="cf-body-text">
      <strong>Pause.</strong> The drop comes from the records team moving its
      batch jobs to a managed pipeline, which finished 40 percent faster at
      lower cost.
    </p>
    <p class="cf-body-text">
      <strong>Next slide.</strong> Open critical findings, which fell from 13 to
      4.
    </p>
  </section>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},rg=[`Sample1`,`Sample2`],tg.parameters={...tg.parameters,docs:{...tg.parameters?.docs,source:{originalSource:`{
  "name": "The notes alone",
  "args": {
    "innerHTML": "<section class=\\"cf-stack\\" aria-label=\\"Speaker notes\\">\\n  <p class=\\"cf-eyebrow-label\\">Speaker notes</p>\\n  <p class=\\"cf-body-text\\">\\n    State the title first: cloud spend fell 8 percent in October. Spend was\\n    $412K, down from $450K in September.\\n  </p>\\n  <p class=\\"cf-body-text\\">\\n    <strong>Pause.</strong> The drop comes from the records team moving its\\n    batch jobs to a managed pipeline, which finished 40 percent faster at lower\\n    cost.\\n  </p>\\n  <p class=\\"cf-body-text\\">\\n    <strong>Next slide.</strong> Open critical findings, which fell from 13 to\\n    4.\\n  </p>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...tg.parameters?.docs?.source}}},ng.parameters={...ng.parameters,docs:{...ng.parameters?.docs,source:{originalSource:`{
  "name": "The notes beside their slide",
  "args": {
    "innerHTML": "<div class=\\"cf-grid cf-grid--side-end\\">\\n  <section class=\\"cf-slide-frame\\" aria-labelledby=\\"notes-spend\\">\\n    <header class=\\"cf-slide-frame__header\\">\\n      <p class=\\"cf-eyebrow-label\\">Cost</p>\\n      <h2 class=\\"cf-slide-frame__title\\" id=\\"notes-spend\\">\\n        Cloud spend fell 8 percent in October\\n      </h2>\\n    </header>\\n    <div class=\\"cf-slide-frame__body\\">\\n      <cf-stat-block\\n        value=\\"$412K\\"\\n        label=\\"Spend in October\\"\\n        delta=\\"8 percent\\"\\n        direction=\\"down\\"\\n        sentiment=\\"positive\\"\\n        context=\\"from September\\"\\n      ></cf-stat-block>\\n    </div>\\n    <footer class=\\"cf-slide-footer\\">\\n      <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n      <p class=\\"cf-slide-footer__number\\">4</p>\\n    </footer>\\n  </section>\\n  <section class=\\"cf-stack\\" aria-label=\\"Speaker notes\\">\\n    <p class=\\"cf-eyebrow-label\\">Speaker notes</p>\\n    <p class=\\"cf-body-text\\">\\n      State the title first: cloud spend fell 8 percent in October. Spend was\\n      $412K, down from $450K in September.\\n    </p>\\n    <p class=\\"cf-body-text\\">\\n      <strong>Pause.</strong> The drop comes from the records team moving its\\n      batch jobs to a managed pipeline, which finished 40 percent faster at\\n      lower cost.\\n    </p>\\n    <p class=\\"cf-body-text\\">\\n      <strong>Next slide.</strong> Open critical findings, which fell from 13 to\\n      4.\\n    </p>\\n  </section>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...ng.parameters?.docs?.source}}}})))()}var ag=t({Sample1:()=>sg,__namedExportsOrder:()=>cg,default:()=>og}),og,sg,cg;function lg(){return(lg=e((()=>{n(),og={render:r,title:`Examples/Slides/Table slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"Up to 6 rows that the audience has to read exactly, under a title that states what they show. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a [`table`](?path=/docs/components-data-display-table--docs), whose cells can hold a state with its color, and a plain [`callout`](?path=/docs/components-callouts-callout--docs) with what to do. The full table goes on an appendix slide."}},confection:{guidance:``,components:{},events:[]}}},sg={name:`Workloads and their state`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="table-ready">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="table-ready">
      2 of 4 workloads are ready for the cutover
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-table
      data-inner="ready"
      label="Workloads and their state before the cutover"
    ></cf-table>
    <cf-callout variant="neutral" plain>
      Close the 2 critical findings of the booking intake before December 8.
    </cf-callout>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">
      <strong>Source:</strong> Readiness review, October 30, 2026
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">9</p>
  </footer>
</section>`,innerSettings:{ready:{columns:[{label:`Team`},{label:`Workload`},{label:`Critical findings`,numeric:!0},{label:`State`}],rows:[[`Records`,`Storefront portal`,`0`,{text:`Ready`,tone:`success`}],[`Permits`,`Booking intake`,`2`,{text:`Blocked`,tone:`error`}],[`Finance`,`Billing export`,`0`,{text:`Ready`,tone:`success`}],[`Parks`,`Trail map`,`0`,{text:`At risk`,tone:`warning`}]]}}},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},cg=[`Sample1`],sg.parameters={...sg.parameters,docs:{...sg.parameters?.docs,source:{originalSource:`{
  "name": "Workloads and their state",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"table-ready\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"table-ready\\">\\n      2 of 4 workloads are ready for the cutover\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-table\\n      data-inner=\\"ready\\"\\n      label=\\"Workloads and their state before the cutover\\"\\n    ></cf-table>\\n    <cf-callout variant=\\"neutral\\" plain>\\n      Close the 2 critical findings of the booking intake before December 8.\\n    </cf-callout>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Readiness review, October 30, 2026\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">9</p>\\n  </footer>\\n</section>",
    "innerSettings": {
      "ready": {
        "columns": [
          {
            "label": "Team"
          },
          {
            "label": "Workload"
          },
          {
            "label": "Critical findings",
            "numeric": true
          },
          {
            "label": "State"
          }
        ],
        "rows": [
          [
            "Records",
            "Storefront portal",
            "0",
            {
              "text": "Ready",
              "tone": "success"
            }
          ],
          [
            "Permits",
            "Booking intake",
            "2",
            {
              "text": "Blocked",
              "tone": "error"
            }
          ],
          [
            "Finance",
            "Billing export",
            "0",
            {
              "text": "Ready",
              "tone": "success"
            }
          ],
          [
            "Parks",
            "Trail map",
            "0",
            {
              "text": "At risk",
              "tone": "warning"
            }
          ]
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
}`,...sg.parameters?.docs?.source}}}})))()}var ug=t({Sample1:()=>fg,Sample2:()=>pg,Sample3:()=>mg,__namedExportsOrder:()=>hg,default:()=>dg}),dg,fg,pg,mg,hg;function gg(){return(gg=e((()=>{n(),dg={render:r,title:`Examples/Slides/Timeline slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The milestones of a plan in order, with the date and the state of each. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a horizontal [`timeline`](?path=/docs/components-data-display-timeline--docs): each event has its date, its name, and its state in words. Keep to five milestones. For a plan in phases, show the timeline of the phases first, then one slide for each phase with the number of the phase in its eyebrow."}},confection:{guidance:``,components:{},events:[]}}},fg={name:`Five milestones with their states`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="timeline-five">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="timeline-five">
      The first 3 business units reach production by February 2027
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-timeline orientation="horizontal">
      <cf-timeline-event
        heading="Shared network and VPN live"
        time="May 2026"
        datetime="2026-05"
        status="success"
      >
        Complete
      </cf-timeline-event>
      <cf-timeline-event
        heading="Permits team in production"
        time="July 2026"
        datetime="2026-07"
        status="success"
      >
        Complete
      </cf-timeline-event>
      <cf-timeline-event
        heading="Records team storefront cutover"
        time="October 2026"
        datetime="2026-10"
        status="info"
      >
        In progress
      </cf-timeline-event>
      <cf-timeline-event
        heading="Analytics team in production"
        time="February 2027"
        datetime="2027-02"
        status="upcoming"
      >
        Planned
      </cf-timeline-event>
      <cf-timeline-event
        heading="Finance team in production"
        time="June 2027"
        datetime="2027-06"
        status="warning"
      >
        At risk
      </cf-timeline-event>
    </cf-timeline>
  </div>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">
      <strong>Source:</strong> Report date October 31, 2026.
    </p>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">5</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},pg={name:`A plan in phases`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="timeline-phases">
  <header class="cf-slide-frame__header">
    <h2 class="cf-slide-frame__title" id="timeline-phases">
      The cutover takes 3 phases in 2027
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-timeline orientation="horizontal">
      <cf-timeline-event
        heading="Foundation: network and VPN"
        time="March 2027"
        datetime="2027-03"
        status="upcoming"
      >
        Phase 1
      </cf-timeline-event>
      <cf-timeline-event
        heading="Data: replication"
        time="June 2027"
        datetime="2027-06"
        status="upcoming"
      >
        Phase 2
      </cf-timeline-event>
      <cf-timeline-event
        heading="Cutover: container service live"
        time="September 2027"
        datetime="2027-09"
        status="upcoming"
      >
        Phase 3
      </cf-timeline-event>
    </cf-timeline>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">14</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},mg={name:`The slide of one phase`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="timeline-phase-1">
  <header class="cf-slide-frame__header">
    <p class="cf-eyebrow-label">Phase 1 of 3, March 2027</p>
    <h2 class="cf-slide-frame__title" id="timeline-phase-1">
      The foundation connects the data center to the landing zone
    </h2>
  </header>
  <div class="cf-slide-frame__body">
    <cf-unordered-list>
      <li>Two VPN tunnels from the data center to the shared network hub</li>
      <li>Folders, projects and service accounts for the storefront</li>
      <li>
        Done when a test request reaches the new project from the data center
      </li>
    </cf-unordered-list>
  </div>
  <footer class="cf-slide-footer">
    <p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p>
    <p class="cf-slide-footer__number">15</p>
  </footer>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},hg=[`Sample1`,`Sample2`,`Sample3`],fg.parameters={...fg.parameters,docs:{...fg.parameters?.docs,source:{originalSource:`{
  "name": "Five milestones with their states",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"timeline-five\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"timeline-five\\">\\n      The first 3 business units reach production by February 2027\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-timeline orientation=\\"horizontal\\">\\n      <cf-timeline-event\\n        heading=\\"Shared network and VPN live\\"\\n        time=\\"May 2026\\"\\n        datetime=\\"2026-05\\"\\n        status=\\"success\\"\\n      >\\n        Complete\\n      </cf-timeline-event>\\n      <cf-timeline-event\\n        heading=\\"Permits team in production\\"\\n        time=\\"July 2026\\"\\n        datetime=\\"2026-07\\"\\n        status=\\"success\\"\\n      >\\n        Complete\\n      </cf-timeline-event>\\n      <cf-timeline-event\\n        heading=\\"Records team storefront cutover\\"\\n        time=\\"October 2026\\"\\n        datetime=\\"2026-10\\"\\n        status=\\"info\\"\\n      >\\n        In progress\\n      </cf-timeline-event>\\n      <cf-timeline-event\\n        heading=\\"Analytics team in production\\"\\n        time=\\"February 2027\\"\\n        datetime=\\"2027-02\\"\\n        status=\\"upcoming\\"\\n      >\\n        Planned\\n      </cf-timeline-event>\\n      <cf-timeline-event\\n        heading=\\"Finance team in production\\"\\n        time=\\"June 2027\\"\\n        datetime=\\"2027-06\\"\\n        status=\\"warning\\"\\n      >\\n        At risk\\n      </cf-timeline-event>\\n    </cf-timeline>\\n  </div>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Report date October 31, 2026.\\n    </p>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">5</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...fg.parameters?.docs?.source}}},pg.parameters={...pg.parameters,docs:{...pg.parameters?.docs,source:{originalSource:`{
  "name": "A plan in phases",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"timeline-phases\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"timeline-phases\\">\\n      The cutover takes 3 phases in 2027\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-timeline orientation=\\"horizontal\\">\\n      <cf-timeline-event\\n        heading=\\"Foundation: network and VPN\\"\\n        time=\\"March 2027\\"\\n        datetime=\\"2027-03\\"\\n        status=\\"upcoming\\"\\n      >\\n        Phase 1\\n      </cf-timeline-event>\\n      <cf-timeline-event\\n        heading=\\"Data: replication\\"\\n        time=\\"June 2027\\"\\n        datetime=\\"2027-06\\"\\n        status=\\"upcoming\\"\\n      >\\n        Phase 2\\n      </cf-timeline-event>\\n      <cf-timeline-event\\n        heading=\\"Cutover: container service live\\"\\n        time=\\"September 2027\\"\\n        datetime=\\"2027-09\\"\\n        status=\\"upcoming\\"\\n      >\\n        Phase 3\\n      </cf-timeline-event>\\n    </cf-timeline>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">14</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...pg.parameters?.docs?.source}}},mg.parameters={...mg.parameters,docs:{...mg.parameters?.docs,source:{originalSource:`{
  "name": "The slide of one phase",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"timeline-phase-1\\">\\n  <header class=\\"cf-slide-frame__header\\">\\n    <p class=\\"cf-eyebrow-label\\">Phase 1 of 3, March 2027</p>\\n    <h2 class=\\"cf-slide-frame__title\\" id=\\"timeline-phase-1\\">\\n      The foundation connects the data center to the landing zone\\n    </h2>\\n  </header>\\n  <div class=\\"cf-slide-frame__body\\">\\n    <cf-unordered-list>\\n      <li>Two VPN tunnels from the data center to the shared network hub</li>\\n      <li>Folders, projects and service accounts for the storefront</li>\\n      <li>\\n        Done when a test request reaches the new project from the data center\\n      </li>\\n    </cf-unordered-list>\\n  </div>\\n  <footer class=\\"cf-slide-footer\\">\\n    <p class=\\"cf-slide-footer__name\\">Cloud platform briefing, October 2026</p>\\n    <p class=\\"cf-slide-footer__number\\">15</p>\\n  </footer>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...mg.parameters?.docs?.source}}}})))()}var _g=t({Sample1:()=>t_,Sample2:()=>n_,__namedExportsOrder:()=>r_,default:()=>e_}),e_,t_,n_,r_;function i_(){return(i_=e((()=>{n(),e_={render:r,title:`Examples/Slides/Title slide`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:"The first slide of a talk, and the slide that opens each section. It is a [`slide-frame`](?path=/docs/components-slides-slide-frame--docs) with a centered header: an [`eyebrow-label`](?path=/docs/components-text-styles-eyebrow-label--docs), the title in a display size, and a lead. The line under it names the speaker and the date in [`caption-text`](?path=/docs/components-text-styles-caption-text--docs), and a [`status`](?path=/docs/components-status-status--docs) pill says whether the talk is a draft. The frame with the brand fill opens a section."}},confection:{guidance:``,components:{},events:[]}}},t_={name:`The first slide, marked as final`,args:{innerHTML:`<section class="cf-slide-frame" aria-labelledby="title-first">
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <p class="cf-eyebrow-label">Executive briefing</p>
    <h1
      class="cf-slide-frame__title cf-slide-frame__title--display-md"
      id="title-first"
    >
      Cloud adoption at the agency
    </h1>
    <p class="cf-slide-frame__lead">
      The new landing zone, the business units that moved in 2026, and the
      decisions needed for 2027.
    </p>
  </header>
  <div class="cf-slide-frame__source">
    <div class="cf-cluster cf-cluster--between">
      <p class="cf-caption-text">
        Alex Morgan, Platform team. November 12, 2026
      </p>
      <cf-status form="pill" tone="neutral" label="Final"></cf-status>
    </div>
  </div>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},n_={name:`The opening of a section, on the brand color`,args:{innerHTML:`<section
  class="cf-slide-frame cf-slide-frame--brand"
  aria-labelledby="title-section"
>
  <header class="cf-slide-frame__header cf-slide-frame__header--centered">
    <p class="cf-eyebrow-label">Section 2 of 4</p>
    <h1
      class="cf-slide-frame__title cf-slide-frame__title--display-md"
      id="title-section"
    >
      The new landing zone
    </h1>
    <p class="cf-slide-frame__lead">
      How the organization, folders, shared network and VPN fit together.
    </p>
  </header>
  <div class="cf-slide-frame__source">
    <p class="cf-caption-text">Cloud platform briefing, October 2026</p>
  </div>
</section>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},r_=[`Sample1`,`Sample2`],t_.parameters={...t_.parameters,docs:{...t_.parameters?.docs,source:{originalSource:`{
  "name": "The first slide, marked as final",
  "args": {
    "innerHTML": "<section class=\\"cf-slide-frame\\" aria-labelledby=\\"title-first\\">\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <p class=\\"cf-eyebrow-label\\">Executive briefing</p>\\n    <h1\\n      class=\\"cf-slide-frame__title cf-slide-frame__title--display-md\\"\\n      id=\\"title-first\\"\\n    >\\n      Cloud adoption at the agency\\n    </h1>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      The new landing zone, the business units that moved in 2026, and the\\n      decisions needed for 2027.\\n    </p>\\n  </header>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <div class=\\"cf-cluster cf-cluster--between\\">\\n      <p class=\\"cf-caption-text\\">\\n        Alex Morgan, Platform team. November 12, 2026\\n      </p>\\n      <cf-status form=\\"pill\\" tone=\\"neutral\\" label=\\"Final\\"></cf-status>\\n    </div>\\n  </div>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...t_.parameters?.docs?.source}}},n_.parameters={...n_.parameters,docs:{...n_.parameters?.docs,source:{originalSource:`{
  "name": "The opening of a section, on the brand color",
  "args": {
    "innerHTML": "<section\\n  class=\\"cf-slide-frame cf-slide-frame--brand\\"\\n  aria-labelledby=\\"title-section\\"\\n>\\n  <header class=\\"cf-slide-frame__header cf-slide-frame__header--centered\\">\\n    <p class=\\"cf-eyebrow-label\\">Section 2 of 4</p>\\n    <h1\\n      class=\\"cf-slide-frame__title cf-slide-frame__title--display-md\\"\\n      id=\\"title-section\\"\\n    >\\n      The new landing zone\\n    </h1>\\n    <p class=\\"cf-slide-frame__lead\\">\\n      How the organization, folders, shared network and VPN fit together.\\n    </p>\\n  </header>\\n  <div class=\\"cf-slide-frame__source\\">\\n    <p class=\\"cf-caption-text\\">Cloud platform briefing, October 2026</p>\\n  </div>\\n</section>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...n_.parameters?.docs?.source}}}})))()}export{ol as access_page_stories_exports,is as address_form_stories_exports,md as agenda_slide_stories_exports,nf as appendix_slide_stories_exports,ou as approval_request_stories_exports,gn as architecture_sheet_stories_exports,lf as architecture_slide_stories_exports,pt as burn_down_and_burn_up_stories_exports,mf as capability_map_slide_stories_exports,np as chart_slide_stories_exports,us as check_your_answers_stories_exports,sp as closing_slide_stories_exports,pp as columns_slide_stories_exports,tm as comparison_slide_stories_exports,fl as confirmation_page_stories_exports,he as contact_card_stories_exports,sm as content_slide_stories_exports,nr as cover_page_stories_exports,pu as dashboard_stories_exports,or as decision_request_stories_exports,ur as document_title_block_stories_exports,mr as draft_marker_stories_exports,so as emails_stories_exports,ei as executive_summary_stories_exports,ii as findings_summary_stories_exports,ci as handling_level_stories_exports,fm as image_slide_stories_exports,tt as incident_notice_stories_exports,dl as init_access_page_stories,ls as init_address_form_stories,tf as init_agenda_slide_stories,cf as init_appendix_slide_stories,fu as init_approval_request_stories,tr as init_architecture_sheet_stories,pf as init_architecture_slide_stories,gt as init_burn_down_and_burn_up_stories,tp as init_capability_map_slide_stories,op as init_chart_slide_stories,hs as init_check_your_answers_stories,fp as init_closing_slide_stories,em as init_columns_slide_stories,om as init_comparison_slide_stories,_l as init_confirmation_page_stories,et as init_contact_card_stories,dm as init_content_slide_stories,ar as init_cover_page_stories,ed as init_dashboard_stories,lr as init_decision_request_stories,pr as init_document_title_block_stories,_r as init_draft_marker_stories,ho as init_emails_stories,ri as init_executive_summary_stories,si as init_findings_summary_stories,di as init_handling_level_stories,_m as init_image_slide_stories,it as init_incident_notice_stories,ah as init_layer_stack_slide_stories,hi as init_letter_document_stories,ta as init_letterhead_stories,aa as init_memo_document_stories,uh as init_metrics_slide_stories,rs as init_newsletter_stories,la as init_one_pager_stories,sn as init_ownership_chart_stories,ic as init_page_feedback_stories,pa as init_policy_document_stories,oe as init_print_control_stories,gh as init_quote_slide_stories,eo as init_recommendation_stories,od as init_review_decision_stories,oo as init_revision_history_table_stories,gc as init_settings_menu_stories,pd as init_settings_screen_stories,ig as init_speaker_notes_stories,ct as init_status_card_stories,au as init_status_page_stories,ft as init_summary_card_stories,dn as init_supply_chain_stories,hn as init_system_with_partners_stories,lg as init_table_slide_stories,uc as init_task_list_stories,ue as init_theme_choice_stories,nn as init_throughput_stories,gg as init_timeline_slide_stories,i_ as init_title_slide_stories,al as init_user_menu_stories,me as init_value_to_copy_stories,eh as layer_stack_slide_stories_exports,fi as letter_document_stories_exports,gi as letterhead_stories_exports,na as memo_document_stories_exports,oh as metrics_slide_stories_exports,go as newsletter_stories_exports,oa as one_pager_stories_exports,rn as ownership_chart_stories_exports,gs as page_feedback_stories_exports,ua as policy_document_stories_exports,ee as print_control_stories_exports,dh as quote_slide_stories_exports,ma as recommendation_stories_exports,td as review_decision_stories_exports,to as revision_history_table_stories_exports,dc as settings_menu_stories_exports,sd as settings_screen_stories_exports,_h as speaker_notes_stories_exports,at as status_card_stories_exports,eu as status_page_stories_exports,lt as summary_card_stories_exports,cn as supply_chain_stories_exports,fn as system_with_partners_stories_exports,ag as table_slide_stories_exports,ac as task_list_stories_exports,se as theme_choice_stories_exports,_t as throughput_stories_exports,ug as timeline_slide_stories_exports,_g as title_slide_stories_exports,_c as user_menu_stories_exports,de as value_to_copy_stories_exports};