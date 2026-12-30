import{__esmMin as e}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as t,showSample as n}from"./library.js";var r,i,a,o,s;function c(){return(c=e((()=>{t(),r={render:n,id:`components-callouts-callout`,title:`Components/Callouts/Callout: cf-callout`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},color:{control:`select`,options:[`brand`,`error`,`info`,`neutral`,`success`,`warning`,`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`],name:`color`,description:`The color, in place of the color of the type: info, success, warning, error, neutral, brand, or a color of the chart palette from 1 to 8.`,table:{category:`Settings`,type:{summary:`CalloutColor`,detail:`export type CalloutColor = TagTone | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;`}}},heading:{control:`text`,name:`heading`,description:`The title. Without it the title of the type is shown, when the type has one. Set it to an empty text for no title.`,table:{category:`Settings`,type:{summary:`string`}}},icon:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`icon`,description:`The icon, in place of the icon of the type.`,table:{category:`Settings`,type:{summary:`IconName`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`}}},live:{control:`boolean`,name:`live`,description:`Has a screen reader say the callout when it appears. Set it on a callout that a user action brings up. An error interrupts, any other waits.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},plain:{control:`boolean`,name:`plain`,description:"Draws only the line at the side, with no fill, no frame and no icon: for an aside in running text. It wins over `strong`.",table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},strong:{control:`boolean`,name:`strong`,description:`Fills the callout with its color, for the one message a page leads with.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`brand`,`error`,`info`,`insight`,`neutral`,`restricted`,`success`,`warning`],name:`variant`,description:"The type of callout: info, success, warning, error, neutral, brand, restricted, insight, or a name given to `defineCallout`.",table:{category:`Settings`,type:{summary:`CalloutVariant`,detail:`export type CalloutVariant = CalloutTypeName | (string & Record<never, never>);`},defaultValue:{summary:`"info"`}}},"cf-callout slot ":{name:`default`,description:`The message: text, or any other components.`,control:!1,table:{category:`Slots`}},"cf-callout slot actions":{name:`actions`,description:`1 or 2 links or buttons for the next step.`,control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A callout sets one message apart from the text around it. The `variant` attribute names its type, which gives the color, the icon and, for `restricted` and `insight`, the title. The message between the tags is any content. An application defines types of its own with the function `defineCallout`, and uses them by name on every page.\n\n`<cf-callout>`"}},confection:{title:`Callout`,guidance:'## When to use\n\n- Set one message apart from the text around it: a note, a finished step, a deadline, a problem that blocks the reader, or a legal limit.\n- Lead a report or a section with its one conclusion: the type `insight`.\n- Mark an aside of the author in running text, such as a condition or a decision that is needed: set `plain`, which draws the line at the side only.\n- State a recommendation with its reasons and facts: the type `brand` with the action as its title, as the example "Recommendation" does.\n- Repeat a kind of message that only your product has, such as a tip or an exercise: define a type of your own with `defineCallout`, and use it by name.\n\n## When not to use\n\n- The message applies to the whole page or site: use [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- The message closes by itself: use [`toast`](?path=/docs/components-feedback-toast--docs).\n- A single field has an error: use the error message of [`form-field`](?path=/docs/components-inputs-form-field--docs).\n- The message asks the reader to confirm an action: use [`modal-dialog`](?path=/docs/components-overlays-modal-dialog--docs).\n- Only the handling level of a document must be shown, in a line or in a list: use a [`tag`](?path=/docs/components-data-display-tag--docs) with the icon `lock`.\n- The message is a long explanation: write it as body text under a heading.\n\n## Content rules\n\n1. The title states the message in sentence case with no final period: "Submit by November 30, 2026". A `warning` and an `error` always have a title.\n2. The body gives the most important fact first, then the next step, and runs no longer than 60 words. An `error` says what to do and does not blame the reader.\n3. Any component can stand in the body. An `insight` holds one figure in a [`stat-block`](?path=/docs/components-data-display-stat-block--docs), a sentence with the comparison, and the source in [`caption-text`](?path=/docs/components-text-styles-caption-text--docs).\n4. A `restricted` callout says who may use the content and what they must not do, links to the policy, and stands before the content. It never holds a sample of the data.\n5. Actions use verbs: "Renew certificate".\n6. No more than 2 callouts in a row, and 1 `strong` callout on a page.\n7. A `plain` callout is an aside, never a warning or an error: it has no icon, so only its color would give the meaning.\n\n## Accessibility\n\n- 1.4.1 Use of color: the icon and the title give the meaning. The color adds to them.\n- 1.4.3 Contrast (minimum): the title, the body, and links meet 4.5:1 on the surface and on the fill of `strong`, in both modes.\n- 1.1.1 Non-text content: the icon is decoration (`aria-hidden="true"`), because the title or the body states the meaning.\n- 3.3.1 Error identification: a callout above a form names each field with an error, as a link to the field.\n- 4.1.3 Status messages: set `live` on a callout that appears after a user action. An `error` is then an alert that interrupts, and every other type waits. A callout that is on the page when it loads has no `live`.\n- ARIA pattern: `role="note"`, or `alert` or [`status`](?path=/docs/components-data-display-status--docs) with `live`. The title names the callout (`aria-labelledby`).\n\n## Related items\n\n- [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs): a message for a whole page.\n- [`inline-message`](?path=/docs/components-feedback-inline-message--docs): one line beside the thing it is about.\n- [`toast`](?path=/docs/components-feedback-toast--docs): a message that closes by itself.\n- [`form`](?path=/docs/components-inputs-form--docs): checks the answers and lists the problems at the top of a form.\n- [`stat-block`](?path=/docs/components-data-display-stat-block--docs), [`caption-text`](?path=/docs/components-text-styles-caption-text--docs): the figure and the source of an `insight`.\n- [`tag`](?path=/docs/components-data-display-tag--docs): with the icon `lock`, the handling level in one line.',components:{"cf-callout":{attributes:{color:`color`,heading:`heading`,icon:`icon`,live:`live`,plain:`plain`,strong:`strong`,variant:`variant`},defaults:{live:!1,plain:!1,strong:!1,variant:`info`}}},events:[]}}},i={name:`Error with a list of links`,args:{live:!0,plain:!1,strong:!1,variant:`error`,heading:`There is a problem`,innerHTML:`<p>The form was not submitted. Correct these fields and submit it again.</p>
<ul>
  <li>
    <a href="#id-number">Enter your 9-digit ID number</a>
  </li>
  <li>
    <a href="#record-date">Enter the date in the form MM/DD/YYYY</a>
  </li>
</ul>
<a slot="actions" href="#help">Get help with this form</a>`},parameters:{confection:{tag:`cf-callout`}}},a={name:`The other types`,args:{innerHTML:`<div class="cf-stack">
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
  <cf-callout variant="neutral" plain>Payments are due within 30 days of the invoice date.</cf-callout>
  <cf-callout variant="brand" plain heading="Decision needed">
    Approve the migration budget for 2027, $1,250,000.
  </cf-callout>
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
    <p class="cf-caption-text">
      <strong>Source:</strong> Monitoring report, October 2026
    </p>
  </cf-callout>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},o={name:`A type of your own`,args:{live:!1,plain:!1,strong:!1,variant:`info`,color:7,icon:`graduation-cap`,heading:`Try it yourself`,innerHTML:`Open a test project, add a budget of $10, and watch the first alert arrive.`},parameters:{confection:{tag:`cf-callout`}}},s=[`Sample1`,`Sample2`,`Sample3`],i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  "name": "Error with a list of links",
  "args": {
    "live": true,
    "plain": false,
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
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  "name": "The other types",
  "args": {
    "innerHTML": "<div class=\\"cf-stack\\">\\n  <cf-callout heading=\\"The renewal year has changed\\">\\n    Reports are due April 15, 2027. Drafts saved before October 1 move to the\\n    new year by themselves.\\n  </cf-callout>\\n  <cf-callout variant=\\"success\\" heading=\\"Migration complete\\">\\n    All 14 production workloads now run in the new\\n    organization.<a slot=\\"actions\\" href=\\"#report\\">Open the\\n    report</a><a slot=\\"actions\\" href=\\"#guide\\">Read the guide</a>\\n  </cf-callout>\\n  <cf-callout variant=\\"warning\\" heading=\\"Certificate expires in 14 days\\">\\n    Renew it before November 13, 2026 to avoid an outage.\\n  </cf-callout>\\n  <cf-callout variant=\\"neutral\\">Project viewers can see the cost report but cannot change budgets.</cf-callout>\\n  <cf-callout variant=\\"brand\\" heading=\\"How long it takes\\">Most requests finish within 3 business days.</cf-callout>\\n  <cf-callout variant=\\"neutral\\" plain>Payments are due within 30 days of the invoice date.</cf-callout>\\n  <cf-callout variant=\\"brand\\" plain heading=\\"Decision needed\\">\\n    Approve the migration budget for 2027, $1,250,000.\\n  </cf-callout>\\n  <cf-callout variant=\\"restricted\\">\\n    Only people with a current training record may use this data. Do not send it\\n    by email. <a href=\\"#policy\\">Read the records policy</a>\\n  </cf-callout>\\n  <cf-callout variant=\\"insight\\" strong>\\n    <cf-stat-block label=\\"Shorter batch run\\" value=\\"40\\" unit=\\"%\\"></cf-stat-block>\\n    <p>\\n      The nightly batch ran in under 4 hours in October, down from more than 6\\n      hours in September.\\n    </p>\\n    <p class=\\"cf-caption-text\\">\\n      <strong>Source:</strong> Monitoring report, October 2026\\n    </p>\\n  </cf-callout>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "A type of your own",
  "args": {
    "live": false,
    "plain": false,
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
}`,...o.parameters?.docs?.source}}}})))()}c();export{i as Sample1,a as Sample2,o as Sample3,s as __namedExportsOrder,r as default};