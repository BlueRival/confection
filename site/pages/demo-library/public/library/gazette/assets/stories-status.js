import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_Q7BCIS4I as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,id:`components-status-badge`,title:`Components/Status/Badge: cf-badge`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},count:{control:`number`,name:`count`,description:`The number to show. It takes the place of the word.`,table:{category:`Settings`,type:{summary:`number`}}},counts:{control:`text`,name:`counts`,description:`What the number counts, such as "open findings". A screen reader says it, and it is not shown.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The word, when it shows no count.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The highest number it shows. A higher count is shown as this number and a plus sign.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`99`}}},solid:{control:`boolean`,name:`solid`,description:`Fills the badge with the strong color of its tone, for the one that matters most.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},tone:{control:`select`,options:[`error`,`info`,`neutral`,`success`,`warning`,`brand`],name:`tone`,description:`The color: neutral, brand, success, warning, error, or info.`,table:{category:`Settings`,type:{summary:`BadgeTone`,detail:`export type BadgeTone = StatusTone | 'brand';`},defaultValue:{summary:`"neutral"`}}}},parameters:{docs:{description:{component:'Shows a count or a short word beside another element, such as 47 beside "Findings" or "Beta" beside the name of a feature. A `count` is written with the number marks of the page, and one above `max` is cut to "99+". A screen reader hears the whole count, and what it counts when `counts` says it.\n\n`<cf-badge>`'}},confection:{title:`Badge`,guidance:`## When to use

- A count beside a heading, a tab or a navigation item, such as 47 open findings.
- A short word on a feature or a record, such as "Beta", "New" or "Read only".

## When not to use

- The state of a service or a request, such as "Outage" or "Approved": use [\`status\`](?path=/docs/components-status-status--docs).
- A category of an item, such as a service or an account: use [\`tag\`](?path=/docs/components-status-tag--docs).
- A count that is the main figure: use [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs).
- A message that needs a sentence: use [\`callout\`](?path=/docs/components-callouts-callout--docs).
- A filter that a person can remove: use [\`tag\`](?path=/docs/components-status-tag--docs) with \`removable\`.

## Content rules

1. Give a count as a number in \`count\`. The badge writes the number marks of the page and cuts a count above \`max\`.
2. Say what is counted in \`counts\`, in the plural: "open findings". Leave it out only when the element beside the badge already says it to a screen reader.
3. Leave the badge out when the count is 0, unless 0 is the answer that the reader needs.
4. A word badge holds 1 or 2 words in sentence case, with no final period.
5. Use \`solid\` for one badge in a view at most, the one that matters most.

## Accessibility

- 1.4.1 Use of color: the badge always holds text. The color is an extra cue.
- 1.4.3 Contrast (minimum): every text and background pair meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: a screen reader hears the whole count and what it counts, also when the badge shows "99+".
- In forced colors mode the badge has an outline.
- ARIA pattern: none. A change of the count is not announced.

## Related items

- [\`status\`](?path=/docs/components-status-status--docs): the state of a service or a request.
- [\`tag\`](?path=/docs/components-status-tag--docs): a category, or a filter that can be removed.
- [\`tabs\`](?path=/docs/components-navigation-tabs--docs): a usual place for a count.
- [\`stat-block\`](?path=/docs/components-data-display-stat-block--docs): a count as the main figure.`,components:{"cf-badge":{attributes:{count:`count`,counts:`counts`,label:`label`,max:`max`,solid:`solid`,tone:`tone`},defaults:{counts:``,label:``,max:99,solid:!1,tone:`neutral`}}},events:[]}}},o={name:`A count`,args:{counts:`open findings`,label:``,max:99,solid:!1,tone:`neutral`,count:47,innerHTML:``},parameters:{confection:{tag:`cf-badge`}}},s={name:`A count above the highest number it shows`,args:{counts:`failed jobs`,label:``,max:999,solid:!0,tone:`error`,count:1204,innerHTML:``},parameters:{confection:{tag:`cf-badge`}}},c={name:`A word`,args:{counts:``,label:`Beta`,max:99,solid:!1,tone:`brand`,innerHTML:``},parameters:{confection:{tag:`cf-badge`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "A count",
  "args": {
    "counts": "open findings",
    "label": "",
    "max": 99,
    "solid": false,
    "tone": "neutral",
    "count": 47,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-badge"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "A count above the highest number it shows",
  "args": {
    "counts": "failed jobs",
    "label": "",
    "max": 999,
    "solid": true,
    "tone": "error",
    "count": 1204,
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-badge"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "A word",
  "args": {
    "counts": "",
    "label": "Beta",
    "max": 99,
    "solid": false,
    "tone": "brand",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-badge"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,id:`components-status-confidence-indicator`,title:`Components/Status/Confidence indicator: cf-confidence-indicator`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The basis of the estimate.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},level:{control:`select`,options:[`high`,`medium`,`low`],name:`level`,description:`How much to trust the estimate: high, medium, or low.`,table:{category:`Settings`,type:{summary:`'high' | 'medium' | 'low'`},defaultValue:{summary:`"medium"`}}}},parameters:{docs:{description:{component:'A confidence indicator shows how much to trust an estimate, as 3 segments and a word. The `level` attribute is `high` (3 segments filled), `medium` (2), or `low` (1). The element writes the word, such as "High confidence". The basis of the estimate is the `detail` attribute.\n\n`<cf-confidence-indicator>`'}},confection:{title:`Confidence indicator`,guidance:`## When to use

- Show the confidence of a cost forecast or a capacity estimate.
- Show the confidence of a result that comes from a model or a sample.

## When not to use

- A health state: use [\`status\`](?path=/docs/components-status-status--docs).
- A severity level: use [\`status\`](?path=/docs/components-status-status--docs) with a tone.
- A progress value: use [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs).

## Content rules

1. The label is the level followed by the word "confidence".
2. The detail names the basis of the estimate.
3. Use only High, Medium, and Low.

## Accessibility

- 1.4.1 Use of color: the label states the level in words and the segments give the same level by count.
- 1.4.11 Non-text contrast: the segment outline meets 3:1 on the surface.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on [\`color.background.surface\`](?path=/story/tokens-colors--all) and [\`color.background.canvas\`](?path=/story/tokens-colors--all) in both modes.
- In forced colors mode the segments keep their colors.
- ARIA pattern: none. The segments are decoration.

## Related items

- [\`progress-bar\`](?path=/docs/components-feedback-progress-bar--docs): a value against a limit, with \`measure\`.
- [\`status\`](?path=/docs/components-status-status--docs): the state of a service or a request.
- [\`status\`](?path=/docs/components-status-status--docs): a state or a severity level in a word.`,components:{"cf-confidence-indicator":{attributes:{detail:`detail`,level:`level`},defaults:{detail:``,level:`medium`}}},events:[]}}},p={name:`High`,args:{detail:`24 months of billing data`,level:`high`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},m={name:`Medium`,args:{detail:`9 months of billing data`,level:`medium`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},h={name:`Low, with no detail`,args:{detail:``,level:`low`,innerHTML:``},parameters:{confection:{tag:`cf-confidence-indicator`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "High",
  "args": {
    "detail": "24 months of billing data",
    "level": "high",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidence-indicator"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Medium",
  "args": {
    "detail": "9 months of billing data",
    "level": "medium",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidence-indicator"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Low, with no detail",
  "args": {
    "detail": "",
    "level": "low",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-confidence-indicator"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,id:`components-status-status`,title:`Components/Status/Status: cf-status`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},detail:{control:`text`,name:`detail`,description:`The cause or the time.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},form:{control:`select`,options:[`text`,`dot`,`pill`],name:`form`,description:`How it looks: text (with an icon), dot (with a small dot), or pill (a filled shape around the word).`,table:{category:`Settings`,type:{summary:`StatusForm`,detail:`export type StatusForm = 'text' | 'dot' | 'pill';`},defaultValue:{summary:`"text"`}}},label:{control:`text`,name:`label`,description:"The word for the state, in place of the word that `state` brings.",table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},name:{control:`text`,name:`name`,description:`The name of the thing that has the state. It stands before the word.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},state:{control:`select`,options:[`operational`,`degraded`,`outage`,`maintenance`,`unknown`],name:`state`,description:`A health state, which brings its word, color and icon: operational, degraded, outage, maintenance, or unknown.`,table:{category:`Settings`,type:{summary:`HealthState`,detail:`export type HealthState = 'operational' | 'degraded' | 'outage' | 'maintenance' | 'unknown';`},defaultValue:{summary:`"unknown"`}}},tone:{control:`select`,options:[`neutral`,`success`,`warning`,`error`,`info`],name:`tone`,description:"The meaning of the state, which sets the color and the icon: neutral, success, warning, error, or info. Without it, `state` sets them.",table:{category:`Settings`,type:{summary:`StatusTone`,detail:`export type StatusTone = 'neutral' | 'success' | 'warning' | 'error' | 'info';`}}}},parameters:{docs:{description:{component:"Names the state of one thing, such as a service or a request, in a word with a mark in the color of the state. `form` draws it as text with an icon, as a dot for a dense list, or as a pill that stands out in a table. `state` takes a health state and brings its word in the language of the page, its color and its icon. For any other state, write the word in `label` and choose the `tone`. When the word changes while the page is open, a screen reader says the new one.\n\n`<cf-status>`"}},confection:{title:`Status`,guidance:'## When to use\n\n- `form="text"`: the live state of one service in a header or a card, such as "Cloud storage: Operational".\n- `form="dot"`: the state of each item in a dense list, or a state inside running text.\n- `form="pill"`: a state that a reader scans down a column of a table, or the state of a record beside its title.\n\n## When not to use\n\n- A count, or a word with no state behind it such as "New": use [`badge`](?path=/docs/components-status-badge--docs).\n- A category: use [`tag`](?path=/docs/components-status-tag--docs).\n- A message that explains a problem: use [`inline-message`](?path=/docs/components-feedback-inline-message--docs), [`callout`](?path=/docs/components-callouts-callout--docs) or [`alert-banner`](?path=/docs/components-feedback-alert-banner--docs).\n- Work that runs and has no known state: use [`spinner`](?path=/docs/components-feedback-spinner--docs).\n\n## Content rules\n\n1. Use `state` for the health of a system. It writes Operational, Degraded, Outage, Maintenance or Unknown in the language of the page.\n2. Write any other state in `label`, in 1 to 3 words in sentence case: "Waiting for approval", "Approved". Use the same word and the same `tone` for the same state in every product.\n3. Use "Unknown" only when a check gave no result.\n4. Put the cause or the time in `detail` and not in the word. Give a time with its time zone: "Checked 10:42 AM UTC".\n\n## Accessibility\n\n- 1.4.1 Use of color: the word names the state. As text and as a pill, each tone also has its own shape.\n- 1.4.3 Contrast (minimum): the words meet 4.5:1 in both modes. 1.4.11 Non-text contrast: the mark meets 3:1.\n- 1.3.1 Info and relationships: the mark is decoration and is hidden from a screen reader.\n- 4.1.3 Status messages: a new word is announced once through a `role="status"` region, with the name before it. The first word is silent.\n- 2.2.2 Pause, stop, hide: after a change, a ring around the icon or the dot grows once and ends. It is off under reduced motion.\n\n## Related items\n\n- [`badge`](?path=/docs/components-status-badge--docs): a count, or a short word with no state.\n- [`tag`](?path=/docs/components-status-tag--docs): a category.\n- [`timeline`](?path=/docs/components-data-display-timeline--docs): what happened in an incident, step by step.',components:{"cf-status":{attributes:{detail:`detail`,form:`form`,label:`label`,name:`name`,state:`state`,tone:`tone`},defaults:{detail:``,form:`text`,label:``,name:``,state:`unknown`}}},events:[]}}},b={name:`Text with an icon`,args:{detail:`Reports may take longer than usual.`,form:`text`,label:``,name:`Cost reports`,state:`degraded`,innerHTML:``},parameters:{confection:{tag:`cf-status`}}},x={name:`A dot, for a dense list`,args:{detail:`No incidents in 30 days`,form:`dot`,label:``,name:``,state:`operational`,innerHTML:``},parameters:{confection:{tag:`cf-status`}}},S={name:`A pill, with its own word`,args:{detail:``,form:`pill`,label:`Waiting for approval`,name:``,state:`unknown`,tone:`warning`,innerHTML:``},parameters:{confection:{tag:`cf-status`}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Text with an icon",
  "args": {
    "detail": "Reports may take longer than usual.",
    "form": "text",
    "label": "",
    "name": "Cost reports",
    "state": "degraded",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status"
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  "name": "A dot, for a dense list",
  "args": {
    "detail": "No incidents in 30 days",
    "form": "dot",
    "label": "",
    "name": "",
    "state": "operational",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status"
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  "name": "A pill, with its own word",
  "args": {
    "detail": "",
    "form": "pill",
    "label": "Waiting for approval",
    "name": "",
    "state": "unknown",
    "tone": "warning",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-status"
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,id:`components-status-tag`,title:`Components/Status/Tag: cf-tag`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},clickable:{control:`boolean`,name:`clickable`,description:`Makes the label a button.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},color:{control:`text`,name:`color`,description:`The name of a palette color, such as charcoal-20.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},href:{control:`text`,name:`href`,description:`Makes the label a link to this address.`,table:{category:`Settings`,type:{summary:`string`}}},iconName:{control:`select`,options:`.info.warning.emergency.error.success.check.minus.plus.close.menu.search.chevron-down.chevron-up.chevron-left.chevron-right.arrow-right.arrow-left.arrow-up.arrow-down.sort.more-horizontal.external.download.upload.filter.edit.trash.copy.eye.eye-off.home.settings.bell.document.chart.lock.help.clock.printer.folder.sun.moon.globe.cloud.shield.calendar.person.building.mail.phone.map-pin.paste.cut.save.undo.redo.refresh.sync.share.link.unlink.attach.send.reply.forward.archive.pin.bookmark.flag.star.heart.thumbs-up.thumbs-down.zoom-in.zoom-out.expand.collapse.maximize.minimize.drag-handle.more-vertical.sort-ascending.sort-descending.add-circle.remove-circle.power.log-in.log-out.users.user-add.user-check.briefcase.chat.comment.map.compass.cloud-upload.cloud-download.database.server.folder-open.file.image.camera.video.microphone.speaker.volume.captions.picture-in-picture.mute.headphones.book.tag.key.unlock.shield-check.credit-card.cart.bag.gift.truck.package.wallet.receipt.calculator.lightbulb.rocket.target.trophy.award.graduation-cap.play.pause.stop.skip-forward.skip-back.fast-forward.rewind.repeat.shuffle.bold.italic.underline.strikethrough.heading.list.list-ordered.checklist.quote.code.terminal.align-left.align-center.align-right.align-justify.indent.outdent.table.columns.grid.layout.chart-line.chart-pie.trending-up.trending-down.activity.gauge.bug.wrench.sliders.toggle.monitor.laptop.tablet.phone-device.wifi.bluetooth.battery.plug.qr-code.fingerprint.accessibility.language.hourglass.history`.split(`.`),name:`iconName`,description:`The name of the icon before the label.`,table:{category:`Settings`,type:{summary:`IconName | ''`,detail:`"code" | "link" | "map" | "menu" | "search" | "table" | "video" | "filter" | "image" | "stop" | "success" | "warning" | "error" | "info" | "list" | "chart" | "close" | "copy" | "cut" | "paste" | "pause" | "play" | "toggle" | "emergency" | "check" | "minus" | "plus" | "chevron-down" | "chevron-up" | "chevron-left" | "chevron-right" | "arrow-right" | "arrow-left" | "arrow-up" | "arrow-down" | "sort" | "more-horizontal" | "external" | "download" | "upload" | "edit" | "trash" | "eye" | "eye-off" | "home" | "settings" | "bell" | "document" | "lock" | "help" | "clock" | "printer" | "folder" | "sun" | "moon" | "globe" | "cloud" | "shield" | "calendar" | "person" | "building" | "mail" | "phone" | "map-pin" | "save" | "undo" | "redo" | "refresh" | "sync" | "share" | "unlink" | "attach" | "send" | "reply" | "forward" | "archive" | "pin" | "bookmark" | "flag" | "star" | "heart" | "thumbs-up" | "thumbs-down" | "zoom-in" | "zoom-out" | "expand" | "collapse" | "maximize" | "minimize" | "drag-handle" | "more-vertical" | "sort-ascending" | "sort-descending" | "add-circle" | "remove-circle" | "power" | "log-in" | "log-out" | "users" | "user-add" | "user-check" | "briefcase" | "chat" | "comment" | "compass" | "cloud-upload" | "cloud-download" | "database" | "server" | "folder-open" | "file" | "camera" | "microphone" | "speaker" | "volume" | "captions" | "picture-in-picture" | "mute" | "headphones" | "book" | "tag" | "key" | "unlock" | "shield-check" | "credit-card" | "cart" | "bag" | "gift" | "truck" | "package" | "wallet" | "receipt" | "calculator" | "lightbulb" | "rocket" | "target" | "trophy" | "award" | "graduation-cap" | "skip-forward" | "skip-back" | "fast-forward" | "rewind" | "repeat" | "shuffle" | "bold" | "italic" | "underline" | "strikethrough" | "heading" | "list-ordered" | "checklist" | "quote" | "terminal" | "align-left" | "align-center" | "align-right" | "align-justify" | "indent" | "outdent" | "columns" | "grid" | "layout" | "chart-line" | "chart-pie" | "trending-up" | "trending-down" | "activity" | "gauge" | "bug" | "wrench" | "sliders" | "monitor" | "laptop" | "tablet" | "phone-device" | "wifi" | "bluetooth" | "battery" | "plug" | "qr-code" | "fingerprint" | "accessibility" | "language" | "hourglass" | "history"`},defaultValue:{summary:`""`}}},label:{control:`text`,name:`label`,description:`The category name.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},removable:{control:`boolean`,name:`removable`,description:`Shows a button at the end that asks the page to remove the tag.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},solid:{control:`boolean`,name:`solid`,description:`Fills the tag with its color, so it stands out: for a stage such as Alpha or Beta. A tag with a palette color is filled already.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},variant:{control:`select`,options:[`neutral`,`brand`],name:`variant`,description:`The look of the tag: neutral or brand.`,table:{category:`Settings`,type:{summary:`'neutral' | 'brand'`},defaultValue:{summary:`"neutral"`}}},"cf-tag event cf-blur":{name:`cf-blur`,description:`After it loses the focus.`,control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-tag event cf-click":{name:`cf-click`,description:"When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening.",control:!1,table:{category:`Events`,type:{summary:`HeldKeys`}}},"cf-tag event cf-focus":{name:`cf-focus`,description:"After it gets the focus. The `cf-blur` of the component that had the focus comes first.",control:!1,table:{category:`Events`,type:{summary:`void`}}},"cf-tag event cf-key-down":{name:`cf-key-down`,description:"When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-tag event cf-key-up":{name:`cf-key-up`,description:"When a key comes up while it has the focus. `detail.key` is the key.",control:!1,table:{category:`Events`,type:{summary:`KeyDetail`}}},"cf-tag event cf-remove":{name:`cf-remove`,description:"When the user presses the remove button. `detail.label` is the label of the tag.",control:!1,table:{category:`Events`,type:{summary:`{ label: string; }`}}}},parameters:{docs:{description:{component:"A tag names the category of an item, such as a service or an owner, or its stage, such as a beta. The label, the variant, the palette color, and the icon are attributes. A tag has no content between the tags. `clickable` makes the label a button, and `href` makes it a link. `removable` adds a button that asks the page to remove the tag: the page takes the tag away and moves the focus to the next tag.\n\n`<cf-tag>`"}},confection:{title:`Tag`,guidance:`## When to use

- Name the services a workload uses.
- Name the account or program that owns a record.
- Add a date, a stage, or a compliance scope to a card or a list row.
- Say that a service is not finished yet, such as an alpha, a beta or a pilot: use \`solid\`, beside a sentence that says what it means for the reader.
- Show a choice that a reader can take away, such as a topic added to a record: use \`removable\`.
- Lead from a tag to everything with the same tag: use \`href\`, or \`clickable\` when the page stays.

## When not to use

- A finished service needs no tag for its stage.
- A count or a state: use [\`badge\`](?path=/docs/components-status-badge--docs).
- The health of a system: use [\`status\`](?path=/docs/components-status-status--docs).
- The filters of a list: use [\`filter-bar\`](?path=/docs/components-inputs-filter-bar--docs).
- A field that takes several values: use [\`multiselect\`](?path=/docs/components-inputs-multiselect--docs).
- A choice that stays on or off: use [\`button-group\`](?path=/docs/components-actions-button-group--docs) with \`selection\`, or a checkbox.

## Content rules

1. A label is the official name in its own capitalization: "BigQuery", "Cloud Run", "Harbor Supply Company".
2. A label is 1 to 4 words with no final period.
3. List tags in descending order of importance. Put the account first and the services after it.
4. A stage stands before a sentence about it: "This is a new service. Your feedback will help us improve it."
5. Use the same icon for the same kind of tag everywhere.

## Accessibility

- 1.4.3 Contrast (minimum): the text meets 4.5:1 on its background in both modes.
- 1.4.11 Non-text contrast: the outline is decoration. The label carries the meaning.
- 1.3.1 Info and relationships: a group of tags is a list when the count matters. Put the tags in a \`ul\` with \`role="list"\` in that case.
- 2.1.1 Keyboard: the label of a tag with \`clickable\` or \`href\` and the remove button are each a stop of the Tab key.
- 2.4.3 Focus order: when the page removes a tag, it moves the focus to the next tag, or to the field when none is left.
- 2.5.8 Target size (minimum): the label and the remove button are at least 24 by 24 px.
- 4.1.2 Name, role, value: the name of the remove button is "Remove" and the label.
- ARIA pattern: none. A tag that has no action is not focusable.

## Events

Listen on the \`<cf-tag>\` itself:

\`\`\`js
document.querySelector('cf-tag').addEventListener('cf-remove', (event) => console.log(event.detail));
\`\`\`

The table of settings above lists every event it sends. The page [Events](?path=/story/events--events) says what each event carries and where it goes.

## Related items

- [\`badge\`](?path=/docs/components-status-badge--docs): a count or a short state.
- [\`status\`](?path=/docs/components-status-status--docs): system health.
- [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs): the layout for a group of tags.`,components:{"cf-tag":{attributes:{clickable:`clickable`,color:`color`,href:`href`,iconName:`icon-name`,label:`label`,removable:`removable`,solid:`solid`,variant:`variant`},defaults:{clickable:!1,color:``,iconName:``,label:``,removable:!1,solid:!1,variant:`neutral`}}},events:[`cf-blur`,`cf-click`,`cf-focus`,`cf-key-down`,`cf-key-up`,`cf-remove`]}}},D={name:`Solid, for the stage of a service`,args:{innerHTML:`<cf-card variant="subtle">
  <p class="cf-body-text">
    <cf-tag variant="brand" solid label="Beta"></cf-tag>
    This is a new service. Your feedback will help us improve it.
    <cf-link href="#feedback">Send feedback about the request form</cf-link>
  </p>
</cf-card>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},O={name:`Brand, with an icon and a remove button`,args:{clickable:!1,color:``,iconName:`shield`,label:`Records team`,removable:!0,solid:!1,variant:`brand`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},k={name:`Neutral, with an icon and a click`,args:{clickable:!0,color:``,iconName:`calendar`,label:`Due in March`,removable:!1,solid:!1,variant:`neutral`,innerHTML:``},parameters:{confection:{tag:`cf-tag`}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Solid, for the stage of a service",
  "args": {
    "innerHTML": "<cf-card variant=\\"subtle\\">\\n  <p class=\\"cf-body-text\\">\\n    <cf-tag variant=\\"brand\\" solid label=\\"Beta\\"></cf-tag>\\n    This is a new service. Your feedback will help us improve it.\\n    <cf-link href=\\"#feedback\\">Send feedback about the request form</cf-link>\\n  </p>\\n</cf-card>"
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
  "name": "Brand, with an icon and a remove button",
  "args": {
    "clickable": false,
    "color": "",
    "iconName": "shield",
    "label": "Records team",
    "removable": true,
    "solid": false,
    "variant": "brand",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tag"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "Neutral, with an icon and a click",
  "args": {
    "clickable": true,
    "color": "",
    "iconName": "calendar",
    "label": "Due in March",
    "removable": false,
    "solid": false,
    "variant": "neutral",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-tag"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}export{i as badge_stories_exports,d as confidence_indicator_stories_exports,u as init_badge_stories,_ as init_confidence_indicator_stories,w as init_status_stories,j as init_tag_stories,v as status_stories_exports,T as tag_stories_exports};