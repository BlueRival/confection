import{__esmMin as e,__exportAll as t}from"./rolldown-runtime.js";import{init_chunk_7QPJUEZN as n,showSample as r}from"./library.js";var i=t({Sample1:()=>o,Sample2:()=>s,Sample3:()=>c,__namedExportsOrder:()=>l,default:()=>a}),a,o,s,c,l;function u(){return(u=e((()=>{n(),a={render:r,title:`Components/Media/Avatar group`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},label:{control:`text`,name:`label`,description:`The accessible name of the group, such as "Members of the project".`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},max:{control:`number`,name:`max`,description:`The largest number of people to show.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`4`}}},people:{control:`object`,name:`people`,description:`The people, the most important first.`,table:{category:`Settings`,type:{summary:`GroupPerson[]`,detail:`export interface GroupPerson {
  /** The name of the person. A screen reader reads it, and the initials come from it. */
  name: string;
  /** The address of a photo of the person. */
  src?: string;
  /** The name of a palette color, such as blue-20. */
  color?: string;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the circles: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}}},parameters:{docs:{description:{component:"An avatar group shows several people in one short row of overlapping circles, such as the members of a team. When there are more people than `max`, the last circle holds the number of people who are not shown.\n\n`<cf-avatar-group>`"}},confection:{guidance:`## When to use

- Show who belongs to a project, a team, or a conversation, where a full list of names has no room.
- Show the reviewers or the owners of an item in a card or a row of a table.

## When not to use

- One person: use [\`avatar\`](?path=/docs/components-media-avatar--docs).
- The reader needs every name: use a list of names, each with a \`decorative\` avatar.
- The number of people is all that matters: write the number.

## Content rules

1. Set \`label\` to what the people have in common: "Members of the project".
2. Put the people who matter most first. The ones after \`max\` are only counted.
3. Give every person a \`name\`, also one with a photo.
4. Show 3 to 5 people. Link to the full list near the group when people are left out.

## Accessibility

- 1.1.1 Non-text content: each circle carries the name of the person.
- 1.3.1 Info and relationships: the group is a list with a name, and the count of the people not shown is its last item.
- 1.4.3 Contrast (minimum): the initials and the count meet 4.5:1 on their circles in both modes.
- ARIA pattern: none.

## Related items

- [\`avatar\`](?path=/docs/components-media-avatar--docs): one person.
- [\`badge\`](?path=/docs/components-status-badge--docs): a number beside a heading or a tab.`,components:{"cf-avatar-group":{attributes:{label:`label`,max:`max`,size:`size`},defaults:{label:``,max:4,people:[],size:`md`}}},events:[]}}},o={name:`More people than fit`,args:{label:`Members of the project`,max:4,people:[{name:`Maria Santos`,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%232f5d7c%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E`},{name:`James Whitaker`,color:`azure-10`},{name:`Aiko Tanaka`,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E`},{name:`Omar Haddad`},{name:`Priya Nair`,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23dfe9d4%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%235f7f52%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E`},{name:`Lena Fischer`}],size:`md`,innerHTML:``},parameters:{confection:{tag:`cf-avatar-group`}}},s={name:`Everyone shown, small`,args:{label:`Reviewers`,max:4,people:[{name:`Omar Haddad`},{name:`Priya Nair`,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23dfe9d4%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%235f7f52%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E`},{name:`James Whitaker`,color:`azure-10`}],size:`sm`,innerHTML:``},parameters:{confection:{tag:`cf-avatar-group`}}},c={name:`Large, two shown`,args:{label:`Owners of the account`,max:2,people:[{name:`Aiko Tanaka`,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E`},{name:`Lena Fischer`},{name:`Maria Santos`,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%232f5d7c%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E`},{name:`Omar Haddad`}],size:`lg`,innerHTML:``},parameters:{confection:{tag:`cf-avatar-group`}}},l=[`Sample1`,`Sample2`,`Sample3`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  "name": "More people than fit",
  "args": {
    "label": "Members of the project",
    "max": 4,
    "people": [
      {
        "name": "Maria Santos",
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%232f5d7c%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E"
      },
      {
        "name": "James Whitaker",
        "color": "azure-10"
      },
      {
        "name": "Aiko Tanaka",
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E"
      },
      {
        "name": "Omar Haddad"
      },
      {
        "name": "Priya Nair",
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23dfe9d4%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%235f7f52%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E"
      },
      {
        "name": "Lena Fischer"
      }
    ],
    "size": "md",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-avatar-group"
    }
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  "name": "Everyone shown, small",
  "args": {
    "label": "Reviewers",
    "max": 4,
    "people": [
      {
        "name": "Omar Haddad"
      },
      {
        "name": "Priya Nair",
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23dfe9d4%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%235f7f52%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E"
      },
      {
        "name": "James Whitaker",
        "color": "azure-10"
      }
    ],
    "size": "sm",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-avatar-group"
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  "name": "Large, two shown",
  "args": {
    "label": "Owners of the account",
    "max": 2,
    "people": [
      {
        "name": "Aiko Tanaka",
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E"
      },
      {
        "name": "Lena Fischer"
      },
      {
        "name": "Maria Santos",
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%232f5d7c%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E"
      },
      {
        "name": "Omar Haddad"
      }
    ],
    "size": "lg",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-avatar-group"
    }
  }
}`,...c.parameters?.docs?.source}}}})))()}var d=t({Sample1:()=>p,Sample2:()=>m,Sample3:()=>h,__namedExportsOrder:()=>g,default:()=>f}),f,p,m,h,g;function _(){return(_=e((()=>{n(),f={render:r,title:`Components/Media/Avatar`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},color:{control:`text`,name:`color`,description:`The name of a palette color, such as blue-20.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},decorative:{control:`boolean`,name:`decorative`,description:`Hides the avatar from assistive technology, for a name that is written beside it.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},name:{control:`text`,name:`name`,description:`The name of the person or the account. The initials come from it.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},neutral:{control:`boolean`,name:`neutral`,description:`Shows a person icon in place of initials.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The size of the circle: sm, md, or lg.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},src:{control:`text`,name:`src`,description:`The address of a photo of the person. It is shown in place of the initials and the icon.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}}},parameters:{docs:{description:{component:"An avatar is a circle that stands for a person or an account. It shows the photo at `src`, the initials taken from `name`, or a person icon with `neutral`. A photo that does not load gives way to the initials or the icon. A named avatar is an image with the name as its label. Set `decorative` when the name is written beside the avatar, so assistive technology reads the name once. The palette color is `color`. The circle gets `data-color`, and the palette stylesheet maps it to the colors.\n\n`<cf-avatar>`"}},confection:{guidance:`## When to use

- Show who owns a project, who wrote a comment, or who is assigned to a task.
- Show the signed-in user in the application header.
- Stand beside a name in a list of people, so the reader scans the list faster.

## When not to use

- A logo for an account or a service: use [\`image\`](?path=/docs/components-media-image--docs). This system draws no logo.
- An icon that stands for a thing: use [\`icon\`](?path=/docs/components-media-icon--docs).
- A count or a state: use [\`badge\`](?path=/docs/components-status-badge--docs).
- Several people in one place: use [\`avatar-group\`](?path=/docs/components-media-avatar-group--docs).
- A control that opens an account menu: use a [\`button\`](?path=/docs/components-actions-button--docs) that contains the avatar.

## Content rules

1. Use the initials of the person's display name: "Maria Santos" gives "MS". A single name gives 1 letter.
2. Show the name next to the avatar whenever there is room. Set \`decorative\`, so the avatar is hidden from assistive technology.
3. Use a photo only when the person supplied it, with its address in \`src\`. Never use a stock photograph or a generated face.
4. Set \`name\` for a photo too. It is what a screen reader says, and its initials show when the photo does not load.

## Accessibility

- 1.1.1 Non-text content: an avatar with no name beside it has \`role="img"\` and an \`aria-label\` with the person's name, which is the \`name\` attribute. An avatar with the name beside it is \`decorative\` and has \`aria-hidden="true"\`.
- 1.4.3 Contrast (minimum): the initials meet 4.5:1 on the circle in both modes.
- 1.4.1 Use of color: the initials, not the color, identify the person.
- 2.5.8 Target size (minimum): an avatar that is a control sits inside a button of at least 24 by 24 CSS pixels.
- ARIA pattern: none.

## Related items

- [\`avatar-group\`](?path=/docs/components-media-avatar-group--docs): several people in one row.
- [\`image\`](?path=/docs/components-media-image--docs): a picture or a logo.
- [\`icon\`](?path=/docs/components-media-icon--docs): an interface icon.
- [\`label-text\`](?path=/docs/components-text-styles-label-text--docs): the style of a name beside an avatar.
- [\`cluster\`](?path=/docs/components-layout-primitives-cluster--docs): lays out an avatar and a name in a row.`,components:{"cf-avatar":{attributes:{color:`color`,decorative:`decorative`,name:`name`,neutral:`neutral`,size:`size`,src:`src`},defaults:{color:``,decorative:!1,name:``,neutral:!1,size:`md`,src:``}}},events:[]}}},p={name:`Initials from a name`,args:{color:`azure-10`,decorative:!1,name:`Maria Santos`,neutral:!1,size:`md`,src:``,innerHTML:``},parameters:{confection:{tag:`cf-avatar`}}},m={name:`Large, with a photo`,args:{color:``,decorative:!1,name:`James Whitaker`,neutral:!1,size:`lg`,src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%232f5d7c%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E`,innerHTML:``},parameters:{confection:{tag:`cf-avatar`}}},h={name:`Small, account with no known name`,args:{color:``,decorative:!0,name:`Service account`,neutral:!0,size:`sm`,src:``,innerHTML:``},parameters:{confection:{tag:`cf-avatar`}}},g=[`Sample1`,`Sample2`,`Sample3`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  "name": "Initials from a name",
  "args": {
    "color": "azure-10",
    "decorative": false,
    "name": "Maria Santos",
    "neutral": false,
    "size": "md",
    "src": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-avatar"
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  "name": "Large, with a photo",
  "args": {
    "color": "",
    "decorative": false,
    "name": "James Whitaker",
    "neutral": false,
    "size": "lg",
    "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2296%22%20height%3D%2296%22%20viewBox%3D%220%200%2096%2096%22%3E%3Crect%20width%3D%2296%22%20height%3D%2296%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M10%2096%20Q12%2064%2048%2064%20T86%2096Z%22%20fill%3D%22%232f5d7c%22%2F%3E%3Ccircle%20cx%3D%2248%22%20cy%3D%2240%22%20r%3D%2219%22%20fill%3D%22%23d9a47c%22%2F%3E%3Cpath%20d%3D%22M28%2038%20Q28%2016%2048%2016%20T68%2038%20Q60%2028%2048%2028%20T28%2038Z%22%20fill%3D%22%233b2a22%22%2F%3E%3C%2Fsvg%3E",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-avatar"
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  "name": "Small, account with no known name",
  "args": {
    "color": "",
    "decorative": true,
    "name": "Service account",
    "neutral": true,
    "size": "sm",
    "src": "",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-avatar"
    }
  }
}`,...h.parameters?.docs?.source}}}})))()}var v=t({Sample1:()=>b,Sample2:()=>x,Sample3:()=>S,__namedExportsOrder:()=>C,default:()=>y}),y,b,x,S,C;function w(){return(w=e((()=>{n(),y={render:r,title:`Components/Media/Icon`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}}},parameters:{docs:{description:{component:`An icon draws a small symbol from the approved icon set at an approved size, in the color of the text next to it or in a status color.

\`.cf-icon\``}},confection:{guidance:`## When to use

- Mark a status, a type of content, or an action next to a text label.
- Add a symbol inside a button, a link, a callout, or a badge.

## When not to use

- The icon is the only content of a control: use [\`button\`](?path=/docs/components-actions-button--docs) with \`show="icon"\`, which names the action.
- The symbol is a logo, seal, or emblem: use the logo items.
- The symbol is a diagram node: use the diagram icon set.
- The icon would be the only way to tell the reader something: add a text label.

## Content rules

1. Use one icon for one meaning in the whole system.
2. A decorative icon has \`aria-hidden="true"\` and \`focusable="false"\` on an \`svg\`, or \`aria-hidden="true"\` on the empty element of the class form.
3. A meaningful icon with no text label next to it has \`role="img"\` and an accessible name from \`aria-label\` or a \`title\`: "Warning". The empty element of the class form takes \`role="img"\` and \`aria-label\`.
4. Do not combine an icon with the company logo.
5. Do not use a filled icon except to show a selected state of the same icon.

## Accessibility

- 1.1.1 Non-text content: a meaningful icon has a text alternative, and a decorative icon is hidden.
- 1.4.1 Use of color: a status color never stands alone. A label or the icon shape tells the status.
- 1.4.11 Non-text contrast: an icon that conveys information meets 3:1 on its background in both modes.
- 2.5.8 Target size (minimum): an icon in a control sits inside a target of at least 24 by 24 CSS pixels.
- ARIA pattern: none for decorative icons. \`role="img"\` with a label for meaningful icons.

## Related items

- [\`button\`](?path=/docs/components-actions-button--docs): with \`show="icon"\`, a control whose only content is an icon.
- [\`badge\`](?path=/docs/components-status-badge--docs): a status label that can hold an icon.
- [\`callout\`](?path=/docs/components-callouts-callout--docs): uses the large size.`,components:{},events:[]}}},b={name:`Sizes`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon cf-icon--sm"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
        fill="currentColor"
      />
    </svg>
    <span>Size sm: 1em</span>
  </p>
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
        fill="currentColor"
      />
    </svg>
    <span>Size md: 1.25em (default)</span>
  </p>
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon cf-icon--lg"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
        fill="currentColor"
      />
    </svg>
    <span>Size lg: 1.5em</span>
  </p>
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon cf-icon--xl"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
        fill="currentColor"
      />
    </svg>
    <span>Size xl: 2em</span>
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},x={name:`Status colors`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon cf-icon--lg cf-icon--success"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 14.5-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z"
        fill="currentColor"
      />
    </svg>
    <span>Healthy</span>
  </p>
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon cf-icon--lg cf-icon--warning"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2 1 21h22L12 2zm1 14h-2v-2h2v2zm0-4h-2V8h2v4z"
        fill="currentColor"
      />
    </svg>
    <span>Certificate expires soon</span>
  </p>
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon cf-icon--lg cf-icon--error"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2 1 21h22L12 2zm1 14h-2v-2h2v2zm0-4h-2V8h2v4z"
        fill="currentColor"
      />
    </svg>
    <span>Deployment failed</span>
  </p>
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon cf-icon--lg cf-icon--info"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"
        fill="currentColor"
      />
    </svg>
    <span>Maintenance on November 7</span>
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},S={name:`Brand color, and one with a name for assistive technology`,args:{innerHTML:`<div class="cf-stack cf-stack--tight">
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon cf-icon--lg cf-icon--brand"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 14.5-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z"
        fill="currentColor"
      />
    </svg>
    <span>Protected by the network</span>
  </p>
  <p class="cf-cluster cf-cluster--tight">
    <svg
      class="cf-icon cf-icon--lg cf-icon--error"
      viewBox="0 0 24 24"
      role="img"
      aria-label="Deployment failed"
    >
      <path
        d="M12 2 1 21h22L12 2zm1 14h-2v-2h2v2zm0-4h-2V8h2v4z"
        fill="currentColor"
      />
    </svg>
    <span>storefront-prod</span>
  </p>
</div>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},C=[`Sample1`,`Sample2`,`Sample3`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  "name": "Sizes",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--tight\\">\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon cf-icon--sm\\"\\n      viewBox=\\"0 0 24 24\\"\\n      aria-hidden=\\"true\\"\\n      focusable=\\"false\\"\\n    >\\n      <path\\n        d=\\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>Size sm: 1em</span>\\n  </p>\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon\\"\\n      viewBox=\\"0 0 24 24\\"\\n      aria-hidden=\\"true\\"\\n      focusable=\\"false\\"\\n    >\\n      <path\\n        d=\\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>Size md: 1.25em (default)</span>\\n  </p>\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon cf-icon--lg\\"\\n      viewBox=\\"0 0 24 24\\"\\n      aria-hidden=\\"true\\"\\n      focusable=\\"false\\"\\n    >\\n      <path\\n        d=\\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>Size lg: 1.5em</span>\\n  </p>\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon cf-icon--xl\\"\\n      viewBox=\\"0 0 24 24\\"\\n      aria-hidden=\\"true\\"\\n      focusable=\\"false\\"\\n    >\\n      <path\\n        d=\\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>Size xl: 2em</span>\\n  </p>\\n</div>"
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
  "name": "Status colors",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--tight\\">\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon cf-icon--lg cf-icon--success\\"\\n      viewBox=\\"0 0 24 24\\"\\n      aria-hidden=\\"true\\"\\n      focusable=\\"false\\"\\n    >\\n      <path\\n        d=\\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 14.5-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>Healthy</span>\\n  </p>\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon cf-icon--lg cf-icon--warning\\"\\n      viewBox=\\"0 0 24 24\\"\\n      aria-hidden=\\"true\\"\\n      focusable=\\"false\\"\\n    >\\n      <path\\n        d=\\"M12 2 1 21h22L12 2zm1 14h-2v-2h2v2zm0-4h-2V8h2v4z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>Certificate expires soon</span>\\n  </p>\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon cf-icon--lg cf-icon--error\\"\\n      viewBox=\\"0 0 24 24\\"\\n      aria-hidden=\\"true\\"\\n      focusable=\\"false\\"\\n    >\\n      <path\\n        d=\\"M12 2 1 21h22L12 2zm1 14h-2v-2h2v2zm0-4h-2V8h2v4z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>Deployment failed</span>\\n  </p>\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon cf-icon--lg cf-icon--info\\"\\n      viewBox=\\"0 0 24 24\\"\\n      aria-hidden=\\"true\\"\\n      focusable=\\"false\\"\\n    >\\n      <path\\n        d=\\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>Maintenance on November 7</span>\\n  </p>\\n</div>"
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
  "name": "Brand color, and one with a name for assistive technology",
  "args": {
    "innerHTML": "<div class=\\"cf-stack cf-stack--tight\\">\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon cf-icon--lg cf-icon--brand\\"\\n      viewBox=\\"0 0 24 24\\"\\n      aria-hidden=\\"true\\"\\n      focusable=\\"false\\"\\n    >\\n      <path\\n        d=\\"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 14.5-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>Protected by the network</span>\\n  </p>\\n  <p class=\\"cf-cluster cf-cluster--tight\\">\\n    <svg\\n      class=\\"cf-icon cf-icon--lg cf-icon--error\\"\\n      viewBox=\\"0 0 24 24\\"\\n      role=\\"img\\"\\n      aria-label=\\"Deployment failed\\"\\n    >\\n      <path\\n        d=\\"M12 2 1 21h22L12 2zm1 14h-2v-2h2v2zm0-4h-2V8h2v4z\\"\\n        fill=\\"currentColor\\"\\n      />\\n    </svg>\\n    <span>storefront-prod</span>\\n  </p>\\n</div>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...S.parameters?.docs?.source}}}})))()}var T=t({Sample1:()=>D,Sample2:()=>O,Sample3:()=>k,__namedExportsOrder:()=>A,default:()=>E}),E,D,O,k,A;function j(){return(j=e((()=>{n(),E={render:r,title:`Components/Media/Image gallery`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},captions:{control:`boolean`,name:`captions`,description:`Shows each caption under its small picture as well.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},current:{control:`number`,name:`current`,description:`The position of the picture that is shown large, counted from 1. 0 shows none.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},label:{control:`text`,name:`label`,description:`What the pictures are of. It names the list for screen readers.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},pictures:{control:`object`,name:`pictures`,description:"The pictures: a list of `{ src, alt, caption, thumbnail }`. `alt` says what the picture shows. `thumbnail` is a smaller file for the list.",table:{category:`Settings`,type:{summary:`GalleryPicture[]`,detail:`export interface GalleryPicture {
  src: string;
  /** What the picture shows, in words, for a person who cannot see it. It is also the name of the button that opens the picture. */
  alt: string;
  /** The line under the picture. */
  caption?: string;
  /** A smaller file of the same picture, for the list. Without it the list uses \`src\`. */
  thumbnail?: string;
}`},defaultValue:{summary:`[]`}}},size:{control:`select`,options:[`sm`,`md`,`lg`],name:`size`,description:`The least width of a small picture: sm, md, or lg. As many as fit go side by side.`,table:{category:`Settings`,type:{summary:`Size`,detail:`export type Size = 'sm' | 'md' | 'lg';`},defaultValue:{summary:`"md"`}}},"cf-image-gallery event cf-picture-change":{name:`cf-picture-change`,description:`When another picture is shown large, and when the lightbox closes.`,control:!1,table:{category:`Events`,type:{summary:`{ current: number; }`}}}},parameters:{docs:{description:{component:`A set of small pictures in a grid. A press on one opens it in a lightbox, where the buttons, the arrow keys and a swipe go to the picture before and after it, and where it can be made larger.

\`<cf-image-gallery>\``}},confection:{guidance:`## When to use

- Show 3 or more pictures of one subject, such as a place, a product, or an event, where the reader may want to look closely at some of them.

## When not to use

- There are 1 or 2 pictures: use [\`image\`](?path=/docs/components-media-image--docs).
- The pictures have to be seen in one order, or next to their text: use [\`image\`](?path=/docs/components-media-image--docs) in the text at the place it belongs to.
- The small pictures are links to other pages: use [\`card\`](?path=/docs/components-cards-card--docs) with \`href\`.
- The pictures are decoration. Leave them out of the gallery.

## Content rules

1. Set \`alt\` for every picture. Say what the picture shows in one sentence, and leave out "picture of".
2. Give each picture its own \`alt\`. Two buttons with the same name cannot be told apart by a screen reader user.
3. Set \`label\` to say what the pictures are of: "Pictures of the main office".
4. Use \`caption\` for what the reader cannot see in the picture, such as the date, the place, or the source. Keep it to 2 lines.
5. Set \`thumbnail\` to a smaller file when the pictures are large, so the list loads fast. The large file then loads when the picture opens.
6. Pick pictures whose subject is near the middle. The list cuts each one to 4:3. The lightbox shows all of it.
7. Put the best picture first, and at most about 30 in one gallery.

## Accessibility

- 1.1.1 Non-text content: the \`alt\` of a picture is also the name of its button.
- 2.1.1 Keyboard: each small picture is a button. The lightbox has its own keys.
- 2.4.3 Focus order: when the lightbox closes, the focus goes back to the small picture that opened it.
- 4.1.3 Status messages: after a move, a screen reader says the position and the \`alt\` of the new picture.
- Motion: pictures never change on their own.
- ARIA pattern: dialog (modal).

## Related items

- [\`image\`](?path=/docs/components-media-image--docs): one picture in a frame, with a caption.
- [\`card\`](?path=/docs/components-cards-card--docs) with \`href\`: a card that leads to another page.
- [\`masonry\`](?path=/docs/components-layout-primitives-masonry--docs): pictures of different heights side by side, each one whole.
- [\`lightbox\`](?path=/docs/components-media-lightbox--docs): shows the large picture. Use it alone for one picture, or for a set of different things.`,components:{"cf-image-gallery":{attributes:{captions:`captions`,current:`current`,label:`label`,size:`size`},defaults:{captions:!1,current:0,label:``,pictures:[],size:`md`}}},events:[`cf-picture-change`]}}},D={name:`Pictures of one place`,args:{captions:!1,current:0,label:`Pictures of the region`,pictures:[{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23dbe8f4%22%2F%3E%3Ccircle%20cx%3D%22700%22%20cy%3D%22130%22%20r%3D%2248%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20420%20L220%20180%20L360%20330%20L520%20120%20L900%20440%20V600%20H0Z%22%20fill%3D%22%234a82b8%22%2F%3E%3Cpath%20d%3D%22M520%20120%20L468%20190%20L510%20178%20L532%20204%20L556%20172%20L590%20182Z%22%20fill%3D%22%23fff%22%2F%3E%3Cpath%20d%3D%22M0%20480%20Q300%20420%20900%20500%20V600%20H0Z%22%20fill%3D%22%232f6b4f%22%2F%3E%3C%2Fsvg%3E`,alt:`Snow-capped peaks above a forest`,caption:`The north ridge in early May.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E`,alt:`A lake at sunset below a mountain ridge`,caption:`The lake, seen from the east shore.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22900%22%20viewBox%3D%220%200%20600%20900%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M250%20260%20H350%20L390%20800%20H210Z%22%20fill%3D%22%23f4f1ea%22%2F%3E%3Cpath%20d%3D%22M240%20380%20H360%20L368%20480%20H232Z%20M228%20580%20H372%20L380%20680%20H220Z%22%20fill%3D%22%23b8463c%22%2F%3E%3Crect%20x%3D%22255%22%20y%3D%22190%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M245%20190%20L300%20130%20L355%20190Z%22%20fill%3D%22%231f4468%22%2F%3E%3Cpath%20d%3D%22M0%20780%20Q300%20720%20600%20800%20V900%20H0Z%22%20fill%3D%22%235f7f52%22%2F%3E%3C%2Fsvg%3E`,alt:`A lighthouse with red bands on a low hill`,caption:`The lighthouse, built to be seen from 20 miles out.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23e4eef6%22%2F%3E%3Cpath%20d%3D%22M0%20300%20Q300%20250%20900%20310%20V600%20H0Z%22%20fill%3D%22%23c9b458%22%2F%3E%3Cpath%20d%3D%22M0%20380%20Q450%20320%20900%20400%20V600%20H0Z%22%20fill%3D%22%238fb35a%22%2F%3E%3Cpath%20d%3D%22M380%20350%20H440%20L620%20600%20H260Z%22%20fill%3D%22%236f9a4a%22%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22250%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23b8463c%22%2F%3E%3Cpath%20d%3D%22M635%20252%20L695%20205%20L755%20252Z%22%20fill%3D%22%235a2f2a%22%2F%3E%3C%2Fsvg%3E`,alt:`A red barn beside green and yellow fields`,caption:`Fields along the county road.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f8ead2%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22150%22%20r%3D%2254%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20360%20Q250%20200%20500%20350%20T900%20330%20V600%20H0Z%22%20fill%3D%22%23dba860%22%2F%3E%3Cpath%20d%3D%22M0%20450%20Q350%20320%20620%20460%20T900%20450%20V600%20H0Z%22%20fill%3D%22%23c08440%22%2F%3E%3C%2Fsvg%3E`,alt:`Sand dunes under a pale sky`,caption:`Dunes in the late afternoon.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%2326364f%22%2F%3E%3Ccircle%20cx%3D%22730%22%20cy%3D%22120%22%20r%3D%2240%22%20fill%3D%22%23f4f1ea%22%2F%3E%3Cpath%20d%3D%22M60%20600%20V300%20H180%20V600Z%20M210%20600%20V200%20H320%20V600Z%20M350%20600%20V340%20H480%20V600Z%20M510%20600%20V160%20H610%20V600Z%20M640%20600%20V280%20H790%20V600Z%22%20fill%3D%22%234a6285%22%2F%3E%3Cpath%20d%3D%22M90%20340h20v24h-20Z%20M130%20400h20v24h-20Z%20M240%20250h20v24h-20Z%20M270%20330h20v24h-20Z%20M390%20390h20v24h-20Z%20M540%20210h20v24h-20Z%20M570%20300h20v24h-20Z%20M680%20330h20v24h-20Z%20M730%20410h20v24h-20Z%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E`,alt:`City buildings at night with lit windows`,caption:`Downtown after dark.`}],size:`md`,innerHTML:``},parameters:{confection:{tag:`cf-image-gallery`}}},O={name:`Large, with captions`,args:{captions:!0,current:0,label:`Pictures of the route`,pictures:[{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E`,alt:`A lake at sunset below a mountain ridge`,caption:`The lake, seen from the east shore.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23e4eef6%22%2F%3E%3Cpath%20d%3D%22M0%20300%20Q300%20250%20900%20310%20V600%20H0Z%22%20fill%3D%22%23c9b458%22%2F%3E%3Cpath%20d%3D%22M0%20380%20Q450%20320%20900%20400%20V600%20H0Z%22%20fill%3D%22%238fb35a%22%2F%3E%3Cpath%20d%3D%22M380%20350%20H440%20L620%20600%20H260Z%22%20fill%3D%22%236f9a4a%22%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22250%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23b8463c%22%2F%3E%3Cpath%20d%3D%22M635%20252%20L695%20205%20L755%20252Z%22%20fill%3D%22%235a2f2a%22%2F%3E%3C%2Fsvg%3E`,alt:`A red barn beside green and yellow fields`,caption:`Fields along the county road.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f8ead2%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22150%22%20r%3D%2254%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20360%20Q250%20200%20500%20350%20T900%20330%20V600%20H0Z%22%20fill%3D%22%23dba860%22%2F%3E%3Cpath%20d%3D%22M0%20450%20Q350%20320%20620%20460%20T900%20450%20V600%20H0Z%22%20fill%3D%22%23c08440%22%2F%3E%3C%2Fsvg%3E`,alt:`Sand dunes under a pale sky`,caption:`Dunes in the late afternoon.`}],size:`lg`,innerHTML:``},parameters:{confection:{tag:`cf-image-gallery`}}},k={name:`One picture open`,args:{captions:!1,current:2,label:`Pictures of the coast`,pictures:[{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f8ead2%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22150%22%20r%3D%2254%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20360%20Q250%20200%20500%20350%20T900%20330%20V600%20H0Z%22%20fill%3D%22%23dba860%22%2F%3E%3Cpath%20d%3D%22M0%20450%20Q350%20320%20620%20460%20T900%20450%20V600%20H0Z%22%20fill%3D%22%23c08440%22%2F%3E%3C%2Fsvg%3E`,alt:`Sand dunes under a pale sky`,caption:`Dunes in the late afternoon.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22900%22%20viewBox%3D%220%200%20600%20900%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M250%20260%20H350%20L390%20800%20H210Z%22%20fill%3D%22%23f4f1ea%22%2F%3E%3Cpath%20d%3D%22M240%20380%20H360%20L368%20480%20H232Z%20M228%20580%20H372%20L380%20680%20H220Z%22%20fill%3D%22%23b8463c%22%2F%3E%3Crect%20x%3D%22255%22%20y%3D%22190%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M245%20190%20L300%20130%20L355%20190Z%22%20fill%3D%22%231f4468%22%2F%3E%3Cpath%20d%3D%22M0%20780%20Q300%20720%20600%20800%20V900%20H0Z%22%20fill%3D%22%235f7f52%22%2F%3E%3C%2Fsvg%3E`,alt:`A lighthouse with red bands on a low hill`,caption:`The lighthouse, built to be seen from 20 miles out.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E`,alt:`A lake at sunset below a mountain ridge`,caption:`The lake, seen from the east shore.`},{src:`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%2326364f%22%2F%3E%3Ccircle%20cx%3D%22730%22%20cy%3D%22120%22%20r%3D%2240%22%20fill%3D%22%23f4f1ea%22%2F%3E%3Cpath%20d%3D%22M60%20600%20V300%20H180%20V600Z%20M210%20600%20V200%20H320%20V600Z%20M350%20600%20V340%20H480%20V600Z%20M510%20600%20V160%20H610%20V600Z%20M640%20600%20V280%20H790%20V600Z%22%20fill%3D%22%234a6285%22%2F%3E%3Cpath%20d%3D%22M90%20340h20v24h-20Z%20M130%20400h20v24h-20Z%20M240%20250h20v24h-20Z%20M270%20330h20v24h-20Z%20M390%20390h20v24h-20Z%20M540%20210h20v24h-20Z%20M570%20300h20v24h-20Z%20M680%20330h20v24h-20Z%20M730%20410h20v24h-20Z%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E`,alt:`City buildings at night with lit windows`,caption:`Downtown after dark.`}],size:`sm`,innerHTML:``},parameters:{confection:{tag:`cf-image-gallery`}}},A=[`Sample1`,`Sample2`,`Sample3`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  "name": "Pictures of one place",
  "args": {
    "captions": false,
    "current": 0,
    "label": "Pictures of the region",
    "pictures": [
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23dbe8f4%22%2F%3E%3Ccircle%20cx%3D%22700%22%20cy%3D%22130%22%20r%3D%2248%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20420%20L220%20180%20L360%20330%20L520%20120%20L900%20440%20V600%20H0Z%22%20fill%3D%22%234a82b8%22%2F%3E%3Cpath%20d%3D%22M520%20120%20L468%20190%20L510%20178%20L532%20204%20L556%20172%20L590%20182Z%22%20fill%3D%22%23fff%22%2F%3E%3Cpath%20d%3D%22M0%20480%20Q300%20420%20900%20500%20V600%20H0Z%22%20fill%3D%22%232f6b4f%22%2F%3E%3C%2Fsvg%3E",
        "alt": "Snow-capped peaks above a forest",
        "caption": "The north ridge in early May."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E",
        "alt": "A lake at sunset below a mountain ridge",
        "caption": "The lake, seen from the east shore."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22900%22%20viewBox%3D%220%200%20600%20900%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M250%20260%20H350%20L390%20800%20H210Z%22%20fill%3D%22%23f4f1ea%22%2F%3E%3Cpath%20d%3D%22M240%20380%20H360%20L368%20480%20H232Z%20M228%20580%20H372%20L380%20680%20H220Z%22%20fill%3D%22%23b8463c%22%2F%3E%3Crect%20x%3D%22255%22%20y%3D%22190%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M245%20190%20L300%20130%20L355%20190Z%22%20fill%3D%22%231f4468%22%2F%3E%3Cpath%20d%3D%22M0%20780%20Q300%20720%20600%20800%20V900%20H0Z%22%20fill%3D%22%235f7f52%22%2F%3E%3C%2Fsvg%3E",
        "alt": "A lighthouse with red bands on a low hill",
        "caption": "The lighthouse, built to be seen from 20 miles out."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23e4eef6%22%2F%3E%3Cpath%20d%3D%22M0%20300%20Q300%20250%20900%20310%20V600%20H0Z%22%20fill%3D%22%23c9b458%22%2F%3E%3Cpath%20d%3D%22M0%20380%20Q450%20320%20900%20400%20V600%20H0Z%22%20fill%3D%22%238fb35a%22%2F%3E%3Cpath%20d%3D%22M380%20350%20H440%20L620%20600%20H260Z%22%20fill%3D%22%236f9a4a%22%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22250%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23b8463c%22%2F%3E%3Cpath%20d%3D%22M635%20252%20L695%20205%20L755%20252Z%22%20fill%3D%22%235a2f2a%22%2F%3E%3C%2Fsvg%3E",
        "alt": "A red barn beside green and yellow fields",
        "caption": "Fields along the county road."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f8ead2%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22150%22%20r%3D%2254%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20360%20Q250%20200%20500%20350%20T900%20330%20V600%20H0Z%22%20fill%3D%22%23dba860%22%2F%3E%3Cpath%20d%3D%22M0%20450%20Q350%20320%20620%20460%20T900%20450%20V600%20H0Z%22%20fill%3D%22%23c08440%22%2F%3E%3C%2Fsvg%3E",
        "alt": "Sand dunes under a pale sky",
        "caption": "Dunes in the late afternoon."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%2326364f%22%2F%3E%3Ccircle%20cx%3D%22730%22%20cy%3D%22120%22%20r%3D%2240%22%20fill%3D%22%23f4f1ea%22%2F%3E%3Cpath%20d%3D%22M60%20600%20V300%20H180%20V600Z%20M210%20600%20V200%20H320%20V600Z%20M350%20600%20V340%20H480%20V600Z%20M510%20600%20V160%20H610%20V600Z%20M640%20600%20V280%20H790%20V600Z%22%20fill%3D%22%234a6285%22%2F%3E%3Cpath%20d%3D%22M90%20340h20v24h-20Z%20M130%20400h20v24h-20Z%20M240%20250h20v24h-20Z%20M270%20330h20v24h-20Z%20M390%20390h20v24h-20Z%20M540%20210h20v24h-20Z%20M570%20300h20v24h-20Z%20M680%20330h20v24h-20Z%20M730%20410h20v24h-20Z%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E",
        "alt": "City buildings at night with lit windows",
        "caption": "Downtown after dark."
      }
    ],
    "size": "md",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-image-gallery"
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  "name": "Large, with captions",
  "args": {
    "captions": true,
    "current": 0,
    "label": "Pictures of the route",
    "pictures": [
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E",
        "alt": "A lake at sunset below a mountain ridge",
        "caption": "The lake, seen from the east shore."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23e4eef6%22%2F%3E%3Cpath%20d%3D%22M0%20300%20Q300%20250%20900%20310%20V600%20H0Z%22%20fill%3D%22%23c9b458%22%2F%3E%3Cpath%20d%3D%22M0%20380%20Q450%20320%20900%20400%20V600%20H0Z%22%20fill%3D%22%238fb35a%22%2F%3E%3Cpath%20d%3D%22M380%20350%20H440%20L620%20600%20H260Z%22%20fill%3D%22%236f9a4a%22%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22250%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23b8463c%22%2F%3E%3Cpath%20d%3D%22M635%20252%20L695%20205%20L755%20252Z%22%20fill%3D%22%235a2f2a%22%2F%3E%3C%2Fsvg%3E",
        "alt": "A red barn beside green and yellow fields",
        "caption": "Fields along the county road."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f8ead2%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22150%22%20r%3D%2254%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20360%20Q250%20200%20500%20350%20T900%20330%20V600%20H0Z%22%20fill%3D%22%23dba860%22%2F%3E%3Cpath%20d%3D%22M0%20450%20Q350%20320%20620%20460%20T900%20450%20V600%20H0Z%22%20fill%3D%22%23c08440%22%2F%3E%3C%2Fsvg%3E",
        "alt": "Sand dunes under a pale sky",
        "caption": "Dunes in the late afternoon."
      }
    ],
    "size": "lg",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-image-gallery"
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  "name": "One picture open",
  "args": {
    "captions": false,
    "current": 2,
    "label": "Pictures of the coast",
    "pictures": [
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f8ead2%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22150%22%20r%3D%2254%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20360%20Q250%20200%20500%20350%20T900%20330%20V600%20H0Z%22%20fill%3D%22%23dba860%22%2F%3E%3Cpath%20d%3D%22M0%20450%20Q350%20320%20620%20460%20T900%20450%20V600%20H0Z%22%20fill%3D%22%23c08440%22%2F%3E%3C%2Fsvg%3E",
        "alt": "Sand dunes under a pale sky",
        "caption": "Dunes in the late afternoon."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22600%22%20height%3D%22900%22%20viewBox%3D%220%200%20600%20900%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23cfe3ea%22%2F%3E%3Cpath%20d%3D%22M250%20260%20H350%20L390%20800%20H210Z%22%20fill%3D%22%23f4f1ea%22%2F%3E%3Cpath%20d%3D%22M240%20380%20H360%20L368%20480%20H232Z%20M228%20580%20H372%20L380%20680%20H220Z%22%20fill%3D%22%23b8463c%22%2F%3E%3Crect%20x%3D%22255%22%20y%3D%22190%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M245%20190%20L300%20130%20L355%20190Z%22%20fill%3D%22%231f4468%22%2F%3E%3Cpath%20d%3D%22M0%20780%20Q300%20720%20600%20800%20V900%20H0Z%22%20fill%3D%22%235f7f52%22%2F%3E%3C%2Fsvg%3E",
        "alt": "A lighthouse with red bands on a low hill",
        "caption": "The lighthouse, built to be seen from 20 miles out."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E",
        "alt": "A lake at sunset below a mountain ridge",
        "caption": "The lake, seen from the east shore."
      },
      {
        "src": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%2326364f%22%2F%3E%3Ccircle%20cx%3D%22730%22%20cy%3D%22120%22%20r%3D%2240%22%20fill%3D%22%23f4f1ea%22%2F%3E%3Cpath%20d%3D%22M60%20600%20V300%20H180%20V600Z%20M210%20600%20V200%20H320%20V600Z%20M350%20600%20V340%20H480%20V600Z%20M510%20600%20V160%20H610%20V600Z%20M640%20600%20V280%20H790%20V600Z%22%20fill%3D%22%234a6285%22%2F%3E%3Cpath%20d%3D%22M90%20340h20v24h-20Z%20M130%20400h20v24h-20Z%20M240%20250h20v24h-20Z%20M270%20330h20v24h-20Z%20M390%20390h20v24h-20Z%20M540%20210h20v24h-20Z%20M570%20300h20v24h-20Z%20M680%20330h20v24h-20Z%20M730%20410h20v24h-20Z%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E",
        "alt": "City buildings at night with lit windows",
        "caption": "Downtown after dark."
      }
    ],
    "size": "sm",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-image-gallery"
    }
  }
}`,...k.parameters?.docs?.source}}}})))()}var M=t({Sample1:()=>P,Sample2:()=>F,Sample3:()=>I,__namedExportsOrder:()=>L,default:()=>N}),N,P,F,I,L;function R(){return(R=e((()=>{n(),N={render:r,title:`Components/Media/Image`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},caption:{control:`text`,name:`caption`,description:`The line under the picture.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},corners:{control:`select`,options:[`rounded`,`square`],name:`corners`,description:`The corners of the frame: rounded or square.`,table:{category:`Settings`,type:{summary:`'rounded' | 'square'`},defaultValue:{summary:`"rounded"`}}},framed:{control:`boolean`,name:`framed`,description:`Draws a border around the frame.`,table:{category:`Settings`,type:{summary:`boolean`},defaultValue:{summary:`false`}}},ratio:{control:`text`,name:`ratio`,description:`The shape of the frame, as width x height: 16x9, 21x9, 4x3, 3x2, 1x1, 2x3, 3x4, 9x16, or any other two numbers, such as 5x2.`,table:{category:`Settings`,type:{summary:`Ratio`,detail:"`${number}x${number}`"},defaultValue:{summary:`"16x9"`}}},"cf-image slot ":{name:`default`,description:"The picture: an `img` or an inline `svg`. It fills the frame.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:'An image sets a picture in a frame with a fixed aspect ratio, and an optional caption under it. The picture is the content between the tags: an `img` or an inline `svg`. The alt text belongs to that picture, so the tag has no alt attribute. An `svg` picture has `role="img"` and an `aria-label`.\n\n`<cf-image>`'}},confection:{guidance:`## When to use

- Show a photograph or an illustration in page content, such as a photo of a state park for a program page.
- Show an image in a card, a news item, or a gallery, where several images need the same shape.

## When not to use

- The picture is a chart or a diagram: use the chart or diagram items, which carry data and text alternatives.
- The picture is a logo: use the logo items.
- The picture is a small symbol that sits in text: use [\`icon\`](?path=/docs/components-media-icon--docs).
- The image needs a visible caption that belongs to it as a unit with a credit line: use [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs).

## Content rules

1. Every picture between the tags has an \`alt\` attribute. The tag has no alt attribute of its own. The alt text states what the image shows and why it is there, in 1 sentence under 125 characters: "Maroon Bells peaks above Maroon Lake at sunrise".
2. Use empty alt text (\`alt=""\`) for an image that only decorates the page.
3. Do not start alt text with "Image of" or "Photo of". Do not repeat the caption.
4. The caption is the \`caption\` attribute. It names the subject, the place or the date, and the credit: "The Example Company office in New York. Photo: Example Company Communications."
5. Do not place text inside the image. Put the text in the page.
6. Choose the ratio by the layout. Use one ratio for all images in a group.

## Accessibility

- 1.1.1 Non-text content: every image carries alt text, or empty alt text when it is decoration.
- 1.4.5 Images of text: an image does not carry text that the page needs.
- 1.4.11 Non-text contrast: the framed variant gives a boundary of 3:1 when the image edge is pale. The border itself is decoration.
- 1.4.10 Reflow: the frame scales with its container and never needs sideways scrolling.
- ARIA pattern: none. An inline \`svg\` image has \`role="img"\` and an \`aria-label\`.

## Related items

- [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs): an image with a caption and a credit as one unit.
- [\`card\`](?path=/docs/components-cards-card--docs): holds an image in the \`media\` part.
- [\`icon\`](?path=/docs/components-media-icon--docs): small symbols.
- [\`grid\`](?path=/docs/components-layout-primitives-grid--docs): lays out several images.
- [\`aspect-ratio\`](?path=/docs/components-layout-primitives-aspect-ratio--docs): keeps the shape of any other content.`,components:{"cf-image":{attributes:{caption:`caption`,corners:`corners`,framed:`framed`,ratio:`ratio`},defaults:{caption:``,corners:`rounded`,framed:!1,ratio:`16x9`}}},events:[]}}},P={name:`Default ratio with a caption`,args:{caption:`Mountain landscape.`,corners:`rounded`,framed:!1,ratio:`16x9`,innerHTML:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 640 360"
  preserveAspectRatio="xMidYMid slice"
  role="img"
  aria-label="Illustration of snow-capped peaks above a pine forest under a clear sky"
>
  <rect width="640" height="360" fill="#dbe8f4" />
  <circle cx="500" cy="82" r="30" fill="#f2b84b" />
  <path
    d="M0 250 L90 150 L150 200 L240 110 L340 220 L420 160 L520 240 L640 170 V360 H0Z"
    fill="#8fb8dc"
  />
  <path
    d="M-20 280 L120 120 L200 200 L290 70 L420 250 L520 150 L660 280 V360 H-20Z"
    fill="#4a82b8"
  />
  <path
    d="M290 70 L248 132 L276 122 L290 140 L306 118 L336 134Z"
    fill="#ffffff"
  />
  <path d="M0 320 Q160 270 320 310 T640 290 V360 H0Z" fill="#1f4468" />
  <path
    d="M40 300 l-18 52 h36z M92 314 l-18 52 h36z M470 300 l-18 52 h36z M540 314 l-18 52 h36z"
    fill="#2f6b4f"
  />
</svg>`},parameters:{confection:{tag:`cf-image`}}},F={name:`Ratio 4:3, framed`,args:{caption:`Alpine lake.`,corners:`rounded`,framed:!0,ratio:`4x3`,innerHTML:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 640 360"
  preserveAspectRatio="xMidYMid slice"
  role="img"
  aria-label="Illustration of an alpine lake reflecting a mountain ridge"
>
  <rect width="640" height="360" fill="#dbe8f4" />
  <circle cx="140" cy="70" r="24" fill="#f2b84b" />
  <path
    d="M0 200 L110 120 L190 170 L300 80 L420 190 L520 130 L640 200 V210 H0Z"
    fill="#4a82b8"
  />
  <path
    d="M300 80 L268 124 L292 118 L304 134 L318 114 L338 126Z"
    fill="#ffffff"
  />
  <rect y="205" width="640" height="155" fill="#8fb8dc" />
  <path
    d="M0 330 Q80 318 160 330 T320 330 T480 330 T640 330"
    fill="none"
    stroke="#ffffff"
    stroke-width="3"
    opacity="0.7"
  />
  <path d="M0 360 V292 Q110 268 250 360Z" fill="#2f6b4f" />
</svg>`},parameters:{confection:{tag:`cf-image`}}},I={name:`Wide, square corners`,args:{caption:``,corners:`square`,framed:!1,ratio:`21x9`,innerHTML:`<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 640 360"
  preserveAspectRatio="xMidYMid slice"
  role="img"
  aria-label="Illustration of plains with crop fields running to a low horizon under a clear sky"
>
  <rect width="640" height="360" fill="#dbe8f4" />
  <circle cx="470" cy="150" r="34" fill="#f2b84b" />
  <path d="M0 200 Q120 170 240 192 T480 188 T640 196 V220 H0Z" fill="#8fb8dc" />
  <rect y="204" width="640" height="156" fill="#8fb35a" />
  <path d="M300 204 H340 L520 360 H200Z" fill="#6f9a4a" />
  <rect y="200" width="640" height="6" fill="#4a82b8" />
</svg>`},parameters:{confection:{tag:`cf-image`}}},L=[`Sample1`,`Sample2`,`Sample3`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  "name": "Default ratio with a caption",
  "args": {
    "caption": "Mountain landscape.",
    "corners": "rounded",
    "framed": false,
    "ratio": "16x9",
    "innerHTML": "<svg\\n  xmlns=\\"http://www.w3.org/2000/svg\\"\\n  viewBox=\\"0 0 640 360\\"\\n  preserveAspectRatio=\\"xMidYMid slice\\"\\n  role=\\"img\\"\\n  aria-label=\\"Illustration of snow-capped peaks above a pine forest under a clear sky\\"\\n>\\n  <rect width=\\"640\\" height=\\"360\\" fill=\\"#dbe8f4\\" />\\n  <circle cx=\\"500\\" cy=\\"82\\" r=\\"30\\" fill=\\"#f2b84b\\" />\\n  <path\\n    d=\\"M0 250 L90 150 L150 200 L240 110 L340 220 L420 160 L520 240 L640 170 V360 H0Z\\"\\n    fill=\\"#8fb8dc\\"\\n  />\\n  <path\\n    d=\\"M-20 280 L120 120 L200 200 L290 70 L420 250 L520 150 L660 280 V360 H-20Z\\"\\n    fill=\\"#4a82b8\\"\\n  />\\n  <path\\n    d=\\"M290 70 L248 132 L276 122 L290 140 L306 118 L336 134Z\\"\\n    fill=\\"#ffffff\\"\\n  />\\n  <path d=\\"M0 320 Q160 270 320 310 T640 290 V360 H0Z\\" fill=\\"#1f4468\\" />\\n  <path\\n    d=\\"M40 300 l-18 52 h36z M92 314 l-18 52 h36z M470 300 l-18 52 h36z M540 314 l-18 52 h36z\\"\\n    fill=\\"#2f6b4f\\"\\n  />\\n</svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-image"
    }
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  "name": "Ratio 4:3, framed",
  "args": {
    "caption": "Alpine lake.",
    "corners": "rounded",
    "framed": true,
    "ratio": "4x3",
    "innerHTML": "<svg\\n  xmlns=\\"http://www.w3.org/2000/svg\\"\\n  viewBox=\\"0 0 640 360\\"\\n  preserveAspectRatio=\\"xMidYMid slice\\"\\n  role=\\"img\\"\\n  aria-label=\\"Illustration of an alpine lake reflecting a mountain ridge\\"\\n>\\n  <rect width=\\"640\\" height=\\"360\\" fill=\\"#dbe8f4\\" />\\n  <circle cx=\\"140\\" cy=\\"70\\" r=\\"24\\" fill=\\"#f2b84b\\" />\\n  <path\\n    d=\\"M0 200 L110 120 L190 170 L300 80 L420 190 L520 130 L640 200 V210 H0Z\\"\\n    fill=\\"#4a82b8\\"\\n  />\\n  <path\\n    d=\\"M300 80 L268 124 L292 118 L304 134 L318 114 L338 126Z\\"\\n    fill=\\"#ffffff\\"\\n  />\\n  <rect y=\\"205\\" width=\\"640\\" height=\\"155\\" fill=\\"#8fb8dc\\" />\\n  <path\\n    d=\\"M0 330 Q80 318 160 330 T320 330 T480 330 T640 330\\"\\n    fill=\\"none\\"\\n    stroke=\\"#ffffff\\"\\n    stroke-width=\\"3\\"\\n    opacity=\\"0.7\\"\\n  />\\n  <path d=\\"M0 360 V292 Q110 268 250 360Z\\" fill=\\"#2f6b4f\\" />\\n</svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-image"
    }
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  "name": "Wide, square corners",
  "args": {
    "caption": "",
    "corners": "square",
    "framed": false,
    "ratio": "21x9",
    "innerHTML": "<svg\\n  xmlns=\\"http://www.w3.org/2000/svg\\"\\n  viewBox=\\"0 0 640 360\\"\\n  preserveAspectRatio=\\"xMidYMid slice\\"\\n  role=\\"img\\"\\n  aria-label=\\"Illustration of plains with crop fields running to a low horizon under a clear sky\\"\\n>\\n  <rect width=\\"640\\" height=\\"360\\" fill=\\"#dbe8f4\\" />\\n  <circle cx=\\"470\\" cy=\\"150\\" r=\\"34\\" fill=\\"#f2b84b\\" />\\n  <path d=\\"M0 200 Q120 170 240 192 T480 188 T640 196 V220 H0Z\\" fill=\\"#8fb8dc\\" />\\n  <rect y=\\"204\\" width=\\"640\\" height=\\"156\\" fill=\\"#8fb35a\\" />\\n  <path d=\\"M300 204 H340 L520 360 H200Z\\" fill=\\"#6f9a4a\\" />\\n  <rect y=\\"200\\" width=\\"640\\" height=\\"6\\" fill=\\"#4a82b8\\" />\\n</svg>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-image"
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}var z=t({Sample1:()=>V,Sample2:()=>H,Sample3:()=>U,__namedExportsOrder:()=>W,default:()=>B}),B,V,H,U,W;function G(){return(G=e((()=>{n(),B={render:r,title:`Components/Media/Lightbox`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},current:{control:`number`,name:`current`,description:`The position of the item that shows, counted from 1. 0 closes the lightbox.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`0`}}},label:{control:`text`,name:`label`,description:`What the items are about. It is the heading of the window, in front of the position.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},trigger:{control:`text`,name:`trigger`,description:`A CSS selector of the elements of the page that open the lightbox: a press on the first one opens the first item, and so on.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},"cf-lightbox slot ":{name:`default`,description:"The items, one element for each. `data-caption` on an item is the line under it.",control:!1,table:{category:`Slots`}},"cf-lightbox event cf-item-change":{name:`cf-item-change`,description:`When another item shows, and when the lightbox closes.`,control:!1,table:{category:`Events`,type:{summary:`{ current: number; }`}}},"cf-lightbox method close":{name:`close`,description:`Closes the lightbox.`,control:!1,table:{category:`Methods`,type:{summary:`close() => Promise<void>`}}},"cf-lightbox method show":{name:`show`,description:`Opens the lightbox with the item at a position, counted from 1.`,control:!1,table:{category:`Methods`,type:{summary:`show(position?: number) => Promise<void>`}}}},parameters:{docs:{description:{component:`A lightbox opens anything of a page large over it: a picture, a video, a map, a chart. Each element between its tags is one item, and none of them shows until the lightbox opens. With more than one item, buttons, the arrow keys and a swipe go to the one before and after. A picture can be made larger.

\`<cf-lightbox>\``}},confection:{guidance:`## When to use

- Let a reader look closely at one thing of the page, such as a picture, a map, a plan or a chart, and come back to the same place.
- Show a video or a virtual tour large, without leaving the page.
- Go through a set of different things, such as two pictures, a video and a map of one place.

### Open it from the page

Put the items between the tags. They do not show until the lightbox opens. \`trigger\` finds the elements of the page that open it, in the order of the items:

\`\`\`html
<a class="view" href="/plan-large.png"><img src="/plan-small.png" alt="Plan of the ground floor" /></a>
<button class="view" type="button">Watch the tour</button>

<cf-lightbox trigger=".view" label="The new office">
  <img src="/plan-large.png" alt="Plan of the ground floor" data-caption="Ground floor, 1:100." />
  <video src="/tour.mp4" controls data-caption="A walk through the building, 2 minutes."></video>
</cf-lightbox>
\`\`\`

A link to the large file, as in the first line, still works before the page has loaded all of its scripts. A script opens the lightbox with \`show(2)\`, or by setting
\`current\`.

## When not to use

- Many pictures with small versions to choose from: use [\`image-gallery\`](?path=/docs/components-media-image-gallery--docs). It opens this lightbox.
- A form, a question or a message: use [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs).
- More about one thing, beside the page: use [\`drawer\`](?path=/docs/components-overlays-drawer--docs) or [\`popover\`](?path=/docs/components-overlays-popover--docs).
- Content that the reader needs to understand the page. Show it in the page.

## Content rules

1. Each element between the tags is one item. \`data-caption\` is the line under it: at most 2 lines, about what the reader cannot see in the item.
2. Give each picture an \`alt\`, and each frame and video a \`title\`. A screen reader says it after each move.
3. Set \`label\` to say what the items are about: "The new office". Leave it out for one item with a name of its own.
4. Use a file that is large enough for the zoom. 2,000 px on the longer side is enough for most screens.
5. Put \`loading="lazy"\` on large pictures and frames, so they load when they open.
6. Make it clear that a press opens something: a button with a verb, or a picture with a name.

## Accessibility

- 2.1.1 Keyboard: the Left and Right arrow keys, Home and End go to another item. Plus, minus and 0 zoom a picture, and the arrow keys then move it. Escape closes. Keys that are pressed inside a video, a map or a form belong to it.
- 2.4.3 Focus order: the focus stays in the lightbox. When it closes, the focus goes back to the element that opened it.
- 2.5.1 Pointer gestures: a swipe, a double press and a drag do nothing that a button cannot do.
- 4.1.3 Status messages: after a move, a screen reader says the position and the name of the new item.
- 1.4.2 Audio control: what plays in an item stops when the reader goes on or closes. A frame of another site loads again for this.
- ARIA pattern: dialog (modal). Buttons on the page that open the lightbox have \`aria-haspopup="dialog"\`.

## Related items

- [\`image-gallery\`](?path=/docs/components-media-image-gallery--docs): a grid of small pictures that open in a lightbox.
- [\`modal-dialog\`](?path=/docs/components-overlays-modal-dialog--docs): the window around the item.
- [\`video-embed\`](?path=/docs/components-media-video-embed--docs): a video in the page, with its title and transcript.
- [\`aspect-ratio\`](?path=/docs/components-layout-primitives-aspect-ratio--docs): keeps the shape of a map or a frame in the page.`,components:{"cf-lightbox":{attributes:{current:`current`,label:`label`,trigger:`trigger`},defaults:{current:0,label:``,trigger:``}}},events:[`cf-item-change`]}}},V={name:`A set of pictures, open at the second`,args:{current:2,label:`The region`,trigger:``,innerHTML:`<img
  src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23dbe8f4%22%2F%3E%3Ccircle%20cx%3D%22700%22%20cy%3D%22130%22%20r%3D%2248%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20420%20L220%20180%20L360%20330%20L520%20120%20L900%20440%20V600%20H0Z%22%20fill%3D%22%234a82b8%22%2F%3E%3Cpath%20d%3D%22M520%20120%20L468%20190%20L510%20178%20L532%20204%20L556%20172%20L590%20182Z%22%20fill%3D%22%23fff%22%2F%3E%3Cpath%20d%3D%22M0%20480%20Q300%20420%20900%20500%20V600%20H0Z%22%20fill%3D%22%232f6b4f%22%2F%3E%3C%2Fsvg%3E"
  alt="Snow-capped peaks above a forest"
  data-caption="The north ridge in early May."
>
<img
  src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E"
  alt="A lake at sunset below a mountain ridge"
  data-caption="The lake, seen from the east shore."
>
<img
  src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23e4eef6%22%2F%3E%3Cpath%20d%3D%22M0%20300%20Q300%20250%20900%20310%20V600%20H0Z%22%20fill%3D%22%23c9b458%22%2F%3E%3Cpath%20d%3D%22M0%20380%20Q450%20320%20900%20400%20V600%20H0Z%22%20fill%3D%22%238fb35a%22%2F%3E%3Cpath%20d%3D%22M380%20350%20H440%20L620%20600%20H260Z%22%20fill%3D%22%236f9a4a%22%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22250%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23b8463c%22%2F%3E%3Cpath%20d%3D%22M635%20252%20L695%20205%20L755%20252Z%22%20fill%3D%22%235a2f2a%22%2F%3E%3C%2Fsvg%3E"
  alt="A red barn beside green and yellow fields"
  data-caption="Fields along the county road."
>
<img
  src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f8ead2%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22150%22%20r%3D%2254%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20360%20Q250%20200%20500%20350%20T900%20330%20V600%20H0Z%22%20fill%3D%22%23dba860%22%2F%3E%3Cpath%20d%3D%22M0%20450%20Q350%20320%20620%20460%20T900%20450%20V600%20H0Z%22%20fill%3D%22%23c08440%22%2F%3E%3C%2Fsvg%3E"
  alt="Sand dunes under a pale sky"
  data-caption="Dunes in the late afternoon."
>`},parameters:{confection:{tag:`cf-lightbox`}}},H={name:`One chart, open`,args:{current:1,label:`Requests by month`,trigger:``,innerHTML:`<cf-column-chart
  label="Requests by month, January to June 2026"
  size="lg"
  data-inner="requests"
  data-caption="Requests rose by a third from January to June."
></cf-column-chart>`,innerSettings:{requests:{data:[{label:`Jan`,value:420},{label:`Feb`,value:455},{label:`Mar`,value:470},{label:`Apr`,value:510},{label:`May`,value:530},{label:`Jun`,value:560}]}}},parameters:{confection:{tag:`cf-lightbox`}}},U={name:`Opened from the page: a picture and a frame of another page`,args:{innerHTML:`<div class="cf-cluster">
  <cf-button variant="secondary" class="look">See the lake</cf-button>
  <cf-button variant="secondary" class="look">See the opening hours</cf-button>
</div>
<cf-lightbox trigger=".look">
  <img
    src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E"
    alt="A lake at sunset below a mountain ridge"
    data-caption="The lake, seen from the east shore."
  >
  <iframe
    title="Opening hours"
    data-caption="The hours of the main office."
    srcdoc="<body style='margin:0;display:grid;place-items:center;height:100vh;font:20px sans-serif;background:#eef1f6;color:#1a1d21'>Open Monday to Friday, 8 to 5</body>"
  ></iframe>
</cf-lightbox>`},parameters:{controls:{include:[`HTML`,`Data in the HTML`]}}},W=[`Sample1`,`Sample2`,`Sample3`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  "name": "A set of pictures, open at the second",
  "args": {
    "current": 2,
    "label": "The region",
    "trigger": "",
    "innerHTML": "<img\\n  src=\\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23dbe8f4%22%2F%3E%3Ccircle%20cx%3D%22700%22%20cy%3D%22130%22%20r%3D%2248%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20420%20L220%20180%20L360%20330%20L520%20120%20L900%20440%20V600%20H0Z%22%20fill%3D%22%234a82b8%22%2F%3E%3Cpath%20d%3D%22M520%20120%20L468%20190%20L510%20178%20L532%20204%20L556%20172%20L590%20182Z%22%20fill%3D%22%23fff%22%2F%3E%3Cpath%20d%3D%22M0%20480%20Q300%20420%20900%20500%20V600%20H0Z%22%20fill%3D%22%232f6b4f%22%2F%3E%3C%2Fsvg%3E\\"\\n  alt=\\"Snow-capped peaks above a forest\\"\\n  data-caption=\\"The north ridge in early May.\\"\\n>\\n<img\\n  src=\\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E\\"\\n  alt=\\"A lake at sunset below a mountain ridge\\"\\n  data-caption=\\"The lake, seen from the east shore.\\"\\n>\\n<img\\n  src=\\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23e4eef6%22%2F%3E%3Cpath%20d%3D%22M0%20300%20Q300%20250%20900%20310%20V600%20H0Z%22%20fill%3D%22%23c9b458%22%2F%3E%3Cpath%20d%3D%22M0%20380%20Q450%20320%20900%20400%20V600%20H0Z%22%20fill%3D%22%238fb35a%22%2F%3E%3Cpath%20d%3D%22M380%20350%20H440%20L620%20600%20H260Z%22%20fill%3D%22%236f9a4a%22%2F%3E%3Crect%20x%3D%22650%22%20y%3D%22250%22%20width%3D%2290%22%20height%3D%2270%22%20fill%3D%22%23b8463c%22%2F%3E%3Cpath%20d%3D%22M635%20252%20L695%20205%20L755%20252Z%22%20fill%3D%22%235a2f2a%22%2F%3E%3C%2Fsvg%3E\\"\\n  alt=\\"A red barn beside green and yellow fields\\"\\n  data-caption=\\"Fields along the county road.\\"\\n>\\n<img\\n  src=\\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f8ead2%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22150%22%20r%3D%2254%22%20fill%3D%22%23f2b84b%22%2F%3E%3Cpath%20d%3D%22M0%20360%20Q250%20200%20500%20350%20T900%20330%20V600%20H0Z%22%20fill%3D%22%23dba860%22%2F%3E%3Cpath%20d%3D%22M0%20450%20Q350%20320%20620%20460%20T900%20450%20V600%20H0Z%22%20fill%3D%22%23c08440%22%2F%3E%3C%2Fsvg%3E\\"\\n  alt=\\"Sand dunes under a pale sky\\"\\n  data-caption=\\"Dunes in the late afternoon.\\"\\n>"
  },
  "parameters": {
    "confection": {
      "tag": "cf-lightbox"
    }
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  "name": "One chart, open",
  "args": {
    "current": 1,
    "label": "Requests by month",
    "trigger": "",
    "innerHTML": "<cf-column-chart\\n  label=\\"Requests by month, January to June 2026\\"\\n  size=\\"lg\\"\\n  data-inner=\\"requests\\"\\n  data-caption=\\"Requests rose by a third from January to June.\\"\\n></cf-column-chart>",
    "innerSettings": {
      "requests": {
        "data": [
          {
            "label": "Jan",
            "value": 420
          },
          {
            "label": "Feb",
            "value": 455
          },
          {
            "label": "Mar",
            "value": 470
          },
          {
            "label": "Apr",
            "value": 510
          },
          {
            "label": "May",
            "value": 530
          },
          {
            "label": "Jun",
            "value": 560
          }
        ]
      }
    }
  },
  "parameters": {
    "confection": {
      "tag": "cf-lightbox"
    }
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  "name": "Opened from the page: a picture and a frame of another page",
  "args": {
    "innerHTML": "<div class=\\"cf-cluster\\">\\n  <cf-button variant=\\"secondary\\" class=\\"look\\">See the lake</cf-button>\\n  <cf-button variant=\\"secondary\\" class=\\"look\\">See the opening hours</cf-button>\\n</div>\\n<cf-lightbox trigger=\\".look\\">\\n  <img\\n    src=\\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%22600%22%20viewBox%3D%220%200%20900%20600%22%20preserveAspectRatio%3D%22xMidYMid%20slice%22%3E%3Crect%20width%3D%22900%22%20height%3D%22900%22%20fill%3D%22%23f6dcc0%22%2F%3E%3Ccircle%20cx%3D%22260%22%20cy%3D%22230%22%20r%3D%2260%22%20fill%3D%22%23e8894a%22%2F%3E%3Cpath%20d%3D%22M0%20320%20L200%20200%20L420%20310%20L640%20170%20L900%20320Z%22%20fill%3D%22%237a5a86%22%2F%3E%3Crect%20y%3D%22320%22%20width%3D%22900%22%20height%3D%22280%22%20fill%3D%22%234f7fa8%22%2F%3E%3Crect%20x%3D%22210%22%20y%3D%22360%22%20width%3D%22100%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3Crect%20x%3D%22190%22%20y%3D%22400%22%20width%3D%22140%22%20height%3D%2210%22%20fill%3D%22%23f2b84b%22%2F%3E%3C%2Fsvg%3E\\"\\n    alt=\\"A lake at sunset below a mountain ridge\\"\\n    data-caption=\\"The lake, seen from the east shore.\\"\\n  >\\n  <iframe\\n    title=\\"Opening hours\\"\\n    data-caption=\\"The hours of the main office.\\"\\n    srcdoc=\\"<body style='margin:0;display:grid;place-items:center;height:100vh;font:20px sans-serif;background:#eef1f6;color:#1a1d21'>Open Monday to Friday, 8 to 5</body>\\"\\n  ></iframe>\\n</cf-lightbox>"
  },
  "parameters": {
    "controls": {
      "include": [
        "HTML",
        "Data in the HTML"
      ]
    }
  }
}`,...U.parameters?.docs?.source}}}})))()}var K=t({Sample1:()=>J,Sample2:()=>Y,Sample3:()=>X,__namedExportsOrder:()=>Z,default:()=>q}),q,J,Y,X,Z;function Q(){return(Q=e((()=>{n(),q={render:r,title:`Components/Media/Video embed`,tags:[`autodocs`],argTypes:{innerHTML:{name:`HTML`,control:`text`,description:`The HTML inside the element, or the whole sample when it has no element.`,table:{category:`Content`}},innerSettings:{name:`Data in the HTML`,control:`object`,description:`The settings that are lists or objects, of the components in the HTML: by the value of the attribute data-inner of each.`,table:{category:`Content`},if:{arg:`innerSettings`,exists:!0}},description:{control:`text`,name:`description`,description:`A short description of the video.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},duration:{control:`text`,name:`duration`,description:`The length of the video, as the text to show on the poster.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},heading:{control:`text`,name:`heading`,description:`The title of the video.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},headingLevel:{control:`number`,name:`headingLevel`,description:`The level of the heading, from 1 to 6, that fits the outline of the page.`,table:{category:`Settings`,type:{summary:`number`},defaultValue:{summary:`3`}}},ratio:{control:`text`,name:`ratio`,description:`The shape of the frame, as width x height: 16x9, 21x9, 4x3, 3x2, 1x1, 2x3, 3x4, 9x16, or any other two numbers, such as 5x2.`,table:{category:`Settings`,type:{summary:`Ratio`,detail:"`${number}x${number}`"},defaultValue:{summary:`"16x9"`}}},transcript:{control:`text`,name:`transcript`,description:`The text of the link to the transcript. The link is drawn only when this is set.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`""`}}},transcriptHref:{control:`text`,name:`transcriptHref`,description:`The address of the link to the transcript.`,table:{category:`Settings`,type:{summary:`string`},defaultValue:{summary:`"#"`}}},"cf-video-embed slot ":{name:`default`,description:"The player: an `iframe` or a `video` element. It covers the poster.",control:!1,table:{category:`Slots`}}},parameters:{docs:{description:{component:"A video embed shows a video in a frame that keeps its shape, with its title, a short description, and a link to the transcript under it. The tag loads no video. Without a player, the frame shows a poster with a play mark and the duration. Put an `iframe` or a `video` element between the tags to fill the frame with the player. The player needs its own `title`, because it is a frame.\n\n`<cf-video-embed>`"}},confection:{guidance:`## When to use

- Show a training video, a demonstration of a service, or a recorded briefing.
- Publish a video that has captions and a transcript, as the law requires.

## When not to use

- A picture or a chart: use [\`image\`](?path=/docs/components-media-image--docs) or [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs).
- A video that starts by itself or loops as decoration: do not use video. Autoplay is not allowed.
- Audio only: link to the audio file and the transcript from the page text.
- A live meeting or a call: link to the meeting service.

## Content rules

1. The title is the \`heading\` attribute. It names the video: "How to request a service project". It is at most 8 words with no final period.
2. The description states what the viewer learns, in at most 2 sentences.
3. The transcript link reads "Read the transcript" followed by the title in the link name when the page has several videos: "Read the transcript of How to request a service project".
4. The duration is in minutes and seconds: "4:12".
5. Every video has captions, a transcript, and, when the picture carries information, an audio description.

## Accessibility

- 1.2.1 to 1.2.5 Time-based media: every video has captions, a transcript, and an audio description when needed.
- 1.4.2 Audio control: the video never plays by itself, and the player has a way to pause it.
- 2.2.2 Pause, stop, hide: the video does not autoplay and does not loop.
- 4.1.2 Name, role, value: the \`iframe\` has a \`title\` that names the video.
- 1.3.1 Info and relationships: the frame and its caption are a \`figure\` and a \`figcaption\`. The title is a real heading, and the \`heading-level\` attribute (1 to 6, default 3) sets its level.
- 2.4.7 Focus visible: the player and the link show the focus ring.
- ARIA pattern: none. Browsers provide the player controls.

## Related items

- [\`figure-and-caption\`](?path=/docs/components-content-figure-and-caption--docs): the same frame and caption structure for an image.
- [\`image\`](?path=/docs/components-media-image--docs): a still picture.
- [\`caption-text\`](?path=/docs/components-text-styles-caption-text--docs): the style of the \`description\` part.
- [\`heading\`](?path=/docs/components-content-heading--docs): the element of the \`title\` part.
- [\`link\`](?path=/docs/components-actions-link--docs): the transcript link.
- [\`aspect-ratio\`](?path=/docs/components-layout-primitives-aspect-ratio--docs): keeps the shape of any other content.`,components:{"cf-video-embed":{attributes:{description:`description`,duration:`duration`,heading:`heading`,headingLevel:`heading-level`,ratio:`ratio`,transcript:`transcript`,transcriptHref:`transcript-href`},defaults:{description:``,duration:``,heading:``,headingLevel:3,ratio:`16x9`,transcript:``,transcriptHref:`#`}}},events:[]}}},J={name:`With duration and transcript`,args:{description:`A walkthrough of the request form, the review steps, and what to expect in the first week.`,duration:`4:12`,heading:`How to request a project`,headingLevel:3,ratio:`16x9`,transcript:`Read the transcript of How to request a project`,transcriptHref:`#transcript`,innerHTML:``},parameters:{confection:{tag:`cf-video-embed`}}},Y={name:`Without duration, 4 by 3`,args:{description:`Shown to new project owners. Updated October 2026.`,duration:``,heading:`Set up billing alerts`,headingLevel:3,ratio:`4x3`,transcript:`Read the transcript of Set up billing alerts`,transcriptHref:`#billing-transcript`,innerHTML:``},parameters:{confection:{tag:`cf-video-embed`}}},X={name:`Section heading level 2`,args:{description:`How to find the cost report and read each line of it.`,duration:`5:18`,heading:`Read your monthly cost report`,headingLevel:2,ratio:`16x9`,transcript:`Read the transcript of Read your monthly cost report`,transcriptHref:`#cost-transcript`,innerHTML:``},parameters:{confection:{tag:`cf-video-embed`}}},Z=[`Sample1`,`Sample2`,`Sample3`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  "name": "With duration and transcript",
  "args": {
    "description": "A walkthrough of the request form, the review steps, and what to expect in the first week.",
    "duration": "4:12",
    "heading": "How to request a project",
    "headingLevel": 3,
    "ratio": "16x9",
    "transcript": "Read the transcript of How to request a project",
    "transcriptHref": "#transcript",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-video-embed"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  "name": "Without duration, 4 by 3",
  "args": {
    "description": "Shown to new project owners. Updated October 2026.",
    "duration": "",
    "heading": "Set up billing alerts",
    "headingLevel": 3,
    "ratio": "4x3",
    "transcript": "Read the transcript of Set up billing alerts",
    "transcriptHref": "#billing-transcript",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-video-embed"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  "name": "Section heading level 2",
  "args": {
    "description": "How to find the cost report and read each line of it.",
    "duration": "5:18",
    "heading": "Read your monthly cost report",
    "headingLevel": 2,
    "ratio": "16x9",
    "transcript": "Read the transcript of Read your monthly cost report",
    "transcriptHref": "#cost-transcript",
    "innerHTML": ""
  },
  "parameters": {
    "confection": {
      "tag": "cf-video-embed"
    }
  }
}`,...X.parameters?.docs?.source}}}})))()}export{i as avatar_group_stories_exports,d as avatar_stories_exports,v as icon_stories_exports,T as image_gallery_stories_exports,M as image_stories_exports,u as init_avatar_group_stories,_ as init_avatar_stories,w as init_icon_stories,j as init_image_gallery_stories,R as init_image_stories,G as init_lightbox_stories,Q as init_video_embed_stories,z as lightbox_stories_exports,K as video_embed_stories_exports};