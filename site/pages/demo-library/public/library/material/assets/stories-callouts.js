import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-callouts-callout`,title:`Components/Callouts/Callout: cf-callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},color:{control:`select`,options:[`brand`,`error`,`info`,`neutral`,`success`,`warning`,`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`],name:`color`,description:`The color, in place of the color of the type: info, success, warning, error, neutral, brand, or a color of the chart palette from 1 to 8.`,table:{category:`Settings`,type:{summary:`CalloutColor`,detail:`export type CalloutColor = BadgeTone | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;`}}},heading:{control:`text`,name:`heading`,description:`The title. Without it the title of the type is shown, when the type has one. Set it to an empty text for no title.`,table:{category:`Settings`,type:{summary:`string`}}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The icon, in place of the icon of the type.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},live:{control:`boolean`,name:`live`,description:`Has a screen reader say the callout when it appears. Set it on a callout that a user action brings up. An error interrupts, any other waits.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},strong:{control:`boolean`,name:`strong`,description:`Fills the callout with its color, for the one message a page leads with.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`brand`,`error`,`info`,`insight`,`neutral`,`restricted`,`success`,`warning`],name:`variant`,description:"The type of callout: info, success, warning, error, neutral, brand, restricted, insight, or a name given to `defineCallout`.",table:{category:`Settings`,type:{summary:`CalloutVariant`,detail:`export type CalloutVariant = CalloutTypeName | (string & Record<never, never>);`},defaultValue:{summary:`"info"`}}},"cf-callout slot ":{name:`default`,description:`The message: text, or any other components.`,control:!1,table:{category:`Slots`}},"cf-callout slot actions":{name:`actions`,description:`1 or 2 links or buttons for the next step.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A callout sets one message apart from the text around it. The `variant` attribute names its type, which gives the color, the icon and, for `restricted` and `insight`, the title. The message between the tags is any content. An application defines types of its own with the function `defineCallout`, and uses them by name on every page.\n\n`<cf-callout>`"}},confection:{title:`Callout`,guidance:'## When to use\n\n- Set one message apart from the text around it: a note, a finished step, a deadline, a problem that blocks the reader, or a legal limit.\n- Lead a report or a section with its one conclusion: the type `insight`.\n- Repeat a kind of message that only your product has, such as a tip or an exercise: define a type of your own with `defineCallout`, and use it by name.\n\n## When not to use\n\n- The message applies to the whole page or site: use [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- The message closes by itself: use [`toast`](?path=/docs/components-feedback-toast--docs).\n- A single field has an error: use the error message of [`form-field`](?path=/docs/components-inputs-form-field--docs).\n- The message asks the reader to confirm an action: use [`modal-dialog`](?path=/docs/components-overlays-modal-dialog--docs).\n- Only the handling level of a document must be shown, in a line or in a list: use [`confidential-label`](?path=/docs/components-status-confidential-label--docs).\n- The message is a long explanation: write it as body text under a heading.\n\n## Content rules\n\n1. The title states the message in sentence case with no final period: "Submit by November 30, 2026". A `warning` and an `error` always have a title.\n2. The body gives the most important fact first, then the next step, and runs no longer than 60 words. An `error` says what to do and does not blame the reader.\n3. Any component can stand in the body. An `insight` holds one figure in a [`stat-block`](?path=/docs/components-data-display-stat-block--docs), a sentence with the comparison, and a [`source-reference-line`](?path=/docs/components-callouts-source-reference-line--docs).\n4. A `restricted` callout says who may use the content and what they must not do, links to the policy, and stands before the content. It never holds a sample of the data.\n5. Actions use verbs: "Renew certificate".\n6. No more than 2 callouts in a row, and 1 `strong` callout on a page.\n\n## Accessibility\n\n- 1.4.1 Use of color: the icon and the title give the meaning. The color adds to them.\n- 1.4.3 Contrast (minimum): the title, the body, and links meet 4.5:1 on the surface and on the fill of `strong`, in both modes.\n- 1.1.1 Non-text content: the icon is decoration (`aria-hidden="true"`), because the title or the body states the meaning.\n- 3.3.1 Error identification: a callout above a form names each field with an error, as a link to the field.\n- 4.1.3 Status messages: set `live` on a callout that appears after a user action. An `error` is then an alert that interrupts, and every other type waits. A callout that is on the page when it loads has no `live`.\n- ARIA pattern: `role="note"`, or `alert` or [`status`](?path=/docs/components-status-status--docs) with `live`. The title names the callout (`aria-labelledby`).\n\n## Related items\n\n- [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.\n- [`inline-message`](?path=/docs/components-feedback-inline-message--docs): one line beside the thing it is about.\n- [`toast`](?path=/docs/components-feedback-toast--docs): a message that closes by itself.\n- [`form`](?path=/docs/components-inputs-form--docs): checks the answers and lists the problems at the top of a form.\n- [`stat-block`](?path=/docs/components-data-display-stat-block--docs), [`source-reference-line`](?path=/docs/components-callouts-source-reference-line--docs): the figure and the source of an `insight`.\n- [`confidential-label`](?path=/docs/components-status-confidential-label--docs): the handling level in one line.',components:{"cf-callout":{attributes:{color:`color`,heading:`heading`,icon:`icon`,live:`live`,strong:`strong`,variant:`variant`},defaults:{live:!1,strong:!1,variant:`info`}}},events:[]}}},o={name:`Error with a list of links`,args:{live:!0,strong:!1,variant:`error`,heading:`There is a problem`,innerHTML:`<p>The form was not submitted. Correct these fields and submit it again.</p>
<ul>
  <li>
    <a href="#id-number">Enter your 9-digit ID number</a>
  </li>
  <li>
    <a href="#record-date">Enter the date in the form MM/DD/YYYY</a>
  </li>
</ul>
<a slot="actions" href="#help">Get help with this form</a>`},parameters:{confection:{tag:`cf-callout`}}},s={name:`The other types`,args:{innerHTML:`<div class="cf-stack">
  <cf-callout heading="The renewal year has changed">
    Reports are due April 15, 2027. Drafts saved before October 1 move to the
    new year by themselves.
  </cf-callout>
  <cf-callout variant="success" heading="Migration complete">
    All 14 production workloads now run in the new
    organization.<a slot="actions" href="#report">Open the
    report</a><a slot="actions" href="#guide">Read the guide</a>
  </cf-callout>
  <cf-callout variant="warning" heading="Certificate expires in 14 days">
    Renew it before November 13, 2026 to avoid an outage.
  </cf-callout>
  <cf-callout variant="neutral">Project viewers can see the cost report but cannot change budgets.</cf-callout>
  <cf-callout variant="brand" heading="How long it takes">Most requests finish within 3 business days.</cf-callout>
  <cf-callout variant="restricted">
    Only people with a current training record may use this data. Do not send it
    by email. <a href="#policy">Read the records policy</a>
  </cf-callout>
  <cf-callout variant="insight" strong>
    <cf-stat-block label="Shorter batch run" value="40" unit="%"></cf-stat-block>
    <p>
      The nightly batch ran in under 4 hours in October, down from more than 6
      hours in September.
    </p>
    <cf-source-reference-line
      label="Source"
      reference="Monitoring report, October 2026"
    ></cf-source-reference-line>
  </cf-callout>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},c={name:`A type of your own`,args:{live:!1,strong:!1,variant:`info`,color:7,icon:`graduation-cap`,heading:`Try it yourself`,innerHTML:`Open a test project, add a budget of $10, and watch the first alert arrive.`},parameters:{confection:{tag:`cf-callout`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "Error with a list of links",
  "args": {
    "live": true,
    "strong": false,
    "variant": "error",
    "heading": "There is a problem",
    "innerHTML": "<p>The form was not submitted. Correct these fields and submit it again.</p>\\n<ul>\\n  <li>\\n    <a href=\\"#id-number\\">Enter your 9-digit ID number</a>\\n  </li>\\n  <li>\\n    <a href=\\"#record-date\\">Enter the date in the form MM/DD/YYYY</a>\\n  </li>\\n</ul>\\n<a slot=\\"actions\\" href=\\"#help\\">Get help with this form</a>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-callout"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "The other types",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <cf-callout heading=\\"The renewal year has changed\\">\\n    Reports are due April 15, 2027. Drafts saved before October 1 move to the\\n    new year by themselves.\\n  </cf-callout>\\n  <cf-callout variant=\\"success\\" heading=\\"Migration complete\\">\\n    All 14 production workloads now run in the new\\n    organization.<a slot=\\"actions\\" href=\\"#report\\">Open the\\n    report</a><a slot=\\"actions\\" href=\\"#guide\\">Read the guide</a>\\n  </cf-callout>\\n  <cf-callout variant=\\"warning\\" heading=\\"Certificate expires in 14 days\\">\\n    Renew it before November 13, 2026 to avoid an outage.\\n  </cf-callout>\\n  <cf-callout variant=\\"neutral\\">Project viewers can see the cost report but cannot change budgets.</cf-callout>\\n  <cf-callout variant=\\"brand\\" heading=\\"How long it takes\\">Most requests finish within 3 business days.</cf-callout>\\n  <cf-callout variant=\\"restricted\\">\\n    Only people with a current training record may use this data. Do not send it\\n    by email. <a href=\\"#policy\\">Read the records policy</a>\\n  </cf-callout>\\n  <cf-callout variant=\\"insight\\" strong>\\n    <cf-stat-block label=\\"Shorter batch run\\" value=\\"40\\" unit=\\"%\\"></cf-stat-block>\\n    <p>\\n      The nightly batch ran in under 4 hours in October, down from more than 6\\n      hours in September.\\n    </p>\\n    <cf-source-reference-line\\n      label=\\"Source\\"\\n      reference=\\"Monitoring report, October 2026\\"\\n    ></cf-source-reference-line>\\n  </cf-callout>\\n</div>"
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
  "name": "A type of your own",
  "args": {
    "live": false,
    "strong": false,
    "variant": "info",
    "color": 7,
    "icon": "graduation-cap",
    "heading": "Try it yourself",
    "innerHTML": "Open a test project, add a budget of $10, and watch the first alert arrive."
  },
  "parameters": {
    "confection": {
      "tag": "cf-callout"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-callouts-recommendation-block`,title:`Components/Callouts/Recommendation block`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`A recommendation block states one action, who does it, by when, and why.

\`.cf-recommendation-block\``}},confection:{title:`Recommendation block`,guidance:`## When to use

- The next step at the end of a [\`section\`](?path=/docs/components-content-section--docs) of a report, such as "Delete 14 unattached disks in the sandbox projects".
- The fix for a finding in a security findings report.
- A list of numbered recommendations at the end of a report.

## When not to use

- A choice between options that needs an approval: use [\`decision-request\`](?path=/docs/examples-decision-request--docs).
- A fact the reader needs to know: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- A step in a procedure the reader follows once: use an ordered list.
- A task that already has a ticket and needs tracking: link to the ticket in the block. Do not copy its status.

## Content rules

1. The action starts with a verb in the imperative: "Delete", "Rotate", "Approve", "Move". It does not start with "Consider" or "Evaluate".
2. The action names the exact object: the project, the bucket, the role, or the ticket.
3. The action is one sentence of at most 25 words.
4. The reason states a number: a count, a cost, an age, or a deadline.
5. The owner is a team or a role, such as "application team" or "Example Company support team". It is not a person's name.
6. The due date is one date. A phrase such as "as soon as possible" is never a due date.
7. The effect is a figure: "saves $4,100 per month", "closes 3 High findings".
8. The words "should", "might", and "could" do not appear in \`action\`.
9. A report with more than 5 recommendations has a summary table, and the recommendations are in the list variant.

## Accessibility

- 1.3.1 Info and relationships: facts are a description list or a table with labels. The block is not a layout table.
- 1.4.1 Use of color: priority is a word. The brand color only decorates.
- 1.4.3 Contrast (minimum): the action and the facts meet 4.5:1 on the brand tint surface.
- 2.4.4 Link purpose: a \`reference\` link reads "Finding SEC-2026-1042" or "Section 3, Cost by account".
- 4.1.3 Status messages: not applicable, because the block is static content. In email it has no live region.
- ARIA pattern: \`role="note"\` on the single variant in HTML. The block is labelled by its \`action\`.

## Related items

- [\`section\`](?path=/docs/components-content-section--docs): holds the block as its next step.
- [\`executive-summary\`](?path=/docs/examples-executive-summary--docs): holds the summary table of all recommendations.
- [\`decision-request\`](?path=/docs/examples-decision-request--docs): used when the action needs an approval.
- [\`findings-summary\`](?path=/docs/examples-findings-summary--docs): the findings the actions close.
- [\`callout\`](?path=/docs/components-callouts-callout--docs): the brand variant is the surface of the single variant.`,components:{},events:[]}}},p={name:`One recommendation`,args:{innerHTML:`<div class="cf-container">
  <article class="cf-recommendation-block cf-recommendation-block--single">
    <p class="cf-recommendation-block__eyebrow">Recommendation 1, do first</p>
    <p class="cf-recommendation-block__action">
      Remove public access from the object storage bucket parks-portal-exports.
    </p>
    <p class="cf-recommendation-block__reason">
      The bucket holds 2,300 files and any internet user can read them. The
      finding is 21 days old, which is 14 days past the 7-day target for
      Critical findings.
    </p>
    <dl class="cf-recommendation-block__facts">
      <div class="cf-recommendation-block__fact">
        <dt class="cf-recommendation-block__label">Owner</dt>
        <dd class="cf-recommendation-block__value">
          Parks department application team
        </dd>
      </div>
      <div class="cf-recommendation-block__fact">
        <dt class="cf-recommendation-block__label">Due</dt>
        <dd class="cf-recommendation-block__value">November 6, 2026</dd>
      </div>
      <div class="cf-recommendation-block__fact">
        <dt class="cf-recommendation-block__label">Effect</dt>
        <dd class="cf-recommendation-block__value">
          Closes 1 of 3 Critical findings
        </dd>
      </div>
    </dl>
    <p class="cf-recommendation-block__reference">
      Finding SEC-2026-1042, Section 4
    </p>
  </article>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},m={name:`List of recommendations`,args:{innerHTML:`<div class="cf-container">
  <ol class="cf-recommendation-block__list">
    <li>
      <article class="cf-recommendation-block cf-recommendation-block--list">
        <p class="cf-recommendation-block__eyebrow">
          Recommendation 2, do first
        </p>
        <p class="cf-recommendation-block__action">
          Restrict remote desktop access on the firewall rules of the project
          water-billing-prod to the office network ranges.
        </p>
        <p class="cf-recommendation-block__reason">
          Any internet address can open a remote desktop session to 3 virtual
          machines. The finding is 5 days old and the 7-day target ends on
          November 2, 2026.
        </p>
        <dl class="cf-recommendation-block__facts">
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Owner</dt>
            <dd class="cf-recommendation-block__value">
              Water utility application team
            </dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Due</dt>
            <dd class="cf-recommendation-block__value">November 2, 2026</dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Effect</dt>
            <dd class="cf-recommendation-block__value">
              Closes 1 of 3 Critical findings
            </dd>
          </div>
        </dl>
        <p class="cf-recommendation-block__reference">
          Finding SEC-2026-1088, Section 4
        </p>
      </article>
    </li>
    <li>
      <article class="cf-recommendation-block cf-recommendation-block--list">
        <p class="cf-recommendation-block__eyebrow">
          Recommendation 3, do next
        </p>
        <p class="cf-recommendation-block__action">
          Rotate the 6 service account keys older than 90 days in the project
          transit-trip-planner-prod.
        </p>
        <p class="cf-recommendation-block__reason">
          The oldest key is 214 days old. Keys older than 90 days cause 6 of the
          14 High findings.
        </p>
        <dl class="cf-recommendation-block__facts">
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Owner</dt>
            <dd class="cf-recommendation-block__value">
              Transit agency application team
            </dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Due</dt>
            <dd class="cf-recommendation-block__value">December 4, 2026</dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Effect</dt>
            <dd class="cf-recommendation-block__value">
              Closes 6 High findings
            </dd>
          </div>
        </dl>
        <p class="cf-recommendation-block__reference">
          Finding SEC-2026-0931, Section 4
        </p>
      </article>
    </li>
    <li>
      <article class="cf-recommendation-block cf-recommendation-block--list">
        <p class="cf-recommendation-block__eyebrow">Recommendation 4, plan</p>
        <p class="cf-recommendation-block__action">
          Enable data access audit logs in the 12 projects that do not export
          them to the organization log sink.
        </p>
        <p class="cf-recommendation-block__reason">
          Without these logs the security operations team cannot reconstruct who
          read data in 12 of 212 projects.
        </p>
        <dl class="cf-recommendation-block__facts">
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Owner</dt>
            <dd class="cf-recommendation-block__value">
              Records office platform team
            </dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Due</dt>
            <dd class="cf-recommendation-block__value">January 15, 2027</dd>
          </div>
          <div class="cf-recommendation-block__fact">
            <dt class="cf-recommendation-block__label">Effect</dt>
            <dd class="cf-recommendation-block__value">
              Closes 4 High findings
            </dd>
          </div>
        </dl>
        <p class="cf-recommendation-block__reference">
          Finding SEC-2026-0987, Section 4
        </p>
      </article>
    </li>
  </ol>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},h={name:`Recommendations in a table`,args:{innerHTML:`<div class="cf-container">
  <div class="cf-table__wrapper">
    <table class="cf-table cf-table--compact">
      <caption class="cf-table__caption">Recommendations, by priority</caption>
      <thead class="cf-table__head">
        <tr class="cf-table__row">
          <th scope="col" class="cf-table__header-cell cf-numeric-cell">
            Number
          </th>
          <th scope="col" class="cf-table__header-cell">Action</th>
          <th scope="col" class="cf-table__header-cell">Owner</th>
          <th scope="col" class="cf-table__header-cell">Due</th>
        </tr>
      </thead>
      <tbody class="cf-table__body">
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            1
          </th>
          <td class="cf-table__cell">
            Remove public access from the object storage bucket
            parks-portal-exports
          </td>
          <td class="cf-table__cell">Parks department application team</td>
          <td class="cf-table__cell">November 6, 2026</td>
        </tr>
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            2
          </th>
          <td class="cf-table__cell">
            Restrict remote desktop access on the firewall rules of the project
            water-billing-prod to the office network ranges
          </td>
          <td class="cf-table__cell">Water utility application team</td>
          <td class="cf-table__cell">November 2, 2026</td>
        </tr>
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            3
          </th>
          <td class="cf-table__cell">
            Rotate the 6 service account keys older than 90 days in the project
            transit-trip-planner-prod
          </td>
          <td class="cf-table__cell">Transit agency application team</td>
          <td class="cf-table__cell">December 4, 2026</td>
        </tr>
        <tr class="cf-table__row">
          <th scope="row" class="cf-table__cell cf-table__cell--row-header">
            4
          </th>
          <td class="cf-table__cell">
            Enable data access audit logs in the 12 projects that do not export
            them to the organization log sink
          </td>
          <td class="cf-table__cell">Records office platform team</td>
          <td class="cf-table__cell">January 15, 2027</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "One recommendation",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <article class=\\"cf-recommendation-block cf-recommendation-block--single\\">\\n    <p class=\\"cf-recommendation-block__eyebrow\\">Recommendation 1, do first</p>\\n    <p class=\\"cf-recommendation-block__action\\">\\n      Remove public access from the object storage bucket parks-portal-exports.\\n    </p>\\n    <p class=\\"cf-recommendation-block__reason\\">\\n      The bucket holds 2,300 files and any internet user can read them. The\\n      finding is 21 days old, which is 14 days past the 7-day target for\\n      Critical findings.\\n    </p>\\n    <dl class=\\"cf-recommendation-block__facts\\">\\n      <div class=\\"cf-recommendation-block__fact\\">\\n        <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n        <dd class=\\"cf-recommendation-block__value\\">\\n          Parks department application team\\n        </dd>\\n      </div>\\n      <div class=\\"cf-recommendation-block__fact\\">\\n        <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n        <dd class=\\"cf-recommendation-block__value\\">November 6, 2026</dd>\\n      </div>\\n      <div class=\\"cf-recommendation-block__fact\\">\\n        <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n        <dd class=\\"cf-recommendation-block__value\\">\\n          Closes 1 of 3 Critical findings\\n        </dd>\\n      </div>\\n    </dl>\\n    <p class=\\"cf-recommendation-block__reference\\">\\n      Finding SEC-2026-1042, Section 4\\n    </p>\\n  </article>\\n</div>"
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
  "name": "List of recommendations",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <ol class=\\"cf-recommendation-block__list\\">\\n    <li>\\n      <article class=\\"cf-recommendation-block cf-recommendation-block--list\\">\\n        <p class=\\"cf-recommendation-block__eyebrow\\">\\n          Recommendation 2, do first\\n        </p>\\n        <p class=\\"cf-recommendation-block__action\\">\\n          Restrict remote desktop access on the firewall rules of the project\\n          water-billing-prod to the office network ranges.\\n        </p>\\n        <p class=\\"cf-recommendation-block__reason\\">\\n          Any internet address can open a remote desktop session to 3 virtual\\n          machines. The finding is 5 days old and the 7-day target ends on\\n          November 2, 2026.\\n        </p>\\n        <dl class=\\"cf-recommendation-block__facts\\">\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Water utility application team\\n            </dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">November 2, 2026</dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Closes 1 of 3 Critical findings\\n            </dd>\\n          </div>\\n        </dl>\\n        <p class=\\"cf-recommendation-block__reference\\">\\n          Finding SEC-2026-1088, Section 4\\n        </p>\\n      </article>\\n    </li>\\n    <li>\\n      <article class=\\"cf-recommendation-block cf-recommendation-block--list\\">\\n        <p class=\\"cf-recommendation-block__eyebrow\\">\\n          Recommendation 3, do next\\n        </p>\\n        <p class=\\"cf-recommendation-block__action\\">\\n          Rotate the 6 service account keys older than 90 days in the project\\n          transit-trip-planner-prod.\\n        </p>\\n        <p class=\\"cf-recommendation-block__reason\\">\\n          The oldest key is 214 days old. Keys older than 90 days cause 6 of the\\n          14 High findings.\\n        </p>\\n        <dl class=\\"cf-recommendation-block__facts\\">\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Transit agency application team\\n            </dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">December 4, 2026</dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Closes 6 High findings\\n            </dd>\\n          </div>\\n        </dl>\\n        <p class=\\"cf-recommendation-block__reference\\">\\n          Finding SEC-2026-0931, Section 4\\n        </p>\\n      </article>\\n    </li>\\n    <li>\\n      <article class=\\"cf-recommendation-block cf-recommendation-block--list\\">\\n        <p class=\\"cf-recommendation-block__eyebrow\\">Recommendation 4, plan</p>\\n        <p class=\\"cf-recommendation-block__action\\">\\n          Enable data access audit logs in the 12 projects that do not export\\n          them to the organization log sink.\\n        </p>\\n        <p class=\\"cf-recommendation-block__reason\\">\\n          Without these logs the security operations team cannot reconstruct who\\n          read data in 12 of 212 projects.\\n        </p>\\n        <dl class=\\"cf-recommendation-block__facts\\">\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Owner</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Records office platform team\\n            </dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Due</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">January 15, 2027</dd>\\n          </div>\\n          <div class=\\"cf-recommendation-block__fact\\">\\n            <dt class=\\"cf-recommendation-block__label\\">Effect</dt>\\n            <dd class=\\"cf-recommendation-block__value\\">\\n              Closes 4 High findings\\n            </dd>\\n          </div>\\n        </dl>\\n        <p class=\\"cf-recommendation-block__reference\\">\\n          Finding SEC-2026-0987, Section 4\\n        </p>\\n      </article>\\n    </li>\\n  </ol>\\n</div>"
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
  "name": "Recommendations in a table",
  "args": {
    "innerHTML": "<div class=\\"cf-container\\">\\n  <div class=\\"cf-table__wrapper\\">\\n    <table class=\\"cf-table cf-table--compact\\">\\n      <caption class=\\"cf-table__caption\\">Recommendations, by priority</caption>\\n      <thead class=\\"cf-table__head\\">\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell cf-numeric-cell\\">\\n            Number\\n          </th>\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Action</th>\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Owner</th>\\n          <th scope=\\"col\\" class=\\"cf-table__header-cell\\">Due</th>\\n        </tr>\\n      </thead>\\n      <tbody class=\\"cf-table__body\\">\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            1\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Remove public access from the object storage bucket\\n            parks-portal-exports\\n          </td>\\n          <td class=\\"cf-table__cell\\">Parks department application team</td>\\n          <td class=\\"cf-table__cell\\">November 6, 2026</td>\\n        </tr>\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            2\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Restrict remote desktop access on the firewall rules of the project\\n            water-billing-prod to the office network ranges\\n          </td>\\n          <td class=\\"cf-table__cell\\">Water utility application team</td>\\n          <td class=\\"cf-table__cell\\">November 2, 2026</td>\\n        </tr>\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            3\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Rotate the 6 service account keys older than 90 days in the project\\n            transit-trip-planner-prod\\n          </td>\\n          <td class=\\"cf-table__cell\\">Transit agency application team</td>\\n          <td class=\\"cf-table__cell\\">December 4, 2026</td>\\n        </tr>\\n        <tr class=\\"cf-table__row\\">\\n          <th scope=\\"row\\" class=\\"cf-table__cell cf-table__cell--row-header\\">\\n            4\\n          </th>\\n          <td class=\\"cf-table__cell\\">\\n            Enable data access audit logs in the 12 projects that do not export\\n            them to the organization log sink\\n          </td>\\n          <td class=\\"cf-table__cell\\">Records office platform team</td>\\n          <td class=\\"cf-table__cell\\">January 15, 2027</td>\\n        </tr>\\n      </tbody>\\n    </table>\\n  </div>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,id:`components-callouts-source-reference-line`,title:`Components/Callouts/Source reference line: cf-source-reference-line`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},href:{control:`text`,name:`href`,description:`The address the reference links to. Without it the reference is plain text.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},icon:{control:`boolean`,name:`icon`,description:`Shows the document icon before the label.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},label:{control:`text`,name:`label`,description:`The word that says what the reference is, such as "Source".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},reference:{control:`text`,name:`reference`,description:`The source or the rule that is named.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},ruled:{control:`boolean`,name:`ruled`,description:`Draws a rule above the line.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}}},parameters:{docs:{description:{component:"A source reference line names, on one line, the source or the rule behind the statement above it. The label and the reference are attributes. The reference is a link when `href` is set.\n\n`<cf-source-reference-line>`"}},confection:{title:`Source reference line`,guidance:`## When to use

- Name the data source and month under a chart, a table, or a figure.
- Name the policy or requirement that a statement follows, such as a TS-CISO-002 requirement.

## When not to use

- The note explains a term or a method: use [\`footnote\`](?path=/docs/components-content-footnote--docs).
- The reference is the caption of a figure: use [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs).
- The source needs more than one line: use [\`footnote\`](?path=/docs/components-content-footnote--docs).

## Content rules

1. The label is one word and a colon: "Source:", "Rule:", "Policy:".
2. The reference names the document and the part: "TS-CISO-002, requirement 4.2, Logging and monitoring".
3. For data, name the system and the month: "Cloud Monitoring, October 2026".
4. Link the reference when the document is available to the reader.
5. Do not end the line with a period when it is a reference only.

## Accessibility

- 1.4.3 Contrast (minimum): text meets 4.5:1 on the page surface in both modes.
- 1.4.1 Use of color: links in the line keep their underline.
- 2.4.4 Link purpose: the link text names the source.
- ARIA pattern: none.

## Related items

- [\`footnote\`](?path=/docs/components-content-footnote--docs): a numbered note.
- [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs): a figure with a caption.
- [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs): the text style of the line.
- [\`link\`](?path=/docs/components-actions-link--docs): the link inside the line.`,components:{"cf-source-reference-line":{attributes:{href:`href`,icon:`icon`,label:`label`,reference:`reference`,ruled:`ruled`},defaults:{href:``,icon:!1,label:``,reference:``,ruled:!1}}},events:[]}}},b={name:`Linked reference with icon`,args:{href:`#policy`,icon:!0,label:`Source:`,reference:`POL-001, requirement 4.2, Logging and monitoring`,ruled:!1,innerHTML:``},parameters:{confection:{tag:`cf-source-reference-line`}}},x={name:`Ruled above`,args:{href:`#policy`,icon:!0,label:`Rule:`,reference:`POL-001, requirement 4.2, Logging and monitoring`,ruled:!0,innerHTML:``},parameters:{confection:{tag:`cf-source-reference-line`}}},S={name:`Plain text`,args:{href:``,icon:!1,label:`Source:`,reference:`Monitoring report, October 2026`,ruled:!1,innerHTML:``},parameters:{confection:{tag:`cf-source-reference-line`}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Linked reference with icon",
  "args": {
    "href": "#policy",
    "icon": true,
    "label": "Source:",
    "reference": "POL-001, requirement 4.2, Logging and monitoring",
    "ruled": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-source-reference-line"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "Ruled above",
  "args": {
    "href": "#policy",
    "icon": true,
    "label": "Rule:",
    "reference": "POL-001, requirement 4.2, Logging and monitoring",
    "ruled": true,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-source-reference-line"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "Plain text",
  "args": {
    "href": "",
    "icon": false,
    "label": "Source:",
    "reference": "Monitoring report, October 2026",
    "ruled": false,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-source-reference-line"
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}export{i as callout_stories_exports,u as init_callout_stories,_ as init_recommendation_block_stories,w as init_source_reference_line_stories,d as recommendation_block_stories_exports,v as source_reference_line_stories_exports};